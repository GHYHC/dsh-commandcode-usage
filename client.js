window.__ModuleLoader__.load({
  id: '@ghyhc/dsh-commandcode-usage',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const CHANNEL = '/commandcode-usage';
    const NS = 'commandcode-usage';
    const PLUGIN_ID = '@ghyhc/dsh-commandcode-usage';
    const FALLBACK_REFRESH_MS = 15000;
    const POS_KEY = 'dsh.commandcode-usage.pos.v1';
    const EDGE_PAD = 8;
    const DRAG_SLOP = 4;

    const DICT = {
      zh: {
        title: 'CommandCode 套餐用量',
        expand: '展开明细',
        collapse: '收起明细',
        refresh: '立即刷新',
        retry: '重试',
        loadingShort: '加载中',
        staleShort: '数据已过期',
        loadingBody: '正在读取套餐用量…',
        updatedAt: '更新于 {time}',
        updatedStale: '已过期 {time}',
        refreshing: '正在刷新…',
        nextRefreshIn: '{n}秒后刷新',
        nextRetryIn: '{n}秒后重试',
        usedPercentText: '{pct} 已用',
        usedCapValue: '{used} / {cap}',
        noWindowData: '暂无数据',
        capUnknown: '上限未知',
        percentPaused: '暂不计算',
        capSuspect: '剩余额度高于套餐上限，百分比暂不计算',
        dueNow: '即将',
        inMinutes: '{n}分钟后',
        inHours: '{h}小时{m}分钟后',
        inDays: '{d}天{h}小时后',
        resetsIn: '{relative}重置',
        bucketFiveHour: '5小时',
        bucketWeekly: '周',
        bucketMonthly: '月',
        shortFiveHour: '5h',
        shortWeekly: '周',
        shortMonthly: '月',
        nearLimit: '接近上限',
        limitReached: '已超限',
        monthlySectionLabel: '本期月度额度',
        monthlyUsedLabel: '本期费用',
        remainingLabel: '剩余额度',
        autoRenews: '自动续费',
        endsAfterPeriod: '到期后不续费',
        purchasedLabel: '充值余额',
        freeLabel: '赠送余额',
        premiumLabel: '高级模型额度',
        opensourceLabel: '开源模型额度',
        planUnknown: '未知套餐',
        planStatusLine: '订阅状态：{status}',
        planUnavailable: '套餐信息暂时不可用，已显示能读取到的额度。',
        unknownPlan: '未识别的套餐，仅显示接口返回的额度。',
        staleError: '刷新失败：{error}当前显示上次成功的数据。',
        statusActive: '活跃',
        statusCanceled: '已取消',
        statusPastDue: '逾期',
        statusTrialing: '试用中',
        statusPaused: '已暂停',
        statusUnpaid: '未支付',
        statusIncomplete: '未完成',
        statusOther: '其他（{status}）',
        errMissingKey: '未找到 CommandCode API Key（{credential}）。请先在 DSH 中配置该凭据。',
        errInvalidKey: 'API Key 无效或已过期，请检查当前凭据配置。',
        errRateLimited: '请求过于频繁，将自动重试。',
        errTimeout: '请求超时，将自动重试。',
        errNetwork: '无法连接 CommandCode，请检查网络或代理。',
        errServer: 'CommandCode 服务暂时不可用，将自动重试。',
        errBadResponse: 'CommandCode 返回了无法识别的数据格式。',
        errAborted: '请求已取消。',
        errInternal: '插件内部错误，请查看 DSH 日志。',
        errUnknown: '查询失败：{message}',
        errUnknownShort: '查询失败'
      },
      en: {
        title: 'CommandCode plan usage',
        expand: 'Show details',
        collapse: 'Hide details',
        refresh: 'Refresh now',
        retry: 'Retry',
        loadingShort: 'Loading',
        staleShort: 'Stale',
        loadingBody: 'Loading plan usage…',
        updatedAt: 'Updated {time}',
        updatedStale: 'Stale {time}',
        refreshing: 'Refreshing…',
        nextRefreshIn: 'refreshes in {n}s',
        nextRetryIn: 'retries in {n}s',
        usedPercentText: '{pct} used',
        usedCapValue: '{used} / {cap}',
        noWindowData: 'No data',
        capUnknown: 'No cap',
        percentPaused: 'Paused',
        capSuspect: 'Remaining credits exceed the plan cap; percentage is paused',
        dueNow: 'soon',
        inMinutes: 'in {n}m',
        inHours: 'in {h}h {m}m',
        inDays: 'in {d}d {h}h',
        resetsIn: 'resets {relative}',
        bucketFiveHour: '5h',
        bucketWeekly: 'Week',
        bucketMonthly: 'Month',
        shortFiveHour: '5h',
        shortWeekly: 'Wk',
        shortMonthly: 'Mo',
        nearLimit: 'Near limit',
        limitReached: 'Over limit',
        monthlySectionLabel: 'This period',
        monthlyUsedLabel: 'Period cost',
        remainingLabel: 'Remaining',
        autoRenews: 'auto-renews',
        endsAfterPeriod: 'ends at period end',
        purchasedLabel: 'Purchased',
        freeLabel: 'Free',
        premiumLabel: 'Premium',
        opensourceLabel: 'Open-source',
        planUnknown: 'Unknown plan',
        planStatusLine: 'Subscription: {status}',
        planUnavailable: 'Plan details are temporarily unavailable. Showing the credits that could be read.',
        unknownPlan: 'Unrecognized plan; showing only the credits returned by the API.',
        staleError: 'Refresh failed: {error} Showing the last successful data.',
        statusActive: 'Active',
        statusCanceled: 'Canceled',
        statusPastDue: 'Past due',
        statusTrialing: 'Trialing',
        statusPaused: 'Paused',
        statusUnpaid: 'Unpaid',
        statusIncomplete: 'Incomplete',
        statusOther: 'Other ({status})',
        errMissingKey: 'No CommandCode API key found under {credential}. Configure that credential in DSH first.',
        errInvalidKey: 'The API key is invalid or expired. Check the configured credential.',
        errRateLimited: 'Rate-limited by CommandCode. Retrying automatically.',
        errTimeout: 'The request timed out. Retrying automatically.',
        errNetwork: 'Cannot reach CommandCode. Check your network or proxy.',
        errServer: 'CommandCode is temporarily unavailable. Retrying automatically.',
        errBadResponse: 'CommandCode returned an unexpected response format.',
        errAborted: 'The request was cancelled.',
        errInternal: 'Internal plugin error. Check the DSH logs.',
        errUnknown: 'Query failed: {message}',
        errUnknownShort: 'Query failed'
      }
    };

    const CSS = [
      '#ccu-root{position:fixed;right:18px;bottom:18px;z-index:30;display:flex;flex-direction:column;align-items:flex-end;max-width:calc(100vw - 24px);color:var(--dsw-alias-label-primary);font-family:var(--dsw-font-family);font-size:12px;line-height:1.4;pointer-events:auto;box-sizing:border-box}',
      '#ccu-root *,#ccu-root *::before,#ccu-root *::after{box-sizing:border-box}',
      '#ccu-root button{font:inherit}',
      '#ccu-root button:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}',
      '#ccu-root .ccu-capsule{display:inline-grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:center;gap:2px;width:128px;height:34px;padding:0 9px;border:1px solid var(--dsw-alias-border-l2);border-radius:17px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit;cursor:grab;user-select:none;touch-action:none;box-shadow:none;white-space:nowrap;transition:background-color 120ms ease,border-color 120ms ease}',
      '#ccu-root .ccu-capsule:hover{background:var(--dsw-alias-bg-layer-1)}',
      '#ccu-root .ccu-pair{display:inline-flex;justify-content:center;align-items:center;gap:2px;min-width:0;font-variant-numeric:tabular-nums;white-space:nowrap}',
      '#ccu-root .ccu-pair-dot{flex:none;width:5px;height:5px;border-radius:50%;background:var(--dsw-static-neutral-bluish-400)}',
      '#ccu-root .ccu-pair-dot.state-ok{background:var(--dsw-static-green-500)}',
      '#ccu-root .ccu-pair-dot.state-warn{background:var(--dsw-static-amber-500)}',
      '#ccu-root .ccu-pair-dot.state-error{background:var(--dsw-static-red-500)}',
      '#ccu-root .ccu-pair-dot.state-stale{background:transparent;border:1px solid var(--dsw-static-neutral-bluish-400)}',
      '#ccu-root .ccu-pair-value{color:var(--dsw-alias-label-primary);font-size:11px;font-weight:500;line-height:14px}',
      '#ccu-root .ccu-pair-value.state-stale,#ccu-root .ccu-pair-value.state-unknown,#ccu-root .ccu-pair-value.state-loading{color:var(--dsw-alias-label-secondary)}',
      '#ccu-root .ccu-panel{width:184px;max-width:100%;padding:10px 12px 14px;border:1px solid var(--dsw-alias-border-l2);border-radius:28px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);box-shadow:none}',
      '#ccu-root .ccu-panel[data-state="warn"] .ccu-provider-name{color:var(--dsw-static-amber-500)}',
      '#ccu-root .ccu-panel[data-state="error"] .ccu-provider-name{color:var(--dsw-static-red-500)}',
      '#ccu-root .ccu-panel:is([data-state="stale"],[data-state="unknown"],[data-state="loading"]) .ccu-provider-name,#ccu-root .ccu-panel:is([data-state="stale"],[data-state="unknown"],[data-state="loading"]) .ccu-window-label,#ccu-root .ccu-panel:is([data-state="stale"],[data-state="unknown"],[data-state="loading"]) .ccu-window-pct,#ccu-root .ccu-panel:is([data-state="stale"],[data-state="unknown"],[data-state="loading"]) .ccu-window-meta,#ccu-root .ccu-panel:is([data-state="stale"],[data-state="unknown"],[data-state="loading"]) .ccu-summary-title,#ccu-root .ccu-panel:is([data-state="stale"],[data-state="unknown"],[data-state="loading"]) .ccu-summary-label,#ccu-root .ccu-panel:is([data-state="stale"],[data-state="unknown"],[data-state="loading"]) .ccu-summary-value{color:var(--dsw-alias-label-secondary)}',
      '#ccu-root .ccu-head{display:flex;align-items:center;justify-content:space-between;gap:4px;cursor:grab;user-select:none;touch-action:none}',
      '#ccu-root .ccu-head-left{display:flex;align-items:center;gap:4px;min-width:0;flex:1}',
      '#ccu-root .ccu-toolbar{display:flex;flex:none;align-items:center;justify-content:flex-end;gap:2px;margin:0 -4px 0 0}',
      '#ccu-root .ccu-icon-btn{display:inline-grid;place-items:center;width:22px;height:22px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;transition:background-color 120ms ease,color 120ms ease}',
      '#ccu-root .ccu-icon-btn:hover{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}',
      '#ccu-root .ccu-icon-btn:disabled{cursor:default;opacity:.65}',
      '#ccu-root .ccu-icon-btn.is-spinning svg{animation:ccu-spin .8s linear infinite}',
      '#ccu-root .ccu-provider-name{min-width:0;overflow:hidden;color:var(--dsw-alias-label-primary);font-size:11px;font-weight:600;line-height:16px;text-overflow:ellipsis;white-space:nowrap}',
      '#ccu-root .ccu-plan-badge{display:inline-flex;flex:none;align-items:center;height:16px;max-width:58px;padding:0 5px;overflow:hidden;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:8.5px;font-weight:600;letter-spacing:.03em;line-height:1;text-overflow:ellipsis;white-space:nowrap}',
      '#ccu-root .ccu-plan-badge.is-unknown{color:var(--dsw-alias-label-secondary)}',
      '#ccu-root .ccu-loading{display:flex;align-items:center;gap:6px;margin-top:8px;color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:16px}',
      '#ccu-root .ccu-spinner{flex:none;animation:ccu-spin .8s linear infinite}',
      '#ccu-root .ccu-error-text{margin-top:7px;color:var(--dsw-alias-label-secondary);font-size:10px;line-height:15px;overflow-wrap:anywhere}',
      '#ccu-root .ccu-retry{display:inline-flex;align-items:center;height:24px;margin-top:6px;padding:0 9px;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-size:10.5px;line-height:22px;cursor:pointer}',
      '#ccu-root .ccu-retry:hover{background:var(--dsw-alias-bg-overlay)}',
      '#ccu-root .ccu-windows{display:flex;flex-direction:column;gap:9px;margin-top:9px}',
      '#ccu-root .ccu-window{min-width:0}',
      '#ccu-root .ccu-window-head{display:flex;align-items:baseline;justify-content:space-between;gap:6px}',
      '#ccu-root .ccu-window-label{color:var(--dsw-alias-label-primary);font-size:11.5px;font-weight:600;line-height:16px;white-space:nowrap}',
      '#ccu-root .ccu-window-pct{overflow:hidden;color:var(--dsw-alias-label-primary);font-size:11px;font-weight:500;line-height:16px;font-variant-numeric:tabular-nums;text-align:right;text-overflow:ellipsis;white-space:nowrap}',
      '#ccu-root .ccu-progress{width:100%;height:3px;margin-top:4px;overflow:hidden;border-radius:2px;background:var(--dsw-alias-border-l2)}',
      '#ccu-root .ccu-progress-fill{height:100%;border-radius:inherit;background:var(--dsw-static-neutral-bluish-400);transition:width 300ms ease}',
      '#ccu-root .ccu-progress-fill.state-ok{background:var(--dsw-static-green-500)}',
      '#ccu-root .ccu-progress-fill.state-warn{background:var(--dsw-static-amber-500)}',
      '#ccu-root .ccu-progress-fill.state-error{background:var(--dsw-static-red-500)}',
      '#ccu-root .ccu-window-meta{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:2px 5px;margin-top:3px;color:var(--dsw-alias-label-secondary);font-size:10px;line-height:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}',
      '#ccu-root .ccu-summary{display:flex;flex-direction:column;gap:4px;margin-top:10px}',
      '#ccu-root .ccu-summary-title{margin-bottom:1px;color:var(--dsw-alias-label-secondary);font-size:10.5px;font-weight:500;line-height:15px}',
      '#ccu-root .ccu-summary-row{display:flex;align-items:baseline;justify-content:space-between;gap:8px;font-size:11px;line-height:17px}',
      '#ccu-root .ccu-summary-label{flex:none;color:var(--dsw-alias-label-primary)}',
      '#ccu-root .ccu-summary-value{min-width:0;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums;text-align:right;overflow-wrap:anywhere}',
      '@keyframes ccu-spin{to{transform:rotate(360deg)}}',
      '@media(max-width:480px){#ccu-root{right:10px;bottom:10px;max-width:calc(100vw - 20px)}}',
      '@media(prefers-reduced-motion:reduce){#ccu-root *{animation:none !important;transition:none !important}}'
    ].join('\n');

    const STATUS_KEYS = {
      active: 'statusActive',
      canceled: 'statusCanceled',
      past_due: 'statusPastDue',
      trialing: 'statusTrialing',
      paused: 'statusPaused',
      unpaid: 'statusUnpaid',
      incomplete: 'statusIncomplete'
    };

    function isFiniteNumber(value) {
      return typeof value === 'number' && Number.isFinite(value);
    }

    function pad2(value) {
      return value < 10 ? '0' + value : String(value);
    }

    function fmtUsd(value) {
      if (!isFiniteNumber(value)) return '—';
      if (value < 0) return '-$' + fmtUsd(-value).slice(1);
      if (value > 0 && value < 0.01) return '$' + value.toFixed(4);
      return '$' + value.toFixed(2);
    }

    function fmtPercent(value) {
      if (!isFiniteNumber(value)) return '—';
      const rounded = Math.round(value * 10) / 10;
      return (Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1)) + '%';
    }

    function fmtPercentCompact(value) {
      if (!isFiniteNumber(value)) return '—';
      return Math.round(value) + '%';
    }

    function asDate(value) {
      if (value instanceof Date) {
        return Number.isFinite(value.getTime()) ? value : null;
      }
      if (typeof value === 'number') {
        const ms = value > 1e11 ? value : value * 1000;
        const date = new Date(ms);
        return Number.isFinite(date.getTime()) ? date : null;
      }
      if (typeof value !== 'string' || value === '') return null;
      const date = new Date(value);
      return Number.isFinite(date.getTime()) ? date : null;
    }

    function fmtTime(value) {
      const date = asDate(value);
      if (!date) return '—';
      return pad2(date.getHours()) + ':' + pad2(date.getMinutes()) + ':' + pad2(date.getSeconds());
    }

    function fmtDate(value) {
      const date = asDate(value);
      if (!date) return '—';
      return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate());
    }

    function fmtDateTime(value) {
      const date = asDate(value);
      if (!date) return '—';
      return fmtDate(date) + ' ' + pad2(date.getHours()) + ':' + pad2(date.getMinutes());
    }

    function relativeReset(value, nowMs, t) {
      const date = asDate(value);
      if (!date) return '';
      const diff = date.getTime() - nowMs;
      if (diff <= 0) return t('dueNow');
      if (diff < 3600000) return t('inMinutes', { n: Math.max(1, Math.ceil(diff / 60000)) });
      const totalHours = Math.floor(diff / 3600000);
      const remMinutes = Math.floor((diff % 3600000) / 60000);
      if (totalHours < 24) return t('inHours', { h: totalHours, m: remMinutes });
      return t('inDays', { d: Math.floor(totalHours / 24), h: totalHours % 24 });
    }

    function usageLevel(percent, exceeded) {
      if (exceeded || (isFiniteNumber(percent) && percent >= 90)) return 'error';
      if (isFiniteNumber(percent) && percent >= 70) return 'warn';
      return 'ok';
    }

    function snapshotLevel(snapshot) {
      const levels = [];
      if (snapshot && snapshot.monthly && isFiniteNumber(snapshot.monthly.percent) && !snapshot.monthly.capSuspect) {
        levels.push(usageLevel(snapshot.monthly.percent, false));
      }
      if (snapshot && snapshot.fiveHour) levels.push(usageLevel(snapshot.fiveHour.percent, snapshot.fiveHour.exceeded));
      if (snapshot && snapshot.weekly) levels.push(usageLevel(snapshot.weekly.percent, snapshot.weekly.exceeded));
      if (levels.indexOf('error') !== -1) return 'error';
      if (levels.indexOf('warn') !== -1) return 'warn';
      return 'ok';
    }

    function localizedStatus(t, status) {
      const key = STATUS_KEYS[status];
      return key ? t(key) : t('statusOther', { status: String(status) });
    }

    function describeError(t, error) {
      const code = error && error.code;
      if (code === 'missing-key') {
        const credential = error && error.details && typeof error.details.credential === 'string'
          ? error.details.credential
          : 'COMMANDCODE_API_KEY';
        return t('errMissingKey', { credential: credential });
      }
      if (code === 'invalid-key') return t('errInvalidKey');
      if (code === 'rate-limited') return t('errRateLimited');
      if (code === 'timeout' || code === 'aborted') return t(code === 'aborted' ? 'errAborted' : 'errTimeout');
      if (code === 'network' || code === 'transport') return t('errNetwork');
      if (code === 'server') return t('errServer');
      if (code === 'bad-response') return t('errBadResponse');
      if (code === 'internal' || code === 'unknown-endpoint') return t('errInternal');
      return t('errUnknown', {
        message: error && error.message ? String(error.message) : t('errUnknownShort')
      });
    }

    function retryDelayMs(error, fallbackMs) {
      const details = error && error.details && typeof error.details === 'object' ? error.details : null;
      const raw = details ? details.retryAfter : null;
      if (raw === null || raw === undefined || raw === '') return fallbackMs;
      const seconds = typeof raw === 'number' ? raw : Number(raw);
      if (Number.isFinite(seconds) && seconds > 0) {
        return Math.min(300000, Math.max(1000, Math.ceil(seconds * 1000)));
      }
      const dateMs = Date.parse(String(raw));
      if (Number.isFinite(dateMs)) {
        const diff = dateMs - Date.now();
        if (diff > 0) return Math.min(300000, Math.max(1000, diff));
      }
      return fallbackMs;
    }

    function RefreshIcon(props) {
      const className = props && props.className ? props.className : undefined;
      return h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true, focusable: 'false', className: className },
        h('path', { d: 'M20 11a8 8 0 0 0-14.6-4.4L4 8', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { d: 'M4 4v4h4', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { d: 'M4 13a8 8 0 0 0 14.6 4.4L20 16', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { d: 'M20 20v-4h-4', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }

    function ChevronDownIcon() {
      return h('svg', { width: 15, height: 15, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true, focusable: 'false' },
        h('path', { d: 'M6 10l6 6 6-6', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }

    function windowModel(t, stage, labelKey, data, nowMs) {
      const label = t(labelKey);
      if (!data) {
        return { stage: stage, label: label, percent: null, pctText: '—', level: 'unknown', meta: t('noWindowData'), title: undefined };
      }
      const level = usageLevel(data.percent, data.exceeded);
      const usedCap = t('usedCapValue', { used: fmtUsd(data.used), cap: fmtUsd(data.cap) });
      let meta = usedCap;
      let title;
      if (data.resetAt) {
        const relative = relativeReset(data.resetAt, nowMs, t);
        meta = relative ? t('resetsIn', { relative: relative }) : usedCap;
        title = fmtDateTime(data.resetAt) + ' · ' + usedCap;
      } else {
        title = usedCap;
      }
      return {
        stage: stage,
        label: label,
        percent: isFiniteNumber(data.percent) ? data.percent : null,
        pctText: isFiniteNumber(data.percent) ? t('usedPercentText', { pct: fmtPercent(data.percent) }) : '—',
        level: isFiniteNumber(data.percent) ? level : 'unknown',
        meta: meta,
        title: title
      };
    }

    function monthlyModel(t, monthly, plan, nowMs) {
      const label = t('bucketMonthly');
      if (!monthly) {
        return { stage: 'month', label: label, percent: null, pctText: '—', level: 'unknown', meta: t('noWindowData') };
      }
      const capKnown = isFiniteNumber(monthly.cap) && monthly.cap > 0;
      const hasPercent = capKnown && isFiniteNumber(monthly.percent) && !monthly.capSuspect;
      const level = hasPercent ? usageLevel(monthly.percent, false) : 'ok';
      const usedCap = capKnown && isFiniteNumber(monthly.used)
        ? t('usedCapValue', { used: fmtUsd(monthly.used), cap: fmtUsd(monthly.cap) })
        : t('capUnknown');
      let meta = usedCap;
      let title = usedCap;
      const periodEnd = plan && plan.currentPeriodEnd;
      if (monthly.capSuspect) {
        meta = t('percentPaused');
        title = t('capSuspect');
      } else if (periodEnd) {
        const relative = relativeReset(periodEnd, nowMs, t);
        meta = relative ? t('resetsIn', { relative: relative }) : usedCap;
        title = fmtDateTime(periodEnd) + ' · ' + (plan.cancelAtPeriodEnd ? t('endsAfterPeriod') : t('autoRenews')) + ' · ' + usedCap;
      }
      return {
        stage: 'month',
        label: label,
        percent: hasPercent ? monthly.percent : null,
        pctText: hasPercent ? t('usedPercentText', { pct: fmtPercent(monthly.percent) }) : '—',
        level: hasPercent ? level : 'unknown',
        meta: meta,
        title: title
      };
    }

    function renderWindow(t, model, state) {
      const pct = model.percent;
      const width = pct === null ? 0 : Math.max(0, Math.min(100, pct));
      return h('div', { className: 'ccu-window' },
        h('div', { className: 'ccu-window-head' },
          h('span', { className: 'ccu-window-label' }, model.label),
          h('span', { className: 'ccu-window-pct' }, model.pctText)),
        h('div', {
          className: 'ccu-progress',
          role: 'progressbar',
          'aria-label': model.label,
          'aria-valuemin': 0,
          'aria-valuemax': 100,
          'aria-valuenow': pct === null ? 0 : pct,
          'aria-valuetext': pct === null ? model.meta : fmtPercent(pct) + ' · ' + model.meta
        }, h('div', { className: 'ccu-progress-fill state-' + state, style: { width: String(width) + '%' } })),
        h('div', { className: 'ccu-window-meta', title: model.title || undefined }, model.meta));
    }

    function apply(ctx) {
      ctx.effect(function () {
        const tag = document.createElement('style');
        tag.dataset.plugin = PLUGIN_ID;
        tag.textContent = CSS;
        document.head.append(tag);
        return function () { tag.remove(); };
      }, 'commandcode-usage: styles');

      ctx.effect(function () {
        return ctx.locale.register(NS, DICT);
      }, 'commandcode-usage: copy dictionaries');
      const boundT = ctx.locale.bind(NS);

      function CommandCodeUsagePanel(props) {
        const t = props.t || boundT;
        const [snapshot, setSnapshot] = React.useState(null);
        const [error, setError] = React.useState(null);
        const [refreshing, setRefreshing] = React.useState(false);
        const [expanded, setExpanded] = React.useState(false);
        const [now, setNow] = React.useState(Date.now());
        const [nextAt, setNextAt] = React.useState(null);
        const [position, setPosition] = React.useState(function () {
          try {
            const raw = window.localStorage.getItem(POS_KEY);
            if (raw) {
              const saved = JSON.parse(raw);
              if (saved && isFiniteNumber(saved.right) && isFiniteNumber(saved.bottom)) {
                return { right: Math.max(EDGE_PAD, saved.right), bottom: Math.max(EDGE_PAD, saved.bottom) };
              }
            }
          } catch (error) {}
          return { right: 18, bottom: 18 };
        });
        const inFlightRef = React.useRef(false);
        const timerRef = React.useRef(null);
        const scheduleRef = React.useRef(null);
        const aliveRef = React.useRef(true);
        const abortRef = React.useRef(null);
        const capsuleRef = React.useRef(null);
        const collapseRef = React.useRef(null);
        const wasExpandedRef = React.useRef(false);
        const rootRef = React.useRef(null);
        const positionRef = React.useRef(position);
        positionRef.current = position;
        const dragRef = React.useRef(null);
        const suppressClickRef = React.useRef(false);

        const refreshMs = snapshot && isFiniteNumber(snapshot.refreshMs) && snapshot.refreshMs > 0
          ? snapshot.refreshMs
          : FALLBACK_REFRESH_MS;
        const refreshMsRef = React.useRef(refreshMs);
        refreshMsRef.current = refreshMs;

        const load = React.useCallback(function () {
          if (inFlightRef.current) return;
          inFlightRef.current = true;
          setRefreshing(true);
          if (abortRef.current) abortRef.current.abort();
          const controller = new AbortController();
          abortRef.current = controller;
          ctx.connection.rpc.call(CHANNEL, 'snapshot', null, controller.signal).then(function (result) {
            if (!aliveRef.current) return;
            const stamp = Date.now();
            if (result && result.ok === true && result.value && typeof result.value === 'object') {
              const value = result.value;
              setSnapshot(value);
              setError(null);
              const ms = isFiniteNumber(value.refreshMs) && value.refreshMs > 0 ? value.refreshMs : FALLBACK_REFRESH_MS;
              refreshMsRef.current = ms;
              setNow(stamp);
              if (scheduleRef.current) scheduleRef.current(ms);
            } else {
              const failure = result && result.error && typeof result.error === 'object'
                ? result.error
                : { code: 'internal', message: '' };
              setError(failure);
              setNow(stamp);
              if (scheduleRef.current) scheduleRef.current(retryDelayMs(failure, refreshMsRef.current));
            }
          }).catch(function (failure) {
            if (!aliveRef.current) return;
            if (failure && failure.name === 'AbortError') return;
            const stamp = Date.now();
            const nextError = { code: 'transport', message: String(failure && failure.message || failure) };
            setError(nextError);
            setNow(stamp);
            if (scheduleRef.current) scheduleRef.current(retryDelayMs(nextError, refreshMsRef.current));
          }).then(function () {
            if (!aliveRef.current) return;
            inFlightRef.current = false;
            setRefreshing(false);
          });
        }, []);

        function clearTimer() {
          if (timerRef.current) {
            const dispose = timerRef.current;
            timerRef.current = null;
            try { dispose(); } catch (error) {}
          }
        }

        function scheduleNext(delay) {
          clearTimer();
          if (!aliveRef.current) return;
          const safeDelay = Math.max(1000, Math.min(300000, Math.round(delay)));
          setNextAt(Date.now() + safeDelay);
          timerRef.current = ctx.timeout(function () {
            timerRef.current = null;
            if (!aliveRef.current) return;
            if (document.hidden) {
              scheduleNext(refreshMsRef.current);
            } else {
              load();
            }
          }, safeDelay);
        }
        scheduleRef.current = scheduleNext;

        React.useEffect(function () {
          aliveRef.current = true;
          load();
          return function () {
            aliveRef.current = false;
            inFlightRef.current = false;
            clearTimer();
            if (abortRef.current) abortRef.current.abort();
          };
        }, [load]);

        React.useEffect(function () {
          if (!expanded) return undefined;
          setNow(Date.now());
          return ctx.interval(function () {
            setNow(Date.now());
          }, 1000);
        }, [expanded]);

        React.useEffect(function () {
          const onVisible = function () {
            if (!document.hidden) load();
          };
          document.addEventListener('visibilitychange', onVisible);
          return function () { document.removeEventListener('visibilitychange', onVisible); };
        }, [load]);

        React.useEffect(function () {
          if (expanded) {
            wasExpandedRef.current = true;
            if (collapseRef.current) collapseRef.current.focus();
          } else if (wasExpandedRef.current) {
            wasExpandedRef.current = false;
            if (capsuleRef.current) capsuleRef.current.focus();
          }
        }, [expanded]);

        React.useEffect(function () {
          try {
            window.localStorage.setItem(POS_KEY, JSON.stringify(position));
          } catch (error) {}
        }, [position]);

        React.useEffect(function () {
          const el = rootRef.current;
          if (!el) return undefined;
          function clampToViewport() {
            const width = el.offsetWidth || 128;
            const height = el.offsetHeight || 34;
            const maxRight = Math.max(EDGE_PAD, window.innerWidth - width - EDGE_PAD);
            const maxBottom = Math.max(EDGE_PAD, window.innerHeight - height - EDGE_PAD);
            const current = positionRef.current;
            const nextRight = Math.min(Math.max(EDGE_PAD, current.right), maxRight);
            const nextBottom = Math.min(Math.max(EDGE_PAD, current.bottom), maxBottom);
            if (nextRight !== current.right || nextBottom !== current.bottom) {
              setPosition({ right: Math.round(nextRight), bottom: Math.round(nextBottom) });
            }
          }
          clampToViewport();
          window.addEventListener('resize', clampToViewport);
          var observer = null;
          if (typeof ResizeObserver !== 'undefined') {
            observer = new ResizeObserver(clampToViewport);
            observer.observe(el);
          }
          return function () {
            window.removeEventListener('resize', clampToViewport);
            if (observer) observer.disconnect();
          };
        }, [expanded]);

        function beginDrag(event, ignoreButtons) {
          if (event.button !== 0 || event.isPrimary === false) return;
          if (ignoreButtons) {
            const target = event.target;
            if (target && typeof target.closest === 'function' && target.closest('button')) return;
          }
          dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            startRight: positionRef.current.right,
            startBottom: positionRef.current.bottom,
            moved: false
          };
          try { event.currentTarget.setPointerCapture(event.pointerId); } catch (error) {}
        }

        function moveDrag(event) {
          const drag = dragRef.current;
          if (!drag || drag.pointerId !== event.pointerId) return;
          const dx = event.clientX - drag.startX;
          const dy = event.clientY - drag.startY;
          if (!drag.moved) {
            if (Math.sqrt(dx * dx + dy * dy) < DRAG_SLOP) return;
            drag.moved = true;
          }
          event.preventDefault();
          const el = rootRef.current;
          const width = el ? el.offsetWidth : 128;
          const height = el ? el.offsetHeight : 34;
          const maxRight = Math.max(EDGE_PAD, window.innerWidth - width - EDGE_PAD);
          const maxBottom = Math.max(EDGE_PAD, window.innerHeight - height - EDGE_PAD);
          const nextRight = Math.min(Math.max(EDGE_PAD, drag.startRight - dx), maxRight);
          const nextBottom = Math.min(Math.max(EDGE_PAD, drag.startBottom - dy), maxBottom);
          setPosition({ right: Math.round(nextRight), bottom: Math.round(nextBottom) });
        }

        function endDrag(event) {
          const drag = dragRef.current;
          if (!drag || (event && event.pointerId !== undefined && event.pointerId !== drag.pointerId)) return;
          dragRef.current = null;
          if (drag.moved) {
            suppressClickRef.current = true;
            window.setTimeout(function () { suppressClickRef.current = false; }, 0);
          }
        }

        const hasData = snapshot !== null;
        const usageLevelNow = hasData ? snapshotLevel(snapshot) : 'ok';
        const loadState = error ? (hasData ? 'stale' : 'unknown') : (hasData ? null : 'loading');
        const providerState = loadState || usageLevelNow;
        const secondsToNext = nextAt !== null ? Math.max(0, Math.ceil((nextAt - now) / 1000)) : null;
        const plan = snapshot ? snapshot.plan : null;
        const monthly = snapshot ? snapshot.monthly : null;
        const planName = snapshot ? (plan && plan.name ? plan.name : t('planUnknown')) : null;
        const planKnown = !snapshot || (plan && (plan.known || plan.id === null));
        const badgeTitle = plan && plan.status ? t('planStatusLine', { status: localizedStatus(t, plan.status) }) : undefined;

        const fiveModel = windowModel(t, 'five', 'bucketFiveHour', snapshot ? snapshot.fiveHour : null, now);
        const weekModel = windowModel(t, 'week', 'bucketWeekly', snapshot ? snapshot.weekly : null, now);
        const monthModel = monthlyModel(t, monthly, plan, now);
        const stateFor = function (model) {
          return loadState || model.level || 'unknown';
        };
        const renderPair = function (key, model, title) {
          const pairState = stateFor(model);
          return h('span', { key: key, className: 'ccu-pair', title: title },
            h('span', { className: 'ccu-pair-dot state-' + pairState, 'aria-hidden': true }),
            h('strong', { className: 'ccu-pair-value' + (loadState ? ' state-' + loadState : '') }, fmtPercentCompact(model.percent)));
        };

        if (!expanded) {
          const ariaParts = ['CommandCode'];
          if (hasData) {
            ariaParts.push(t('shortFiveHour') + ' ' + fmtPercentCompact(fiveModel.percent));
            ariaParts.push(t('shortWeekly') + ' ' + fmtPercentCompact(weekModel.percent));
            ariaParts.push(t('shortMonthly') + ' ' + fmtPercentCompact(monthModel.percent));
            if (error) ariaParts.push(t('staleShort'));
          } else {
            ariaParts.push(error ? describeError(t, error) : t('loadingShort'));
          }
          ariaParts.push(t('expand'));
          const capsuleTitle = error ? describeError(t, error) : t('title') + (planName ? ' · ' + planName : '');
          return h('div', {
            id: 'ccu-root',
            ref: rootRef,
            style: { right: position.right + 'px', bottom: position.bottom + 'px' }
          },
            h('button', {
              ref: capsuleRef,
              id: 'ccu-capsule',
              type: 'button',
              className: 'ccu-capsule',
              'aria-label': ariaParts.join(' · '),
              'aria-expanded': 'false',
              'aria-controls': 'ccu-content',
              'aria-busy': (!hasData && refreshing) ? 'true' : 'false',
              title: capsuleTitle,
              onPointerDown: function (event) { beginDrag(event, false); },
              onPointerMove: moveDrag,
              onPointerUp: endDrag,
              onPointerCancel: endDrag,
              onLostPointerCapture: endDrag,
              onClick: function () {
                if (suppressClickRef.current) {
                  suppressClickRef.current = false;
                  return;
                }
                setExpanded(true);
              }
            },
              renderPair('five', fiveModel, t('bucketFiveHour') + ' · ' + fiveModel.meta),
              renderPair('week', weekModel, t('bucketWeekly') + ' · ' + weekModel.meta),
              renderPair('month', monthModel, t('remainingLabel') + ' ' + fmtUsd(monthly ? monthly.remaining : null) + ' · ' + monthModel.meta)));
        }

        let updatedLabel;
        if (hasData) {
          updatedLabel = error
            ? t('updatedStale', { time: fmtTime(snapshot.fetchedAt) })
            : t('updatedAt', { time: fmtTime(snapshot.fetchedAt) });
        } else {
          updatedLabel = refreshing ? t('refreshing') : (error ? describeError(t, error) : t('loadingBody'));
        }
        let nextHint = '';
        if (refreshing) nextHint = t('refreshing');
        else if (secondsToNext !== null) nextHint = error ? t('nextRetryIn', { n: secondsToNext }) : t('nextRefreshIn', { n: secondsToNext });
        const refreshTitle = t('refresh') + ' · ' + updatedLabel + (nextHint ? ' · ' + nextHint : '');

        let providerTitle = planName || 'CommandCode';
        if (plan && plan.status) providerTitle += ' · ' + t('planStatusLine', { status: localizedStatus(t, plan.status) });
        if (hasData && snapshot.subscriptionUnavailable) providerTitle += ' · ' + t('planUnavailable');
        if (hasData && plan && plan.id && !plan.known) providerTitle += ' · ' + t('unknownPlan');
        if (hasData && monthly && monthly.capSuspect) providerTitle += ' · ' + t('capSuspect');
        if (error) providerTitle += ' · ' + describeError(t, error);

        const content = [];
        if (!hasData) {
          if (error) {
            content.push(h('div', { key: 'error', className: 'ccu-error-text', role: 'alert' }, describeError(t, error)));
          }
          if (refreshing || !error) {
            content.push(h('div', { key: 'loading', className: 'ccu-loading', role: 'status' },
              h(RefreshIcon, { className: 'ccu-spinner' }),
              h('span', null, t('loadingBody'))));
          }
          if (error && !refreshing) {
            content.push(h('button', {
              key: 'retry',
              type: 'button',
              className: 'ccu-retry',
              onClick: load
            }, t('retry')));
          }
        } else {
          content.push(h('div', { key: 'windows', className: 'ccu-windows' },
            renderWindow(t, fiveModel, stateFor(fiveModel)),
            renderWindow(t, weekModel, stateFor(weekModel)),
            renderWindow(t, monthModel, stateFor(monthModel))));

          const capKnown = monthly && isFiniteNumber(monthly.cap) && monthly.cap > 0;
          const usedValue = monthly && monthly.capSuspect
            ? t('percentPaused')
            : capKnown && isFiniteNumber(monthly.used)
              ? fmtUsd(monthly.used)
              : t('capUnknown');
          const summaryRows = [
            h('div', { key: 'used', className: 'ccu-summary-row' },
              h('span', { className: 'ccu-summary-label' }, t('monthlyUsedLabel')),
              h('span', { className: 'ccu-summary-value' }, usedValue)),
            h('div', { key: 'remaining', className: 'ccu-summary-row' },
              h('span', { className: 'ccu-summary-label' }, t('remainingLabel')),
              h('span', { className: 'ccu-summary-value' }, fmtUsd(monthly ? monthly.remaining : null)))
          ];
          if (monthly && monthly.purchasedCredits > 0) {
            summaryRows.push(h('div', { key: 'purchased', className: 'ccu-summary-row' },
              h('span', { className: 'ccu-summary-label' }, t('purchasedLabel')),
              h('span', { className: 'ccu-summary-value' }, fmtUsd(monthly.purchasedCredits))));
          }
          if (monthly && monthly.freeCredits > 0) {
            summaryRows.push(h('div', { key: 'free', className: 'ccu-summary-row' },
              h('span', { className: 'ccu-summary-label' }, t('freeLabel')),
              h('span', { className: 'ccu-summary-value' }, fmtUsd(monthly.freeCredits))));
          }
          if (monthly && monthly.premiumMonthlyCredits > 0) {
            summaryRows.push(h('div', { key: 'premium', className: 'ccu-summary-row' },
              h('span', { className: 'ccu-summary-label' }, t('premiumLabel')),
              h('span', { className: 'ccu-summary-value' }, fmtUsd(monthly.premiumMonthlyCredits))));
          }
          if (monthly && monthly.opensourceMonthlyCredits > 0) {
            summaryRows.push(h('div', { key: 'opensource', className: 'ccu-summary-row' },
              h('span', { className: 'ccu-summary-label' }, t('opensourceLabel')),
              h('span', { className: 'ccu-summary-value' }, fmtUsd(monthly.opensourceMonthlyCredits))));
          }
          content.push(h('div', { key: 'summary', className: 'ccu-summary' },
            h('div', { className: 'ccu-summary-title' }, t('monthlySectionLabel')),
            summaryRows));
        }

        return h('div', {
          id: 'ccu-root',
          ref: rootRef,
          style: { right: position.right + 'px', bottom: position.bottom + 'px' }
        },
          h('section', {
            id: 'ccu-panel',
            className: 'ccu-panel',
            'data-state': providerState,
            'aria-label': t('title'),
            'aria-busy': refreshing ? 'true' : 'false',
            onKeyDown: function (event) {
              if (event.key === 'Escape') {
                event.stopPropagation();
                setExpanded(false);
              }
            }
          },
            h('div', {
              className: 'ccu-head',
              onPointerDown: function (event) { beginDrag(event, true); },
              onPointerMove: moveDrag,
              onPointerUp: endDrag,
              onPointerCancel: endDrag,
              onLostPointerCapture: endDrag
            },
              h('div', { className: 'ccu-head-left' },
                h('span', { className: 'ccu-provider-name', title: providerTitle }, 'CommandCode'),
                planName ? h('span', {
                  className: 'ccu-plan-badge' + (planKnown ? '' : ' is-unknown'),
                  title: badgeTitle
                }, planName) : null),
              h('div', { className: 'ccu-toolbar' },
                h('button', {
                  type: 'button',
                  className: 'ccu-icon-btn' + (refreshing ? ' is-spinning' : ''),
                  'aria-label': t('refresh'),
                  title: refreshTitle,
                  disabled: refreshing,
                  onClick: load
                }, h(RefreshIcon)),
                h('button', {
                  ref: collapseRef,
                  type: 'button',
                  className: 'ccu-icon-btn',
                  'aria-label': t('collapse'),
                  'aria-expanded': 'true',
                  'aria-controls': 'ccu-content',
                  title: t('collapse'),
                  onClick: function () { setExpanded(false); }
                }, h(ChevronDownIcon)))),
            h('div', { key: 'content', id: 'ccu-content', className: 'ccu-content' }, content)));
      }

      ctx.slots.inject('shell.overlay', function () {
        return ctx.slots.register({
          name: 'shell.overlay',
          id: 'commandcode-usage',
          order: 120,
          label: function () { return boundT('title'); },
          locale: NS
        }, function (props) {
          return h(CommandCodeUsagePanel, { t: props.t || boundT });
        });
      });
    }

    return {
      inject: ['slots', 'std:timer', 'connection', 'locale'],
      apply: apply
    };
  }
});
