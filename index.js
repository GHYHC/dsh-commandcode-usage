/**
 * Host half of the CommandCode usage plugin.
 *
 * The browser never sees the API key or the raw upstream response. It calls
 * the authenticated Connection RPC channel `/commandcode-usage`, and this
 * module resolves the key through `ctx.credentials`, queries CommandCode's
 * billing endpoints, and returns a small normalized snapshot.
 */

import { Buffer } from 'node:buffer';

export const name = 'commandcode-usage';
export const inject = ['connection', 'credentials'];

/** Connection RPC channel owned by this plugin. */
export const CHANNEL = '/commandcode-usage';

const API_ORIGIN = 'https://api.commandcode.ai';
const CREDITS_PATH = '/alpha/billing/credits';
const SUBSCRIPTIONS_PATH = '/alpha/billing/subscriptions';
const DEFAULT_REFRESH_MS = 15000;
const MIN_REFRESH_MS = 5000;
const MAX_REFRESH_MS = 300000;
const REQUEST_TIMEOUT_MS = 12000;
const MAX_BODY_BYTES = 1024 * 1024;
const DEFAULT_CREDENTIAL = 'COMMANDCODE_API_KEY';
const CREDENTIAL_PATTERN = /^[A-Z][A-Z0-9_]*$/;

/** Monthly USD grants for plans that omit `monthlyCreditsGranted`. */
const PLAN_CATALOG = Object.freeze({
  'individual-go': { name: 'Go', cap: 10 },
  'individual-go-v1': { name: 'Go', cap: 10 },
  'individual-goat': { name: 'GOAT', cap: 70 },
  'individual-pro': { name: 'Pro', cap: 30 },
  'individual-pro-v1': { name: 'Pro', cap: 80 },
  'individual-provider': { name: 'Provider', cap: 15 },
  'individual-max': { name: 'Max', cap: 150 },
  'individual-ultra': { name: 'Ultra', cap: 300 },
  'teams-pro': { name: 'Team Pro', cap: 40 }
});

class HostError extends Error {
  constructor(code, message, details = {}) {
    super(message);
    this.name = 'HostError';
    this.code = code;
    this.details = details;
  }
}

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function finiteNumber(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function roundCredits(value) {
  return Math.round(value * 1e8) / 1e8;
}

function roundPercent(value) {
  return Math.round(value * 100) / 100;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function timestampToIso(value) {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
    const ms = value > 1e11 ? value : value * 1000;
    const date = new Date(ms);
    return Number.isFinite(date.getTime()) ? date.toISOString() : null;
  }
  if (typeof value === 'string' && value.trim() !== '') {
    const trimmed = value.trim();
    const numeric = Number(trimmed);
    if (Number.isFinite(numeric) && numeric > 0) {
      const ms = numeric > 1e11 ? numeric : numeric * 1000;
      const date = new Date(ms);
      return Number.isFinite(date.getTime()) ? date.toISOString() : null;
    }
    const parsed = Date.parse(trimmed);
    return Number.isFinite(parsed) ? new Date(parsed).toISOString() : null;
  }
  return null;
}

function errorMessage(error) {
  return error instanceof Error ? error.message : String(error);
}

function httpError(status, retryAfter = null) {
  if (status === 401 || status === 403) {
    return new HostError('invalid-key', `CommandCode rejected the API key (HTTP ${status})`, { status });
  }
  if (status === 429) {
    return new HostError('rate-limited', 'CommandCode rate-limited the usage request (HTTP 429)', {
      status,
      ...(retryAfter ? { retryAfter } : {})
    });
  }
  return new HostError('server', `CommandCode returned HTTP ${status}`, {
    status,
    ...(retryAfter ? { retryAfter } : {})
  });
}

/**
 * Fetch and parse one JSON document with a bounded timeout, bounded response
 * size, and redirects disabled so the bearer token never follows a redirect.
 */
async function requestJson(path, apiKey, signal) {
  if (signal?.aborted) throw new HostError('aborted', 'Usage request was cancelled');
  const controller = new AbortController();
  let timedOut = false;
  const onAbort = () => controller.abort();
  if (signal) signal.addEventListener('abort', onAbort, { once: true });
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, REQUEST_TIMEOUT_MS);

  let response;
  let text;
  try {
    response = await fetch(`${API_ORIGIN}${path}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: 'application/json'
      },
      redirect: 'error',
      signal: controller.signal
    });

    if (!response.ok) {
      try {
        await response.body?.cancel();
      } catch {}
      const retryAfter = response.headers.get('retry-after');
      throw httpError(response.status, retryAfter);
    }

    const declaredLength = Number(response.headers.get('content-length'));
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      try {
        await response.body?.cancel();
      } catch {}
      throw new HostError('bad-response', 'CommandCode response was larger than 1 MiB');
    }
    text = await response.text();
    if (Buffer.byteLength(text, 'utf8') > MAX_BODY_BYTES) {
      throw new HostError('bad-response', 'CommandCode response was larger than 1 MiB');
    }
  } catch (error) {
    if (error instanceof HostError) throw error;
    if (timedOut) throw new HostError('timeout', 'CommandCode usage request timed out');
    if (signal?.aborted) throw new HostError('aborted', 'Usage request was cancelled');
    throw new HostError('network', `Unable to reach CommandCode: ${errorMessage(error)}`);
  } finally {
    clearTimeout(timer);
    if (signal) signal.removeEventListener('abort', onAbort);
  }

  try {
    return JSON.parse(text);
  } catch {
    throw new HostError('bad-response', 'CommandCode returned a non-JSON response');
  }
}

function normalizeWindow(raw) {
  if (!isRecord(raw)) return null;
  const cap = finiteNumber(raw.cap);
  if (cap === null || cap <= 0) return null;
  const used = Math.max(0, finiteNumber(raw.used) ?? 0);
  return {
    used: roundCredits(used),
    cap: roundCredits(cap),
    percent: roundPercent(clamp((used / cap) * 100, 0, 100)),
    exceeded: raw.exceeded === true,
    resetAt: timestampToIso(raw.resetAt)
  };
}

function parseCreditsPayload(payload) {
  if (!isRecord(payload) || !isRecord(payload.credits)) {
    throw new HostError('bad-response', 'CommandCode credits response is missing the credits object');
  }
  const credits = payload.credits;
  const monthlyRemaining = finiteNumber(credits.monthlyCredits);
  if (monthlyRemaining === null) {
    throw new HostError('bad-response', 'CommandCode credits response is missing monthlyCredits');
  }
  const windowLimits = isRecord(payload.windowLimits)
    ? payload.windowLimits
    : (isRecord(credits.windowLimits) ? credits.windowLimits : {});

  return {
    monthlyRemaining: roundCredits(monthlyRemaining),
    purchasedCredits: roundCredits(Math.max(0, finiteNumber(credits.purchasedCredits) ?? 0)),
    freeCredits: roundCredits(Math.max(0, finiteNumber(credits.freeCredits) ?? 0)),
    premiumMonthlyCredits: roundCredits(Math.max(0, finiteNumber(credits.premiumMonthlyCredits) ?? 0)),
    opensourceMonthlyCredits: roundCredits(Math.max(0, finiteNumber(credits.opensourceMonthlyCredits) ?? 0)),
    monthlyCreditsGranted:
      finiteNumber(credits.monthlyCreditsGranted) ??
      finiteNumber(credits.monthlyCreditsTotal) ??
      finiteNumber(credits.monthlyGrant),
    creditThreshold: finiteNumber(credits.creditThreshold),
    belowThreshold: credits.belowThreshold === true,
    fiveHour: normalizeWindow(windowLimits.fiveHour),
    weekly: normalizeWindow(windowLimits.weekly),
    limited: windowLimits.limited === true
  };
}

function parseSubscriptionPayload(payload) {
  if (!isRecord(payload) || typeof payload.success !== 'boolean') {
    throw new HostError('bad-response', 'CommandCode subscriptions response is missing a success flag');
  }
  if (!payload.success) {
    throw new HostError('bad-response', 'CommandCode subscriptions request was not successful');
  }
  if (!Object.prototype.hasOwnProperty.call(payload, 'data')) {
    throw new HostError('bad-response', 'CommandCode subscriptions response is missing data');
  }
  let data = payload.data;
  if (data === null) return null;
  if (Array.isArray(data)) data = data.length > 0 ? data[0] : null;
  if (data === null) return null;
  if (!isRecord(data) || typeof data.planId !== 'string' || data.planId.trim() === '') {
    throw new HostError('bad-response', 'CommandCode subscriptions response is missing planId');
  }
  return {
    planId: data.planId.trim(),
    status: typeof data.status === 'string' && data.status !== '' ? data.status : 'unknown',
    currentPeriodStart: timestampToIso(data.currentPeriodStart),
    currentPeriodEnd: timestampToIso(data.currentPeriodEnd),
    cancelAtPeriodEnd: data.cancelAtPeriodEnd === true
  };
}

function displayNameFromId(planId) {
  if (typeof planId !== 'string' || planId.trim() === '') return null;
  return planId
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function resolvePlan(subscription) {
  if (subscription === null) {
    return {
      id: null,
      name: 'Free',
      status: null,
      known: true,
      currentPeriodStart: null,
      currentPeriodEnd: null,
      cancelAtPeriodEnd: false,
      catalogCap: null
    };
  }
  const catalogEntry = PLAN_CATALOG[subscription.planId];
  return {
    id: subscription.planId,
    name: catalogEntry?.name ?? displayNameFromId(subscription.planId),
    status: subscription.status,
    known: catalogEntry !== undefined,
    currentPeriodStart: subscription.currentPeriodStart,
    currentPeriodEnd: subscription.currentPeriodEnd,
    cancelAtPeriodEnd: subscription.cancelAtPeriodEnd,
    catalogCap: catalogEntry?.cap ?? null
  };
}

function buildSnapshot(credits, subscriptionOutcome, refreshMs) {
  let subscription = null;
  let subscriptionUnavailable = false;
  let subscriptionErrorCode = null;
  if (subscriptionOutcome.ok) {
    subscription = subscriptionOutcome.value;
  } else {
    subscriptionUnavailable = true;
    subscriptionErrorCode = subscriptionOutcome.error?.code ?? 'bad-response';
  }

  const plan = subscriptionUnavailable
    ? {
        id: null,
        name: null,
        status: null,
        known: false,
        currentPeriodStart: null,
        currentPeriodEnd: null,
        cancelAtPeriodEnd: false,
        catalogCap: null
      }
    : resolvePlan(subscription);
  const directGrant = credits.monthlyCreditsGranted !== null && credits.monthlyCreditsGranted > 0
    ? credits.monthlyCreditsGranted
    : null;
  const monthlyCap = directGrant ?? (plan.known ? plan.catalogCap : null);
  const capSuspect =
    monthlyCap !== null &&
    monthlyCap > 0 &&
    credits.monthlyRemaining > monthlyCap + 0.01;
  const monthlyUsed =
    monthlyCap !== null && monthlyCap > 0
      ? roundCredits(clamp(monthlyCap - credits.monthlyRemaining, 0, monthlyCap))
      : null;
  const monthlyPercent =
    monthlyUsed !== null && monthlyCap !== null && monthlyCap > 0 && !capSuspect
      ? roundPercent(clamp((monthlyUsed / monthlyCap) * 100, 0, 100))
      : null;

  return {
    fetchedAt: Date.now(),
    refreshMs,
    source: 'commandcode',
    plan: {
      id: plan.id,
      name: plan.name,
      status: plan.status,
      known: plan.known,
      currentPeriodStart: plan.currentPeriodStart,
      currentPeriodEnd: plan.currentPeriodEnd,
      cancelAtPeriodEnd: plan.cancelAtPeriodEnd
    },
    monthly: {
      remaining: credits.monthlyRemaining,
      cap: monthlyCap,
      used: monthlyUsed,
      percent: monthlyPercent,
      capSuspect,
      purchasedCredits: credits.purchasedCredits,
      freeCredits: credits.freeCredits,
      premiumMonthlyCredits: credits.premiumMonthlyCredits,
      opensourceMonthlyCredits: credits.opensourceMonthlyCredits,
      belowThreshold: credits.belowThreshold,
      creditThreshold: credits.creditThreshold
    },
    fiveHour: credits.fiveHour,
    weekly: credits.weekly,
    limited: credits.limited,
    subscriptionUnavailable,
    subscriptionErrorCode
  };
}

async function fetchSnapshot(ctx, credentialRef, refreshMs, signal) {
  const resolved = await ctx.credentials.resolve(credentialRef);
  const apiKey = typeof resolved?.value === 'string' ? resolved.value.trim() : '';
  if (apiKey === '') {
    throw new HostError('missing-key', `No CommandCode API key is configured under ${credentialRef}`, {
      credential: credentialRef
    });
  }

  const creditsPromise = requestJson(CREDITS_PATH, apiKey, signal).then(parseCreditsPayload);
  const subscriptionPromise = requestJson(SUBSCRIPTIONS_PATH, apiKey, signal)
    .then((payload) => ({ ok: true, value: parseSubscriptionPayload(payload) }))
    .catch((error) => ({
      ok: false,
      error: {
        code: error instanceof HostError ? error.code : 'bad-response',
        message: errorMessage(error)
      }
    }));

  const credits = await creditsPromise;
  const subscriptionOutcome = await subscriptionPromise;
  return buildSnapshot(credits, subscriptionOutcome, refreshMs);
}

function validateConfig(config) {
  const raw = isRecord(config) ? config : {};
  const refreshMs = raw.refreshMs === undefined ? DEFAULT_REFRESH_MS : raw.refreshMs;
  if (typeof refreshMs !== 'number' || !Number.isFinite(refreshMs) || refreshMs < MIN_REFRESH_MS || refreshMs > MAX_REFRESH_MS) {
    throw new Error(`commandcode-usage: config.refreshMs must be a number from ${MIN_REFRESH_MS} to ${MAX_REFRESH_MS}`);
  }
  const credential = raw.credential === undefined ? DEFAULT_CREDENTIAL : raw.credential;
  if (typeof credential !== 'string' || !CREDENTIAL_PATTERN.test(credential)) {
    throw new Error('commandcode-usage: config.credential must be an UPPER_SNAKE_CASE credential reference');
  }
  return { refreshMs, credential };
}

export function apply(ctx, config = {}) {
  const { refreshMs, credential } = validateConfig(config);

  ctx.connection.rpc.handle(CHANNEL, async (endpoint, _payload, signal) => {
    if (endpoint !== 'snapshot') {
      return {
        ok: false,
        error: {
          code: 'unknown-endpoint',
          message: `unknown endpoint: ${String(endpoint)}`,
          details: {}
        }
      };
    }
    try {
      const snapshot = await fetchSnapshot(ctx, credential, refreshMs, signal);
      return { ok: true, value: snapshot };
    } catch (error) {
      if (error instanceof HostError) {
        return {
          ok: false,
          error: { code: error.code, message: error.message, details: error.details ?? {} }
        };
      }
      return {
        ok: false,
        error: { code: 'internal', message: errorMessage(error), details: {} }
      };
    }
  });
}
