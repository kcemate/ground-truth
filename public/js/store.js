/**
 * Local-first persistence store for Ground Truth.
 * Stores all learning progress, workbench drafts, saved breakdowns, and rules
 * under versioned key 'ground-truth:v1' with safe in-memory fallback.
 */

export const STORAGE_KEY = 'ground-truth:v1';
export const LEGACY_STORAGE_KEY = 'groundtruth.course.v1';
export const DEFAULT_CONCEPT_ID = 'first-principles';

const memoryStore = new Map();
const listeners = new Set();

function getStorage() {
  try {
    if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
      const probeKey = '__gt_probe__';
      globalThis.localStorage.setItem(probeKey, '1');
      globalThis.localStorage.removeItem(probeKey);
      return globalThis.localStorage;
    }
  } catch {
    // Fall back to in-memory storage when localStorage is unavailable or blocked.
  }
  return null;
}

function readRaw(key) {
  const ls = getStorage();
  if (ls) {
    try {
      return ls.getItem(key);
    } catch {
      return memoryStore.get(key) ?? null;
    }
  }
  return memoryStore.get(key) ?? null;
}

function writeRaw(key, value) {
  const ls = getStorage();
  if (ls) {
    try {
      ls.setItem(key, value);
      return;
    } catch {
      // Fall back to in-memory storage on quota or security errors.
    }
  }
  memoryStore.set(key, value);
}

function removeRaw(key) {
  const ls = getStorage();
  if (ls) {
    try {
      ls.removeItem(key);
    } catch {
      // Ignore storage removal errors.
    }
  }
  memoryStore.delete(key);
}

function makeId(prefix) {
  const rand = Math.random().toString(36).slice(2, 7);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function createInitialState() {
  return {
    version: 1,
    activeConceptId: DEFAULT_CONCEPT_ID,
    completedModuleIds: [],
    completedScenarioIds: [],
    drafts: {},
    breakdowns: [],
    customRules: [],
  };
}

function uniqueStrings(arr) {
  if (!Array.isArray(arr)) return [];
  const seen = new Set();
  const out = [];
  for (const item of arr) {
    if (typeof item === 'string' && item.trim() && !seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }
  return out;
}

function normalizeAssumption(item) {
  if (!item || typeof item !== 'object') return null;
  const text = typeof item.text === 'string' ? item.text.trim() : '';
  if (!text) return null;
  const validClass =
    item.classification === 'convention' || item.classification === 'ground-truth'
      ? item.classification
      : 'unclassified';
  const out = {
    id: typeof item.id === 'string' && item.id ? item.id : makeId('as'),
    text,
    classification: validClass,
  };
  if (typeof item.inversionNote === 'string' && item.inversionNote.trim()) {
    out.inversionNote = item.inversionNote.trim();
  }
  if (typeof item.groundingTag === 'string' && item.groundingTag.trim()) {
    out.groundingTag = item.groundingTag.trim();
  }
  return out;
}

function normalizeReconstruction(item) {
  if (!item || typeof item !== 'object') return null;
  const text = typeof item.text === 'string' ? item.text.trim() : '';
  if (!text) return null;
  return {
    id: typeof item.id === 'string' && item.id ? item.id : makeId('rc'),
    text,
    isSelected: Boolean(item.isSelected),
  };
}

function normalizeBreakdown(raw, existing = null) {
  const now = new Date().toISOString();
  const domain = raw?.domain === 'personal' ? 'personal' : 'work';
  const status = raw?.status === 'draft' ? 'draft' : 'completed';
  const clarityRaw = Number(raw?.clarityScore);
  const clarityScore =
    Number.isInteger(clarityRaw) && clarityRaw >= 1 && clarityRaw <= 5 ? clarityRaw : undefined;

  const out = {
    id:
      (existing && existing.id) ||
      (typeof raw?.id === 'string' && raw.id.trim() ? raw.id.trim() : makeId('bd')),
    conceptId:
      typeof raw?.conceptId === 'string' && raw.conceptId.trim()
        ? raw.conceptId.trim()
        : existing?.conceptId || DEFAULT_CONCEPT_ID,
    domain,
    title: typeof raw?.title === 'string' ? raw.title.trim() : existing?.title || 'Untitled breakdown',
    situation: typeof raw?.situation === 'string' ? raw.situation.trim() : existing?.situation || '',
    conventionalPath:
      typeof raw?.conventionalPath === 'string'
        ? raw.conventionalPath.trim()
        : existing?.conventionalPath || '',
    assumptions: Array.isArray(raw?.assumptions)
      ? raw.assumptions.map(normalizeAssumption).filter(Boolean)
      : existing?.assumptions || [],
    reconstructions: Array.isArray(raw?.reconstructions)
      ? raw.reconstructions.map(normalizeReconstruction).filter(Boolean)
      : existing?.reconstructions || [],
    nextAction:
      typeof raw?.nextAction === 'string' ? raw.nextAction.trim() : existing?.nextAction || '',
    status,
    createdAt: existing?.createdAt || (typeof raw?.createdAt === 'string' ? raw.createdAt : now),
    updatedAt: now,
  };

  const successSignal =
    typeof raw?.successSignal === 'string' ? raw.successSignal.trim() : existing?.successSignal;
  if (successSignal) out.successSignal = successSignal;

  if (clarityScore !== undefined) out.clarityScore = clarityScore;
  else if (existing?.clarityScore !== undefined && raw?.clarityScore === undefined) {
    out.clarityScore = existing.clarityScore;
  }

  if (typeof raw?.revisitReflection === 'string') {
    const trimmed = raw.revisitReflection.trim();
    if (trimmed) out.revisitReflection = trimmed;
  } else if (existing?.revisitReflection) {
    out.revisitReflection = existing.revisitReflection;
  }

  return out;
}

function normalizeCustomRule(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const text = typeof raw.text === 'string' ? raw.text.trim() : '';
  if (!text) return null;
  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : makeId('rule'),
    conceptId:
      typeof raw.conceptId === 'string' && raw.conceptId ? raw.conceptId : DEFAULT_CONCEPT_ID,
    text,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString(),
  };
}

function normalizeState(raw) {
  const base = createInitialState();
  if (!raw || typeof raw !== 'object') return base;
  return {
    version: 1,
    activeConceptId:
      typeof raw.activeConceptId === 'string' && raw.activeConceptId.trim()
        ? raw.activeConceptId.trim()
        : DEFAULT_CONCEPT_ID,
    completedModuleIds: uniqueStrings(raw.completedModuleIds),
    completedScenarioIds: uniqueStrings(raw.completedScenarioIds),
    drafts: raw.drafts && typeof raw.drafts === 'object' && !Array.isArray(raw.drafts)
      ? clone(raw.drafts)
      : {},
    breakdowns: Array.isArray(raw.breakdowns)
      ? raw.breakdowns.map((b) => normalizeBreakdown(b, { id: b?.id, createdAt: b?.createdAt })).filter(Boolean)
      : [],
    customRules: Array.isArray(raw.customRules)
      ? raw.customRules.map(normalizeCustomRule).filter(Boolean)
      : [],
  };
}

/**
 * Gentle non-destructive check for legacy 'groundtruth.course.v1' storage.
 * Leaves legacy data completely untouched and returns a clean v1 initial state.
 */
function initializeCleanFromLegacyIfNeeded() {
  try {
    const legacy = readRaw(LEGACY_STORAGE_KEY);
    if (legacy) {
      JSON.parse(legacy); // Verify readability without mutating or deleting legacy data.
    }
  } catch {
    // Ignore malformed legacy payload.
  }
  return createInitialState();
}

function notify(state) {
  const snapshot = clone(state);
  for (const fn of listeners) {
    try {
      fn(snapshot);
    } catch {
      // Keep other subscribers unaffected.
    }
  }
}

/**
 * Load the current normalized UserStateV1.
 * @returns {object}
 */
export function loadState() {
  const raw = readRaw(STORAGE_KEY);
  if (!raw) {
    return initializeCleanFromLegacyIfNeeded();
  }
  try {
    return normalizeState(JSON.parse(raw));
  } catch {
    return createInitialState();
  }
}

/**
 * Save state to persistent storage and notify subscribers.
 * @param {object} state
 * @returns {object}
 */
export function saveState(state) {
  const normalized = normalizeState(state);
  writeRaw(STORAGE_KEY, JSON.stringify(normalized));
  notify(normalized);
  return clone(normalized);
}

/**
 * Subscribe to state changes. Returns an unsubscribe function.
 * @param {(state: object) => void} fn
 * @returns {() => void}
 */
export function subscribe(fn) {
  if (typeof fn !== 'function') return () => {};
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/**
 * Reset v1 state cleanly (does not delete legacy storage).
 * @returns {object}
 */
export function resetState() {
  removeRaw(STORAGE_KEY);
  const fresh = createInitialState();
  notify(fresh);
  return clone(fresh);
}

/**
 * Switch active concept id.
 * @param {string} conceptId
 * @returns {object}
 */
export function setActiveConcept(conceptId) {
  const state = loadState();
  if (typeof conceptId === 'string' && conceptId.trim()) {
    state.activeConceptId = conceptId.trim();
  }
  return saveState(state);
}

/**
 * Mark a curriculum module complete (idempotent).
 * @param {string} moduleId
 * @returns {object}
 */
export function markModuleComplete(moduleId) {
  const state = loadState();
  if (typeof moduleId === 'string' && moduleId.trim() && !state.completedModuleIds.includes(moduleId)) {
    state.completedModuleIds.push(moduleId);
    return saveState(state);
  }
  return state;
}

/**
 * Mark a practice scenario complete (idempotent).
 * @param {string} scenarioId
 * @returns {object}
 */
export function markScenarioComplete(scenarioId) {
  const state = loadState();
  if (typeof scenarioId === 'string' && scenarioId.trim() && !state.completedScenarioIds.includes(scenarioId)) {
    state.completedScenarioIds.push(scenarioId);
    return saveState(state);
  }
  return state;
}

/**
 * Retrieve the saved workbench draft for a concept, or null.
 * @param {string} [conceptId='first-principles']
 * @returns {object|null}
 */
export function getDraft(conceptId = DEFAULT_CONCEPT_ID) {
  const state = loadState();
  const key = conceptId || DEFAULT_CONCEPT_ID;
  return state.drafts[key] ? clone(state.drafts[key]) : null;
}

/**
 * Save or update the workbench draft for a concept.
 * @param {string} conceptId
 * @param {object} draft
 * @returns {object}
 */
export function saveDraft(conceptId, draft) {
  const state = loadState();
  const key = conceptId || DEFAULT_CONCEPT_ID;
  const saved = {
    ...(draft && typeof draft === 'object' ? clone(draft) : {}),
    conceptId: key,
    updatedAt: new Date().toISOString(),
  };
  state.drafts[key] = saved;
  saveState(state);
  return clone(saved);
}

/**
 * Clear the saved workbench draft for a concept.
 * @param {string} [conceptId='first-principles']
 * @returns {object}
 */
export function clearDraft(conceptId = DEFAULT_CONCEPT_ID) {
  const state = loadState();
  const key = conceptId || DEFAULT_CONCEPT_ID;
  if (Object.prototype.hasOwnProperty.call(state.drafts, key)) {
    delete state.drafts[key];
    return saveState(state);
  }
  return state;
}

/**
 * Save a new breakdown or replace an existing breakdown with the same id.
 * @param {object} breakdown
 * @returns {object} The saved SavedBreakdown
 */
export function saveBreakdown(breakdown) {
  const state = loadState();
  const idx = breakdown?.id ? state.breakdowns.findIndex((b) => b.id === breakdown.id) : -1;
  const existing = idx >= 0 ? state.breakdowns[idx] : null;
  const saved = normalizeBreakdown(breakdown, existing);
  if (idx >= 0) {
    state.breakdowns[idx] = saved;
  } else {
    state.breakdowns.unshift(saved);
  }
  saveState(state);
  return clone(saved);
}

/**
 * Partially update a saved breakdown by id (e.g. revisitReflection, title, nextAction).
 * @param {string} id
 * @param {object} patch
 * @returns {object|null} Updated breakdown or null if not found
 */
export function updateBreakdown(id, patch) {
  const state = loadState();
  const idx = state.breakdowns.findIndex((b) => b.id === id);
  if (idx < 0) return null;
  const existing = state.breakdowns[idx];
  const merged = {
    ...existing,
    ...(patch && typeof patch === 'object' ? patch : {}),
    id: existing.id,
    createdAt: existing.createdAt,
  };
  const updated = normalizeBreakdown(merged, existing);
  state.breakdowns[idx] = updated;
  saveState(state);
  return clone(updated);
}

/**
 * Delete a saved breakdown by id.
 * @param {string} id
 * @returns {boolean} True if removed
 */
export function deleteBreakdown(id) {
  const state = loadState();
  const before = state.breakdowns.length;
  state.breakdowns = state.breakdowns.filter((b) => b.id !== id);
  if (state.breakdowns.length === before) return false;
  saveState(state);
  return true;
}

/**
 * Add a user-authored personal rule to the Library.
 * @param {string} text
 * @param {string} [conceptId='first-principles']
 * @returns {object|null} Created custom rule or null if empty
 */
export function addCustomRule(text, conceptId = DEFAULT_CONCEPT_ID) {
  const trimmed = typeof text === 'string' ? text.trim() : '';
  if (!trimmed) return null;
  const state = loadState();
  const rule = {
    id: makeId('rule'),
    conceptId: conceptId || DEFAULT_CONCEPT_ID,
    text: trimmed,
    createdAt: new Date().toISOString(),
  };
  state.customRules.unshift(rule);
  saveState(state);
  return clone({ ...rule, source: 'custom', title: 'Personal Rule', isCustom: true });
}

/**
 * Delete a custom rule by id.
 * @param {string} id
 * @returns {boolean}
 */
export function deleteCustomRule(id) {
  const state = loadState();
  const before = state.customRules.length;
  state.customRules = state.customRules.filter((r) => r.id !== id);
  if (state.customRules.length === before) return false;
  saveState(state);
  return true;
}

/**
 * Return unlocked curriculum bedrock rules for a concept plus matching custom rules.
 * @param {object} [concept]
 * @returns {Array<{id: string, source: 'module'|'custom', title: string, text: string, conceptId: string, isCustom: boolean, order?: number}>}
 */
export function getUnlockedRules(concept) {
  const state = loadState();
  const completedSet = new Set(state.completedModuleIds);
  const rules = [];

  if (concept && Array.isArray(concept.curriculum)) {
    for (const mod of concept.curriculum) {
      if (completedSet.has(mod.id) && mod.bedrockRule) {
        rules.push({
          id: mod.id,
          source: 'module',
          order: mod.order,
          title: mod.title,
          text: mod.bedrockRule,
          conceptId: concept.id || DEFAULT_CONCEPT_ID,
          isCustom: false,
        });
      }
    }
  }

  for (const r of state.customRules) {
    if (!concept || !concept.id || r.conceptId === concept.id) {
      rules.push({
        id: r.id,
        source: 'custom',
        title: 'Personal Rule',
        text: r.text,
        conceptId: r.conceptId,
        createdAt: r.createdAt,
        isCustom: true,
      });
    }
  }

  return rules;
}

/**
 * Format a SavedBreakdown as clean, portable Markdown.
 * @param {object} breakdown
 * @returns {string}
 */
export function formatBreakdownMarkdown(breakdown) {
  if (!breakdown || typeof breakdown !== 'object') return '';
  const domainLabel = breakdown.domain === 'personal' ? 'Personal Life' : 'Working Life';
  const dateStr = breakdown.updatedAt || breakdown.createdAt || new Date().toISOString();
  const formattedDate = dateStr.slice(0, 10);

  const assumptions = Array.isArray(breakdown.assumptions) ? breakdown.assumptions : [];
  const conventions = assumptions.filter((a) => a.classification === 'convention');
  const truths = assumptions.filter((a) => a.classification === 'ground-truth');
  const unclassified = assumptions.filter((a) => a.classification === 'unclassified');

  const reconstructions = Array.isArray(breakdown.reconstructions) ? breakdown.reconstructions : [];
  const chosen = reconstructions.find((r) => r.isSelected) || reconstructions[0] || null;
  const alternatives = reconstructions.filter((r) => r !== chosen);

  const lines = [
    `# ${breakdown.title || 'First Principles Breakdown'}`,
    `*Ground Truth · ${domainLabel} · ${formattedDate}*`,
    '',
  ];

  if (breakdown.situation) {
    lines.push('## Situation', breakdown.situation, '');
  }

  if (breakdown.conventionalPath) {
    lines.push('## Conventional Default', breakdown.conventionalPath, '');
  }

  if (conventions.length) {
    lines.push('## Inherited Conventions Questioned');
    for (const c of conventions) {
      lines.push(c.inversionNote ? `- ~~${c.text}~~ — *${c.inversionNote}*` : `- ~~${c.text}~~`);
    }
    lines.push('');
  }

  if (truths.length) {
    lines.push('## Ground Truths');
    for (const t of truths) {
      lines.push(t.groundingTag ? `- ${t.text} *(${t.groundingTag})*` : `- ${t.text}`);
    }
    lines.push('');
  }

  if (unclassified.length) {
    lines.push('## Open Questions');
    for (const u of unclassified) {
      lines.push(`- ${u.text}`);
    }
    lines.push('');
  }

  if (chosen) {
    lines.push('## Reconstructed Direction', chosen.text, '');
    if (alternatives.length) {
      lines.push('### Other Options Considered');
      for (const alt of alternatives) {
        lines.push(`- ${alt.text}`);
      }
      lines.push('');
    }
  }

  if (breakdown.nextAction) {
    lines.push('## 7-Day Test', breakdown.nextAction);
    if (breakdown.successSignal) {
      lines.push('', `**Success signal:** ${breakdown.successSignal}`);
    }
    if (breakdown.clarityScore) {
      lines.push(`**Clarity:** ${breakdown.clarityScore} / 5`);
    }
    lines.push('');
  }

  if (breakdown.revisitReflection) {
    lines.push('## Revisit Reflection', breakdown.revisitReflection, '');
  }

  return lines.join('\n').trim() + '\n';
}

/**
 * Format an array of rules as clean Markdown.
 * @param {Array<{title?: string, text: string}>} rules
 * @returns {string}
 */
export function formatRulesMarkdown(rules) {
  const list = Array.isArray(rules) ? rules : [];
  const lines = ['# Ground Truth — Bedrock Rules', ''];
  if (!list.length) {
    lines.push('Complete a module or add a personal rule to build your reference sheet.');
    return lines.join('\n') + '\n';
  }
  list.forEach((rule, index) => {
    const label = rule.title ? `**${rule.title}:** ` : '';
    lines.push(`${index + 1}. ${label}${rule.text}`);
  });
  return lines.join('\n') + '\n';
}

/**
 * Export full Ground Truth state as formatted JSON string.
 * @returns {string}
 */
export function exportStateJson() {
  return JSON.stringify(loadState(), null, 2);
}

/**
 * Validate and import a Ground Truth JSON backup string.
 * Never throws on malformed input.
 * @param {string} jsonString
 * @returns {{ ok: boolean, state?: object, error?: string }}
 */
export function importStateJson(jsonString) {
  if (typeof jsonString !== 'string' || !jsonString.trim()) {
    return { ok: false, error: 'Backup data is empty.' };
  }
  let parsed;
  try {
    parsed = JSON.parse(jsonString);
  } catch {
    return { ok: false, error: 'Invalid JSON format.' };
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, error: 'Backup must be a JSON object.' };
  }
  const hasKnownShape =
    parsed.version === 1 ||
    Array.isArray(parsed.breakdowns) ||
    Array.isArray(parsed.completedModuleIds) ||
    Array.isArray(parsed.completedScenarioIds);

  if (!hasKnownShape) {
    return { ok: false, error: 'Unrecognized Ground Truth backup structure.' };
  }

  const saved = saveState(parsed);
  return { ok: true, state: saved };
}
