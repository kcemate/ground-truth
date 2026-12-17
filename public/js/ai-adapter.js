/**
 * Optional Socratic AI adapter for Ground Truth.
 * Progressively enhances the standalone workbench when Cloudflare Pages Functions
 * (/api/practice, /api/coach) are live, while staying 100% silent and error-free
 * when running statically offline or without AI bindings.
 */

const PROBE_CACHE_KEY = 'ground-truth:ai-probe';

function readProbeCache() {
  try {
    if (typeof globalThis !== 'undefined' && globalThis.sessionStorage) {
      const v = globalThis.sessionStorage.getItem(PROBE_CACHE_KEY);
      if (v === '1') return true;
      if (v === '0') return false;
    }
  } catch {
    // Ignore sessionStorage restrictions.
  }
  return null;
}

function writeProbeCache(available) {
  try {
    if (typeof globalThis !== 'undefined' && globalThis.sessionStorage) {
      globalThis.sessionStorage.setItem(PROBE_CACHE_KEY, available ? '1' : '0');
    }
  } catch {
    // Ignore sessionStorage restrictions.
  }
}

function canUseNetwork() {
  if (typeof globalThis === 'undefined' || typeof globalThis.fetch !== 'function') return false;
  if (globalThis.location && globalThis.location.protocol === 'file:') return false;
  if (globalThis.navigator && globalThis.navigator.onLine === false) return false;
  return true;
}

function clampText(text, max = 1150) {
  const s = String(text || '').trim();
  return s.length > max ? s.slice(0, max - 3) + '...' : s;
}

function extractSuggestionsFromReply(reply) {
  if (!reply || typeof reply !== 'string') return [];
  const lines = reply
    .split(/\n+/)
    .map((line) => line.replace(/^[-*\d.)\s]+/, '').trim())
    .filter(Boolean);
  return lines.length ? lines : [reply.trim()];
}

/**
 * Create a lightweight optional Socratic assistant adapter.
 *
 * @param {object} [options]
 * @param {boolean} [options.enabled=true]
 * @param {string} [options.baseUrl='']
 * @param {typeof fetch} [options.fetchImpl]
 * @param {number} [options.timeoutMs=2500]
 */
export function createSocraticAdapter(options = {}) {
  const enabled = options.enabled !== false;
  const baseUrl = typeof options.baseUrl === 'string' ? options.baseUrl.replace(/\/$/, '') : '';
  const fetchImpl = options.fetchImpl || (typeof globalThis !== 'undefined' ? globalThis.fetch : null);
  const timeoutMs = typeof options.timeoutMs === 'number' ? options.timeoutMs : 2500;

  let available = enabled ? readProbeCache() : false;
  let probePromise = null;

  function setAvailable(next) {
    available = Boolean(next);
    writeProbeCache(available);
  }

  async function timedFetch(url, init = {}) {
    if (!fetchImpl) throw new Error('fetch_unavailable');
    if (typeof AbortController === 'undefined') {
      return fetchImpl(url, init);
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      return await fetchImpl(url, { ...init, signal: ctrl.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  /**
   * Synchronous availability indicator. Defaults to false until confirmed.
   * @returns {boolean}
   */
  function isAvailable() {
    return enabled && available === true;
  }

  /**
   * Quietly probe /api/practice once per session to check whether AI endpoints exist.
   * Never throws and caches result in sessionStorage.
   * @returns {Promise<boolean>}
   */
  async function checkAvailability() {
    if (!enabled) return false;
    if (available !== null) return available;
    if (!options.fetchImpl && !canUseNetwork()) {
      available = false;
      return false;
    }
    if (probePromise) return probePromise;

    probePromise = (async () => {
      try {
        const res = await timedFetch(`${baseUrl}/api/practice`, {
          method: 'GET',
          headers: { accept: 'application/json' },
        });
        if (!res || !res.ok) {
          setAvailable(false);
          return false;
        }
        const data = await res.json().catch(() => null);
        const ok = Boolean(data && data.ok === true);
        setAvailable(ok);
        return ok;
      } catch {
        setAvailable(false);
        return false;
      } finally {
        probePromise = null;
      }
    })();

    return probePromise;
  }

  async function postJson(path, payload) {
    if (!enabled || (!options.fetchImpl && !canUseNetwork())) {
      return { ok: false, unavailable: true, reason: 'offline', data: null };
    }
    try {
      const res = await timedFetch(`${baseUrl}${path}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || data.error) {
        const err = (data && data.error) || `http_${res.status}`;
        if (res.status === 404 || res.status === 503 || err === 'ai_unavailable') {
          setAvailable(false);
        }
        return { ok: false, unavailable: res.status === 404 || res.status === 503, reason: err, data };
      }
      setAvailable(true);
      return { ok: true, unavailable: false, reason: null, data };
    } catch {
      setAvailable(false);
      return { ok: false, unavailable: true, reason: 'network', data: null };
    }
  }

  /**
   * Ask the optional coach to surface hidden assumptions for a situation.
   * @param {{ domain?: 'work'|'personal', situation: string, conventionalPath?: string }} input
   * @returns {Promise<{ ok: boolean, reply: string|null, suggestions: string[], reason?: string|null }>}
   */
  async function nudgeAssumptions(input = {}) {
    const domain = input.domain === 'personal' ? 'personal life' : 'working life';
    const situation = String(input.situation || '').trim();
    const conventionalPath = String(input.conventionalPath || '').trim();
    if (!situation) {
      return { ok: false, reply: null, suggestions: [], reason: 'empty_situation' };
    }
    const content = clampText(
      `Domain: ${domain}. Situation: ${situation}` +
        (conventionalPath ? ` Default path: ${conventionalPath}` : '') +
        ' What hidden assumption might I be treating as a fact here?'
    );
    const res = await postJson('/api/practice', {
      lesson: 3,
      messages: [{ role: 'user', content }],
    });
    if (!res.ok) {
      return { ok: false, reply: null, suggestions: [], reason: res.reason };
    }
    const reply = String(res.data.reply || '').trim();
    return {
      ok: true,
      reply,
      suggestions: extractSuggestionsFromReply(reply),
      reason: null,
    };
  }

  /**
   * Ask the optional coach to pressure-test one specific assumption.
   * @param {{ statement: string, situation?: string }} input
   * @returns {Promise<{ ok: boolean, question: string|null, reply: string|null, reason?: string|null }>}
   */
  async function challengeAssumption(input = {}) {
    const statement = String(input.statement || '').trim();
    const situation = String(input.situation || '').trim();
    if (!statement) {
      return { ok: false, question: null, reply: null, reason: 'empty_statement' };
    }
    const content = clampText(
      (situation ? `Context: ${situation} ` : '') +
        `Belief I want to test: "${statement}". How could I check if this is a convention or a real constraint?`
    );
    const res = await postJson('/api/practice', {
      lesson: 4,
      messages: [{ role: 'user', content }],
    });
    if (!res.ok) {
      return { ok: false, question: null, reply: null, reason: res.reason };
    }
    const reply = String(res.data.reply || '').trim();
    return {
      ok: true,
      question: reply,
      reply,
      reason: null,
    };
  }

  /**
   * Optional thin wrapper over /api/coach for full multi-turn coaching if enabled.
   * @param {{ messages: Array<{role: string, content: string}>, step?: number, finish?: boolean }} input
   */
  async function coachTurn(input = {}) {
    const res = await postJson('/api/coach', {
      messages: Array.isArray(input.messages) ? input.messages : [],
      step: input.step || 1,
      finish: Boolean(input.finish),
    });
    if (!res.ok) {
      return { ok: false, reason: res.reason, data: null };
    }
    return { ok: true, reason: null, data: res.data };
  }

  return {
    isAvailable,
    checkAvailability,
    nudgeAssumptions,
    suggestAssumptions: nudgeAssumptions,
    challengeAssumption,
    challengeStatement: challengeAssumption,
    coachTurn,
  };
}
