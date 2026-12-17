// Unit tests for Ground Truth core ES modules:
// registry.js, first-principles.js, store.js, ai-adapter.js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const moduleUrlCache = new Map();

// Root package.json declares "type": "commonjs", while browser files in public/js/
// are native ES modules (<script type="module">). Bundle relative imports as data URLs
// (same pattern as tests/mock_course.mjs) so plain `node app_core.test.mjs` works cleanly.
function toDataUrl(absPath) {
  if (moduleUrlCache.has(absPath)) return moduleUrlCache.get(absPath);
  const dir = path.dirname(absPath);
  let src = fs.readFileSync(absPath, 'utf8');
  src = src.replace(
    /(from\s+['"])(\.[^'"]+)(['"])/g,
    (_, pre, spec, post) => `${pre}${toDataUrl(path.resolve(dir, spec))}${post}`
  );
  const url = 'data:text/javascript;base64,' + Buffer.from(src).toString('base64');
  moduleUrlCache.set(absPath, url);
  return url;
}

const loadEsm = (relPath) => import(toDataUrl(path.resolve(__dirname, relPath)));

const {
  CONCEPTS,
  DEFAULT_CONCEPT_ID,
  getConcept,
  getActiveConcepts,
  getAllConcepts,
} = await loadEsm('../public/js/concepts/registry.js');
const { FIRST_PRINCIPLES_CONCEPT } = await loadEsm('../public/js/concepts/first-principles.js');
const {
  STORAGE_KEY,
  LEGACY_STORAGE_KEY,
  loadState,
  saveState,
  subscribe,
  resetState,
  setActiveConcept,
  markModuleComplete,
  markScenarioComplete,
  getDraft,
  saveDraft,
  clearDraft,
  saveBreakdown,
  updateBreakdown,
  deleteBreakdown,
  addCustomRule,
  deleteCustomRule,
  getUnlockedRules,
  formatBreakdownMarkdown,
  formatRulesMarkdown,
  exportStateJson,
  importStateJson,
} = await loadEsm('../public/js/store.js');
const { createSocraticAdapter } = await loadEsm('../public/js/ai-adapter.js');

let passed = 0;
async function test(name, fn) {
  await fn();
  passed++;
  console.log(`PASS: ${name}`);
}

function wordCount(str) {
  return String(str || '').trim().split(/\s+/).filter(Boolean).length;
}

/* ── 1. Concept Registry ────────────────────────────────────────────────── */

await test('registry exposes First Principles active + 2 coming-soon stubs', () => {
  assert.equal(DEFAULT_CONCEPT_ID, 'first-principles');
  assert.equal(CONCEPTS.length, 3);
  assert.equal(getAllConcepts().length, 3);

  const active = getActiveConcepts();
  assert.equal(active.length, 1);
  assert.equal(active[0].id, 'first-principles');

  const fp = getConcept('first-principles');
  assert.equal(fp, FIRST_PRINCIPLES_CONCEPT);
  assert.equal(getConcept('inversion')?.status, 'coming-soon');
  assert.equal(getConcept('second-order-thinking')?.status, 'coming-soon');
  assert.equal(getConcept('nonexistent'), null);
});

/* ── 2. First Principles Curriculum, Scenarios & Workbench ──────────────── */

await test('first-principles curriculum has 4 tactile modules within prose budget', () => {
  const mods = FIRST_PRINCIPLES_CONCEPT.curriculum;
  assert.equal(mods.length, 4);

  const types = mods.map((m) => m.interaction.type);
  assert.deepEqual(types, [
    'classify-binary',
    'tap-to-peel',
    'depth-ladder',
    'truth-composer',
  ]);

  for (const [idx, mod] of mods.entries()) {
    assert.equal(mod.order, idx + 1);
    assert.ok(mod.id && mod.title && mod.subtitle);
    assert.ok(mod.durationMinutes >= 2 && mod.durationMinutes <= 5);
    assert.ok(mod.bedrockRule.length > 10);
    assert.ok(wordCount(mod.hook.headline) <= 55, `${mod.id} headline > 55 words`);
    assert.ok(wordCount(mod.hook.leftExample) <= 55, `${mod.id} leftExample > 55 words`);
    assert.ok(wordCount(mod.hook.rightExample) <= 55, `${mod.id} rightExample > 55 words`);
    assert.ok(wordCount(mod.shiftInsight) <= 55, `${mod.id} shiftInsight > 55 words`);
    assert.ok(wordCount(mod.bedrockRule) <= 55, `${mod.id} bedrockRule > 55 words`);
  }

  // Specific interaction checks
  assert.equal(mods[0].interaction.items.length, 4);
  const peelables = mods[1].interaction.sentenceSegments.filter((s) => s.kind === 'peelable');
  assert.equal(peelables.length, 3);
  assert.equal(mods[2].interaction.rungs.length, 3);
  assert.equal(mods[2].interaction.finalGroundTruths.length, 3);
  assert.equal(mods[3].interaction.groundTruths.length, 3);
  assert.equal(mods[3].interaction.buildingBlocks.length, 5);
});

await test('first-principles scenarios cover 3 work + 3 personal dilemmas completely', () => {
  const scenarios = FIRST_PRINCIPLES_CONCEPT.scenarios;
  assert.equal(scenarios.length, 6);

  const ids = scenarios.map((s) => s.id);
  assert.deepEqual(ids, [
    'w-meetings',
    'w-competitor',
    'w-career',
    'p-fitness',
    'p-housing',
    'p-weekend',
  ]);

  const work = scenarios.filter((s) => s.domain === 'work');
  const personal = scenarios.filter((s) => s.domain === 'personal');
  assert.equal(work.length, 3);
  assert.equal(personal.length, 3);

  for (const s of scenarios) {
    assert.equal(s.conceptId, 'first-principles');
    assert.ok(s.title && s.hook && s.category && s.situation);
    assert.equal(s.statements.length, 4, `${s.id} must have 4 peelable statements`);
    for (const st of s.statements) {
      assert.ok(st.verdict === 'convention' || st.verdict === 'constraint');
      assert.ok(st.text && st.explanation);
    }
    assert.equal(s.reconstructionChoices.length, 3, `${s.id} must have 3 choices`);
    const archetypes = new Set(s.reconstructionChoices.map((c) => c.archetype));
    assert.deepEqual(archetypes, new Set(['analogy', 'naive', 'first-principles']));
    assert.equal(s.groundTruths.length, 3, `${s.id} must have 3 ground truths`);
  }
});

await test('first-principles workbench config has nudges, starter templates, and groundings', () => {
  const wb = FIRST_PRINCIPLES_CONCEPT.workbench;
  assert.equal(wb.conceptId, 'first-principles');
  assert.ok(wb.ctaLabel);
  assert.ok(wb.nudgePrompts.length >= 5);
  assert.equal(wb.starterTemplates.work.length, 4);
  assert.equal(wb.starterTemplates.personal.length, 4);
  assert.ok(wb.truthGroundings.length >= 4);
});

/* ── 3. Local Store (CRUD, Drafts, Rules, Markdown, Export/Import) ──────── */

await test('store handles initial load, subscribe, module & scenario completion idempotently', () => {
  resetState();
  const events = [];
  const unsub = subscribe((s) => events.push(s));

  const init = loadState();
  assert.equal(init.version, 1);
  assert.equal(init.activeConceptId, 'first-principles');
  assert.deepEqual(init.completedModuleIds, []);
  assert.deepEqual(init.completedScenarioIds, []);

  markModuleComplete('fp-1-analogy');
  markModuleComplete('fp-1-analogy'); // idempotent
  markScenarioComplete('w-meetings');
  markScenarioComplete('p-fitness');
  setActiveConcept('first-principles');

  const after = loadState();
  assert.deepEqual(after.completedModuleIds, ['fp-1-analogy']);
  assert.deepEqual(after.completedScenarioIds, ['w-meetings', 'p-fitness']);
  assert.ok(events.length >= 3);

  const countBeforeUnsub = events.length;
  unsub();
  markModuleComplete('fp-2-assumptions');
  assert.equal(events.length, countBeforeUnsub);
});

await test('store saves, retrieves, and clears workbench drafts', () => {
  resetState();
  assert.equal(getDraft('first-principles'), null);

  const saved = saveDraft('first-principles', {
    domain: 'personal',
    title: 'Weekend recharge',
    situation: 'Saturdays vanish into errands.',
    step: 2,
  });
  assert.equal(saved.title, 'Weekend recharge');
  assert.ok(saved.updatedAt);

  const loaded = getDraft('first-principles');
  assert.equal(loaded.domain, 'personal');
  assert.equal(loaded.step, 2);

  clearDraft('first-principles');
  assert.equal(getDraft('first-principles'), null);
});

await test('store supports full breakdown CRUD and Markdown formatting', () => {
  resetState();
  const created = saveBreakdown({
    domain: 'work',
    title: 'Cut Monday sync overhead',
    situation: '12 people spend an hour reading slides aloud.',
    conventionalPath: 'Shorten the meeting to 45 minutes.',
    assumptions: [
      {
        text: 'Everyone must attend live',
        classification: 'convention',
        inversionNote: 'Async memo reaches everyone in 2 minutes',
      },
      {
        text: 'Blockers need quick back-and-forth',
        classification: 'ground-truth',
        groundingTag: 'Verified Fact',
      },
    ],
    reconstructions: [
      { text: 'Written Monday memo + optional 15-min blocker huddle', isSelected: true },
      { text: 'Bi-weekly status meeting', isSelected: false },
    ],
    nextAction: 'Send a 5-bullet memo before Monday 9am and cancel status slides.',
    successSignal: 'Team saves 8+ collective hours and resolves blockers faster.',
    clarityScore: 5,
  });

  assert.ok(created.id.startsWith('bd-'));
  assert.equal(loadState().breakdowns.length, 1);

  const updated = updateBreakdown(created.id, {
    revisitReflection: 'Tried it for 2 weeks—everyone loved getting 45 minutes back.',
  });
  assert.equal(updated.id, created.id);
  assert.equal(updated.createdAt, created.createdAt);
  assert.match(updated.revisitReflection, /45 minutes back/);
  assert.equal(updateBreakdown('bd-missing', { title: 'x' }), null);

  const md = formatBreakdownMarkdown(updated);
  assert.match(md, /# Cut Monday sync overhead/);
  assert.match(md, /Working Life/);
  assert.match(md, /## Inherited Conventions Questioned/);
  assert.match(md, /## Ground Truths/);
  assert.match(md, /## Reconstructed Direction/);
  assert.match(md, /## 7-Day Test/);
  assert.match(md, /## Revisit Reflection/);

  assert.equal(deleteBreakdown(created.id), true);
  assert.equal(deleteBreakdown(created.id), false);
  assert.equal(loadState().breakdowns.length, 0);
});

await test('store manages unlocked bedrock rules + custom rules and rules Markdown', () => {
  resetState();
  assert.deepEqual(getUnlockedRules(FIRST_PRINCIPLES_CONCEPT), []);

  markModuleComplete('fp-1-analogy');
  markModuleComplete('fp-3-bedrock');
  const custom = addCustomRule('Never schedule a recurring meeting without an expiry date.');
  assert.ok(custom && custom.id.startsWith('rule-'));
  assert.equal(addCustomRule('   '), null);

  const rules = getUnlockedRules(FIRST_PRINCIPLES_CONCEPT);
  assert.equal(rules.length, 3);
  assert.equal(rules[0].source, 'module');
  assert.equal(rules[1].source, 'module');
  assert.equal(rules[2].source, 'custom');

  const md = formatRulesMarkdown(rules);
  assert.match(md, /# Ground Truth — Bedrock Rules/);
  assert.match(md, /Analogy vs\. First Principles/);
  assert.match(md, /expiry date/);

  assert.equal(deleteCustomRule(custom.id), true);
  assert.equal(getUnlockedRules(FIRST_PRINCIPLES_CONCEPT).length, 2);
});

await test('store exports and imports JSON backups safely', () => {
  resetState();
  markModuleComplete('fp-4-reconstruct');
  saveBreakdown({
    domain: 'personal',
    title: 'Zero-commute workouts',
    situation: 'Gym is 20 minutes away.',
    nextAction: 'Do 20-minute dumbbell routine at home 4x this week.',
  });

  const exported = exportStateJson();
  resetState();
  assert.equal(loadState().breakdowns.length, 0);

  const imported = importStateJson(exported);
  assert.equal(imported.ok, true);
  assert.equal(loadState().breakdowns.length, 1);
  assert.deepEqual(loadState().completedModuleIds, ['fp-4-reconstruct']);

  // Invalid inputs fail gracefully without throwing
  assert.equal(importStateJson('').ok, false);
  assert.equal(importStateJson('{bad json').ok, false);
  assert.equal(importStateJson('[]').ok, false);
  assert.equal(importStateJson('{"foo":"bar"}').ok, false);
});

await test('store preserves legacy groundtruth.course.v1 non-destructively on first load', () => {
  const backing = new Map();
  backing.set(LEGACY_STORAGE_KEY, JSON.stringify({ done: { 1: true }, practice: {} }));
  const prevLS = globalThis.localStorage;
  globalThis.localStorage = {
    getItem: (k) => (backing.has(k) ? backing.get(k) : null),
    setItem: (k, v) => { backing.set(k, String(v)); },
    removeItem: (k) => { backing.delete(k); },
  };
  try {
    const state = loadState();
    assert.equal(state.version, 1);
    assert.equal(backing.has(LEGACY_STORAGE_KEY), true);
    assert.equal(backing.has(STORAGE_KEY), false);

    saveState(state);
    assert.equal(backing.has(STORAGE_KEY), true);
    assert.equal(backing.has(LEGACY_STORAGE_KEY), true);
  } finally {
    if (prevLS === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = prevLS;
  }
});

/* ── 4. Optional Socratic AI Adapter ────────────────────────────────────── */

await test('ai-adapter stays silent and unavailable when endpoints return 404 or network errors', async () => {
  const adapter404 = createSocraticAdapter({
    fetchImpl: async () => new Response('Not Found', { status: 404 }),
  });
  assert.equal(adapter404.isAvailable(), false);
  assert.equal(await adapter404.checkAvailability(), false);
  assert.equal(adapter404.isAvailable(), false);

  const res = await adapter404.nudgeAssumptions({
    domain: 'work',
    situation: 'Too many meetings',
  });
  assert.equal(res.ok, false);
  assert.deepEqual(res.suggestions, []);

  const adapterNetErr = createSocraticAdapter({
    fetchImpl: async () => { throw new Error('offline'); },
  });
  assert.equal(await adapterNetErr.checkAvailability(), false);
  const cRes = await adapterNetErr.challengeAssumption({ statement: 'Must attend live' });
  assert.equal(cRes.ok, false);
  assert.equal(cRes.question, null);
});

await test('ai-adapter probes and calls /api/practice cleanly when backend is live', async () => {
  const calls = [];
  const adapter = createSocraticAdapter({
    fetchImpl: async (url, init) => {
      calls.push({ url, method: init.method, body: init.body });
      if (init.method === 'GET' && url.endsWith('/api/practice')) {
        return new Response(JSON.stringify({ ok: true, service: 'ground-truth practice' }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        });
      }
      if (init.method === 'POST' && url.endsWith('/api/practice')) {
        return new Response(
          JSON.stringify({ reply: 'Who decided this meeting must be live?', turn: 1, last: false }),
          { status: 200, headers: { 'content-type': 'application/json' } }
        );
      }
      return new Response(JSON.stringify({ error: 'ai_unavailable' }), { status: 503 });
    },
  });

  assert.equal(await adapter.checkAvailability(), true);
  assert.equal(adapter.isAvailable(), true);

  const nudge = await adapter.nudgeAssumptions({
    domain: 'personal',
    situation: 'Weekends feel exhausting.',
    conventionalPath: 'Wake up earlier on Saturday.',
  });
  assert.equal(nudge.ok, true);
  assert.match(nudge.reply, /Who decided/);
  assert.equal(nudge.suggestions.length, 1);

  const challenge = await adapter.challengeAssumption({
    statement: 'I must reply immediately.',
    situation: 'No focus time.',
  });
  assert.equal(challenge.ok, true);
  assert.match(challenge.question, /Who decided/);

  // Aliases matching Section 5 TypeScript names
  assert.equal(adapter.suggestAssumptions, adapter.nudgeAssumptions);
  assert.equal(adapter.challengeStatement, adapter.challengeAssumption);
  assert.equal(calls.length, 3);
});

console.log(`\nAll ${passed} core unit tests passed.`);
