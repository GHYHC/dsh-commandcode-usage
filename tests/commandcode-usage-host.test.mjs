import assert from 'node:assert/strict';
import test from 'node:test';

import { apply, CHANNEL, inject, name } from '../index.js';

const TEST_KEY = 'user_test_do_not_use';

const CREDITS = {
  credits: {
    belowThreshold: false,
    creditThreshold: 0,
    monthlyCredits: 64.25,
    purchasedCredits: 2,
    freeCredits: 1.5
  },
  windowLimits: {
    limited: true,
    fiveHour: { used: 0.75, cap: 14, exceeded: false, resetAt: 1780000000000 },
    weekly: { used: 2.5, cap: 35, exceeded: false, resetAt: 1780100000000 }
  }
};

const SUBSCRIPTION = {
  success: true,
  data: {
    planId: 'individual-goat',
    status: 'active',
    currentPeriodStart: '2026-12-09T06:33:50Z',
    currentPeriodEnd: '2027-01-09T06:33:50Z',
    cancelAtPeriodEnd: false
  }
};

function jsonResponse(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', ...headers }
  });
}

function installHost({ credential = TEST_KEY, config = {} } = {}) {
  let handler = null;
  const expectedRef = config.credential || 'COMMANDCODE_API_KEY';
  const ctx = {
    connection: {
      rpc: {
        handle(channel, registered) {
          assert.equal(channel, CHANNEL);
          handler = registered;
          return async () => {};
        }
      }
    },
    credentials: {
      async resolve(ref) {
        if (ref !== expectedRef || credential === null) return undefined;
        return { value: credential, source: 'test' };
      }
    }
  };
  apply(ctx, config);
  assert.ok(handler, 'handler registered');
  return (endpoint = 'snapshot') => handler(endpoint, null, new AbortController().signal, {});
}

function stubFetch(routes) {
  const calls = [];
  const original = globalThis.fetch;
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    const route = routes[String(url)];
    if (typeof route === 'function') return route(init);
    if (route instanceof Error) throw route;
    if (route !== undefined) return route;
    return new Response('not found', { status: 404 });
  };
  return {
    calls,
    restore() { globalThis.fetch = original; }
  };
}

test('plugin exports the expected Host surface', () => {
  assert.equal(name, 'commandcode-usage');
  assert.deepEqual(inject, ['connection', 'credentials']);
  assert.equal(CHANNEL, '/commandcode-usage');
});

test('snapshot normalizes credits and plan without exposing the API key', async () => {
  const fetch = stubFetch({
    'https://api.commandcode.ai/alpha/billing/credits': jsonResponse(CREDITS),
    'https://api.commandcode.ai/alpha/billing/subscriptions': jsonResponse(SUBSCRIPTION)
  });
  try {
    const call = installHost();
    const result = await call();
    assert.equal(result.ok, true);
    const value = result.value;

    assert.equal(value.source, 'commandcode');
    assert.equal(value.refreshMs, 15000);
    assert.equal(value.plan.id, 'individual-goat');
    assert.equal(value.plan.name, 'GOAT');
    assert.equal(value.plan.known, true);
    assert.equal(value.plan.status, 'active');
    assert.equal(value.plan.currentPeriodEnd, '2027-01-09T06:33:50.000Z');

    assert.equal(value.monthly.remaining, 64.25);
    assert.equal(value.monthly.cap, 70);
    assert.equal(value.monthly.used, 5.75);
    assert.equal(value.monthly.percent, 8.21);
    assert.equal(value.monthly.purchasedCredits, 2);
    assert.equal(value.monthly.freeCredits, 1.5);

    assert.equal(value.fiveHour.used, 0.75);
    assert.equal(value.fiveHour.cap, 14);
    assert.equal(value.fiveHour.percent, 5.36);
    assert.equal(value.fiveHour.resetAt, new Date(1780000000000).toISOString());
    assert.equal(value.weekly.used, 2.5);
    assert.equal(value.weekly.cap, 35);
    assert.equal(value.weekly.percent, 7.14);
    assert.equal(value.weekly.resetAt, new Date(1780100000000).toISOString());
    assert.equal(value.subscriptionUnavailable, false);

    assert.equal(fetch.calls.length, 2);
    for (const callRecord of fetch.calls) {
      assert.equal(callRecord.init.headers.Authorization, `Bearer ${TEST_KEY}`);
      assert.equal(callRecord.init.redirect, 'error');
      assert.ok(callRecord.init.signal instanceof AbortSignal);
    }
    assert.ok(!JSON.stringify(result).includes(TEST_KEY));
  } finally {
    fetch.restore();
  }
});

test('missing credential returns a clear error without making a request', async () => {
  const fetch = stubFetch({});
  try {
    const call = installHost({ credential: null });
    const result = await call();
    assert.equal(result.ok, false);
    assert.equal(result.error.code, 'missing-key');
    assert.equal(result.error.details.credential, 'COMMANDCODE_API_KEY');
    assert.equal(fetch.calls.length, 0);
  } finally {
    fetch.restore();
  }
});

test('missing custom credential is reported using that reference', async () => {
  const fetch = stubFetch({});
  try {
    const call = installHost({ credential: null, config: { credential: 'MY_COMMANDCODE_KEY' } });
    const result = await call();
    assert.equal(result.ok, false);
    assert.equal(result.error.code, 'missing-key');
    assert.equal(result.error.details.credential, 'MY_COMMANDCODE_KEY');
    assert.equal(fetch.calls.length, 0);
  } finally {
    fetch.restore();
  }
});

test('401 from credits maps to invalid-key', async () => {
  const fetch = stubFetch({
    'https://api.commandcode.ai/alpha/billing/credits': jsonResponse({ error: 'unauthorized' }, 401),
    'https://api.commandcode.ai/alpha/billing/subscriptions': jsonResponse(SUBSCRIPTION)
  });
  try {
    const result = await installHost()();
    assert.equal(result.ok, false);
    assert.equal(result.error.code, 'invalid-key');
  } finally {
    fetch.restore();
  }
});

test('subscription failure keeps the credits snapshot and marks the plan unknown', async () => {
  const fetch = stubFetch({
    'https://api.commandcode.ai/alpha/billing/credits': jsonResponse(CREDITS),
    'https://api.commandcode.ai/alpha/billing/subscriptions': jsonResponse({ error: 'boom' }, 500)
  });
  try {
    const result = await installHost()();
    assert.equal(result.ok, true);
    assert.equal(result.value.subscriptionUnavailable, true);
    assert.equal(result.value.subscriptionErrorCode, 'server');
    assert.equal(result.value.plan.id, null);
    assert.equal(result.value.plan.name, null);
    assert.equal(result.value.monthly.cap, null);
    assert.equal(result.value.monthly.percent, null);
    assert.equal(result.value.monthly.remaining, 64.25);
  } finally {
    fetch.restore();
  }
});

test('null subscription data is the Free plan', async () => {
  const fetch = stubFetch({
    'https://api.commandcode.ai/alpha/billing/credits': jsonResponse(CREDITS),
    'https://api.commandcode.ai/alpha/billing/subscriptions': jsonResponse({ success: true, data: null })
  });
  try {
    const result = await installHost()();
    assert.equal(result.ok, true);
    assert.equal(result.value.plan.name, 'Free');
    assert.equal(result.value.plan.id, null);
    assert.equal(result.value.plan.known, true);
    assert.equal(result.value.subscriptionUnavailable, false);
  } finally {
    fetch.restore();
  }
});

test('unknown plans use the direct grant and expose a fallback display name', async () => {
  const credits = {
    credits: { monthlyCredits: 42, monthlyCreditsGranted: 100, windowLimits: CREDITS.windowLimits }
  };
  const subscription = {
    success: true,
    data: { planId: 'individual-new-tier', status: 'trialing', currentPeriodEnd: '2027-02-01T00:00:00Z' }
  };
  const fetch = stubFetch({
    'https://api.commandcode.ai/alpha/billing/credits': jsonResponse(credits),
    'https://api.commandcode.ai/alpha/billing/subscriptions': jsonResponse(subscription)
  });
  try {
    const result = await installHost()();
    assert.equal(result.ok, true);
    assert.equal(result.value.plan.id, 'individual-new-tier');
    assert.equal(result.value.plan.name, 'Individual New Tier');
    assert.equal(result.value.plan.known, false);
    assert.equal(result.value.monthly.cap, 100);
    assert.equal(result.value.monthly.used, 58);
    assert.equal(result.value.monthly.percent, 58);
  } finally {
    fetch.restore();
  }
});

test('nested credits.windowLimits and numeric strings are parsed', async () => {
  const credits = {
    credits: {
      monthlyCredits: '8.5',
      purchasedCredits: '0',
      windowLimits: {
        fiveHour: { cap: '4', used: '1', resetAt: '1780200000' },
        weekly: { cap: '20', used: '4', resetAt: '1780300000000' }
      }
    }
  };
  const fetch = stubFetch({
    'https://api.commandcode.ai/alpha/billing/credits': jsonResponse(credits),
    'https://api.commandcode.ai/alpha/billing/subscriptions': jsonResponse(SUBSCRIPTION)
  });
  try {
    const call = installHost({ config: { refreshMs: 30000, credential: 'CUSTOM_COMMANDCODE_KEY' } });
    const result = await call();
    assert.equal(result.ok, true);
    assert.equal(result.value.refreshMs, 30000);
    assert.equal(result.value.monthly.remaining, 8.5);
    assert.equal(result.value.monthly.used, 61.5);
    assert.equal(result.value.monthly.percent, 87.86);
    assert.equal(result.value.fiveHour.cap, 4);
    assert.equal(result.value.fiveHour.percent, 25);
    assert.equal(result.value.fiveHour.resetAt, new Date(1780200000 * 1000).toISOString());
    assert.equal(result.value.weekly.percent, 20);
  } finally {
    fetch.restore();
  }
});

test('remaining above the plan cap is flagged instead of reporting a negative percentage', async () => {
  const credits = { credits: { monthlyCredits: 99 }, windowLimits: CREDITS.windowLimits };
  const fetch = stubFetch({
    'https://api.commandcode.ai/alpha/billing/credits': jsonResponse(credits),
    'https://api.commandcode.ai/alpha/billing/subscriptions': jsonResponse(SUBSCRIPTION)
  });
  try {
    const result = await installHost()();
    assert.equal(result.ok, true);
    assert.equal(result.value.monthly.capSuspect, true);
    assert.equal(result.value.monthly.used, 0);
    assert.equal(result.value.monthly.percent, null);
  } finally {
    fetch.restore();
  }
});

test('rate limit, timeout, server failure, and bad JSON map to stable codes', async () => {
  const cases = [
    {
      name: 'rate limit',
      credits: jsonResponse({ error: 'slow down' }, 429, { 'retry-after': '30' }),
      expected: 'rate-limited'
    },
    {
      name: 'server failure',
      credits: jsonResponse({ error: 'boom' }, 503),
      expected: 'server'
    },
    {
      name: 'bad JSON',
      credits: new Response('not json', { status: 200, headers: { 'content-type': 'text/plain' } }),
      expected: 'bad-response'
    },
    {
      name: 'network failure',
      credits: new TypeError('connect ECONNREFUSED'),
      expected: 'network'
    }
  ];
  for (const testCase of cases) {
    const fetch = stubFetch({
      'https://api.commandcode.ai/alpha/billing/credits': testCase.credits,
      'https://api.commandcode.ai/alpha/billing/subscriptions': jsonResponse(SUBSCRIPTION)
    });
    try {
      const result = await installHost()();
      assert.equal(result.ok, false, testCase.name);
      assert.equal(result.error.code, testCase.expected, testCase.name);
      if (testCase.expected === 'rate-limited') assert.equal(result.error.details.retryAfter, '30');
    } finally {
      fetch.restore();
    }
  }
});

test('unknown RPC endpoints are rejected', async () => {
  const result = await installHost()('delete-everything');
  assert.equal(result.ok, false);
  assert.equal(result.error.code, 'unknown-endpoint');
});

test('invalid configuration fails at activation', () => {
  assert.throws(() => installHost({ config: { refreshMs: 1000 } }), /refreshMs/);
  assert.throws(() => installHost({ config: { credential: 'lower-case' } }), /credential/);
});
