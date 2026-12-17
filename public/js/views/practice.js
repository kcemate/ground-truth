/**
 * Practice View — Scenario Studio grid & 3-stage interactive scenario runner.
 * Strict CSP safe: zero inline styles, zero dynamic style mutations, zero inline handlers.
 */

import { loadState, markScenarioComplete } from '../store.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

// Remember the user's selected domain filter across grid visits in the session.
let activeFilter = 'all';

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'className') {
      node.className = value;
    } else if (key === 'text') {
      node.textContent = String(value);
    } else if (key === 'on' && typeof value === 'object') {
      for (const [evt, handler] of Object.entries(value)) {
        if (typeof handler === 'function') node.addEventListener(evt, handler);
      }
    } else if (key === 'disabled' || key === 'hidden') {
      node[key] = Boolean(value);
    } else {
      node.setAttribute(key, String(value));
    }
  }
  const list = Array.isArray(children) ? children : [children];
  for (const child of list) {
    if (child === null || child === undefined || child === false) continue;
    if (typeof child === 'string' || typeof child === 'number') {
      node.appendChild(document.createTextNode(String(child)));
    } else {
      node.appendChild(child);
    }
  }
  return node;
}

function createIcon(name) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', '15');
  svg.setAttribute('height', '15');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');

  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.7');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');

  if (name === 'check') {
    path.setAttribute('d', 'M3.5 8.5L6.5 11.5L12.5 4.8');
  } else if (name === 'arrow-left') {
    path.setAttribute('d', 'M10 3.5L5.5 8L10 12.5');
  } else {
    path.setAttribute('d', 'M6 3.5L10.5 8L6 12.5');
  }

  svg.appendChild(path);
  return svg;
}

function scrollTopCalm() {
  if (typeof window === 'undefined' || typeof window.scrollTo !== 'function') return;
  const reduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
}

function domainBadge(domain) {
  const isPersonal = domain === 'personal';
  return el('span', {
    className: isPersonal ? 'badge badge-personal' : 'badge badge-work',
    text: isPersonal ? 'Personal Life' : 'Working Life',
  });
}

/**
 * Deterministic, balanced presentation order for reconstruction options so the
 * first-principles option is not always in the exact same slot.
 */
function orderedChoices(scenario) {
  const list = Array.isArray(scenario?.reconstructionChoices)
    ? [...scenario.reconstructionChoices]
    : [];
  if (list.length !== 3) return list;
  const patterns = [
    [0, 1, 2],
    [2, 0, 1],
    [1, 2, 0],
    [0, 2, 1],
    [2, 1, 0],
    [1, 0, 2],
  ];
  let hash = 0;
  const id = String(scenario.id || '');
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) % patterns.length;
  }
  const order = patterns[Math.abs(hash) % patterns.length];
  return order.map((idx) => list[idx]);
}

function archetypeMeta(archetype) {
  if (archetype === 'first-principles') {
    return {
      cardClass: 'is-first-principles',
      badgeClass: 'badge badge-truth',
      badgeLabel: 'First Principles',
    };
  }
  if (archetype === 'naive') {
    return {
      cardClass: 'is-naive',
      badgeClass: 'badge badge-convention',
      badgeLabel: 'Overcorrection',
    };
  }
  return {
    cardClass: 'is-analogy',
    badgeClass: 'badge badge-convention',
    badgeLabel: 'By Analogy',
  };
}

/* ── Scenario Studio Grid ────────────────────────────────────────────────── */

function renderScenarioGrid(container, ctx) {
  const { concept, query, navigate } = ctx;
  const scenarios = Array.isArray(concept?.scenarios) ? concept.scenarios : [];

  const domainParam =
    query && typeof query.get === 'function' ? query.get('domain') : query?.domain;
  if (domainParam === 'work' || domainParam === 'personal' || domainParam === 'all') {
    activeFilter = domainParam;
  }

  function render() {
    const state = loadState();
    const completedSet = new Set(state.completedScenarioIds || []);
    const workCount = scenarios.filter((s) => s.domain === 'work').length;
    const personalCount = scenarios.filter((s) => s.domain === 'personal').length;
    const completedCount = scenarios.filter((s) => completedSet.has(s.id)).length;

    const visible =
      activeFilter === 'all'
        ? scenarios
        : scenarios.filter((s) => s.domain === activeFilter);

    const filterOptions = [
      { id: 'all', label: `All (${scenarios.length})` },
      { id: 'work', label: `Working Life (${workCount})` },
      { id: 'personal', label: `Personal Life (${personalCount})` },
    ];

    const segmented = el(
      'div',
      {
        className: 'segmented-control',
        role: 'group',
        'aria-label': 'Filter scenarios by life domain',
      },
      filterOptions.map((opt) =>
        el('button', {
          type: 'button',
          className: activeFilter === opt.id ? 'seg-btn is-active' : 'seg-btn',
          'aria-pressed': String(activeFilter === opt.id),
          text: opt.label,
          on: {
            click: () => {
              activeFilter = opt.id;
              render();
            },
          },
        })
      )
    );

    const cards = visible.map((scenario) => {
      const isDone = completedSet.has(scenario.id);
      const topRight = isDone
        ? el('span', { className: 'badge badge-done' }, [
            createIcon('check'),
            el('span', { text: 'Practiced' }),
          ])
        : el('span', { className: 'meta-text', text: scenario.category });

      return el(
        'a',
        {
          className: isDone ? 'scenario-card is-done' : 'scenario-card',
          href: `#/practice/${scenario.id}`,
          on: {
            click: (e) => {
              e.preventDefault();
              navigate(`#/practice/${scenario.id}`);
            },
          },
        },
        [
          el('div', { className: 'scenario-card-top' }, [domainBadge(scenario.domain), topRight]),
          isDone ? el('span', { className: 'eyebrow', text: scenario.category }) : null,
          el('h2', { className: 'card-title', text: scenario.title }),
          el('p', { className: 'scenario-card-hook', text: scenario.hook }),
          el('div', { className: 'scenario-card-footer' }, [
            el('span', { text: `~${scenario.durationMinutes || 4} min` }),
            el('span', { text: isDone ? 'Revisit →' : 'Start scenario →' }),
          ]),
        ]
      );
    });

    const wrapper = el('div', { className: 'container-wide view-enter' }, [
      el('header', { className: 'page-header' }, [
        el('p', { className: 'eyebrow', text: 'Scenario Studio' }),
        el('h1', { className: 'page-title', text: 'Practice' }),
        el('p', {
          className: 'lead-copy',
          text: 'Build the reflex on real working-life and personal-life decisions.',
        }),
      ]),
      el('div', { className: 'filter-bar' }, [
        segmented,
        el('span', {
          className: 'meta-text tabular',
          text: `${completedCount} of ${scenarios.length} completed`,
        }),
      ]),
      el('div', { className: 'scenario-grid' }, cards),
    ]);

    container.replaceChildren(wrapper);
  }

  render();
}

/* ── 3-Stage Interactive Scenario Runner ─────────────────────────────────── */

function renderScenarioRunner(container, ctx, scenario) {
  const { navigate, toast } = ctx;
  const statements = Array.isArray(scenario.statements) ? scenario.statements : [];
  const choices = orderedChoices(scenario);
  const groundTruths = Array.isArray(scenario.groundTruths) ? scenario.groundTruths : [];

  const runnerState = {
    stage: 1,
    classifications: {}, // stmt.id -> 'convention' | 'constraint'
    inspectedChoices: new Set(),
    selectedChoiceId: null,
    completed: false,
  };

  function goToStage(nextStage) {
    runnerState.stage = nextStage;
    render();
    scrollTopCalm();
  }

  function recordScenarioCompletion() {
    if (runnerState.completed) return;
    runnerState.completed = true;
    const before = loadState();
    const alreadyDone = (before.completedScenarioIds || []).includes(scenario.id);
    markScenarioComplete(scenario.id);
    if (!alreadyDone && typeof toast === 'function') {
      toast('Scenario completed');
    }
  }

  function renderHeader() {
    const stages = [
      { num: 1, label: '1 Situation' },
      { num: 2, label: '2 Peel Assumptions' },
      { num: 3, label: '3 Reconstruct' },
    ];

    const stepper = el(
      'nav',
      { className: 'stage-stepper', 'aria-label': 'Scenario stages' },
      stages.map((st) => {
        const cls = ['stage-pill'];
        if (runnerState.stage === st.num) cls.push('is-active');
        else if (runnerState.stage > st.num || (st.num === 3 && runnerState.completed)) {
          cls.push('is-done');
        }
        return el('span', {
          className: cls.join(' '),
          'aria-current': runnerState.stage === st.num ? 'step' : null,
          text: st.label,
        });
      })
    );

    return el('div', { className: 'stack-md' }, [
      el('div', { className: 'beat-topbar' }, [
        el(
          'a',
          {
            className: 'beat-back',
            href: '#/practice',
            on: {
              click: (e) => {
                e.preventDefault();
                navigate('#/practice');
              },
            },
          },
          [createIcon('arrow-left'), el('span', { text: 'Back to Scenarios' })]
        ),
        el('span', {
          className: 'meta-text tabular',
          text: `~${scenario.durationMinutes || 4} min`,
        }),
      ]),
      el('div', { className: 'stack-sm' }, [
        el('div', { className: 'row-wrap' }, [
          domainBadge(scenario.domain),
          el('span', { className: 'eyebrow', text: scenario.category }),
        ]),
        el('h1', { className: 'page-title', text: scenario.title }),
      ]),
      stepper,
    ]);
  }

  function renderStage1() {
    return el('div', { className: 'stack-lg' }, [
      el('section', { className: 'situation-card stack-sm' }, [
        el('span', { className: 'eyebrow', text: 'The Situation' }),
        el('p', { className: 'body-copy', text: scenario.situation }),
      ]),
      el('div', { className: 'beat-footer' }, [
        el('span', {
          className: 'meta-text tabular',
          text: `${statements.length} statements to examine`,
        }),
        el('button', {
          type: 'button',
          className: 'btn btn-primary',
          text: 'Begin peeling assumptions →',
          on: { click: () => goToStage(2) },
        }),
      ]),
    ]);
  }

  function renderStage2() {
    const examinedCount = statements.filter((s) => Boolean(runnerState.classifications[s.id])).length;
    const allExamined = statements.length > 0 && examinedCount === statements.length;

    const cards = statements.map((stmt) => {
      const picked = runnerState.classifications[stmt.id] || null;
      const isRevealed = Boolean(picked);
      const isConventionTruth = stmt.verdict === 'convention';
      const isMatch = picked === stmt.verdict;

      const cardClasses = ['peel-card'];
      if (isRevealed) {
        cardClasses.push(isConventionTruth ? 'is-peeled-convention' : 'is-peeled-constraint');
      }

      const convBtnClasses = ['seg-classify-btn'];
      const constBtnClasses = ['seg-classify-btn'];
      if (isRevealed) {
        if (isConventionTruth) convBtnClasses.push('is-convention');
        else constBtnClasses.push('is-truth');
      }

      const children = [
        el('div', { className: 'peel-card-head' }, [
          el('p', { className: 'peel-card-text', text: stmt.text }),
          el(
            'div',
            { className: 'seg-classify', role: 'group', 'aria-label': 'Classify statement' },
            [
              el('button', {
                type: 'button',
                className: convBtnClasses.join(' '),
                'aria-pressed': String(picked === 'convention'),
                text: 'Inherited Convention',
                on: {
                  click: () => {
                    runnerState.classifications[stmt.id] = 'convention';
                    render();
                  },
                },
              }),
              el('button', {
                type: 'button',
                className: constBtnClasses.join(' '),
                'aria-pressed': String(picked === 'constraint'),
                text: 'Hard Constraint',
                on: {
                  click: () => {
                    runnerState.classifications[stmt.id] = 'constraint';
                    render();
                  },
                },
              }),
            ]
          ),
        ]),
      ];

      if (isRevealed) {
        const verdictLabel = isConventionTruth ? 'Inherited Convention' : 'Hard Constraint';
        const leadTag = isMatch ? 'Spot on' : `Reframe · ${verdictLabel}`;
        children.push(
          el('div', { className: 'peel-card-feedback stack-sm' }, [
            el('div', { className: 'row-wrap' }, [
              el('span', {
                className: isMatch ? 'badge badge-truth' : 'badge badge-convention',
                text: leadTag,
              }),
            ]),
            el('span', { text: stmt.explanation }),
          ])
        );
      }

      return el('article', { className: cardClasses.join(' ') }, children);
    });

    return el('div', { className: 'stack-lg' }, [
      el('div', { className: 'stack-sm' }, [
        el('div', { className: 'row-between' }, [
          el('p', {
            className: 'body-copy',
            text: 'Tag each statement as an inherited convention you can peel away or a hard constraint you must design around.',
          }),
          el('span', {
            className: 'meta-text tabular',
            text: `${examinedCount} of ${statements.length} examined`,
          }),
        ]),
        el('progress', {
          className: 'hairline-progress',
          value: String(examinedCount),
          max: String(Math.max(statements.length, 1)),
          'aria-label': `${examinedCount} of ${statements.length} assumptions examined`,
        }),
      ]),
      el('div', { className: 'peel-cards-list' }, cards),
      el('div', { className: 'beat-footer' }, [
        el('button', {
          type: 'button',
          className: 'btn btn-ghost',
          text: '← Situation',
          on: { click: () => goToStage(1) },
        }),
        el('button', {
          type: 'button',
          className: 'btn btn-primary',
          disabled: !allExamined,
          text: allExamined ? 'Reconstruct the move →' : `Examine all ${statements.length} to continue`,
          on: { click: () => goToStage(3) },
        }),
      ]),
    ]);
  }

  function renderStage3() {
    const hardConstraints = statements.filter((s) => s.verdict === 'constraint');
    const hasSeenFirstPrinciples = choices.some(
      (c) => c.archetype === 'first-principles' && runnerState.inspectedChoices.has(c.id)
    );

    const optionCards = choices.map((choice) => {
      const inspected = runnerState.inspectedChoices.has(choice.id);
      const isSelected = runnerState.selectedChoiceId === choice.id;
      const meta = archetypeMeta(choice.archetype);

      const cls = ['move-option'];
      if (isSelected) cls.push('is-selected');
      if (inspected) cls.push(meta.cardClass);

      const children = [el('span', { className: 'move-option-label', text: choice.label })];
      if (inspected) {
        children.push(
          el('div', { className: 'move-option-feedback stack-sm' }, [
            el('div', { className: 'row-wrap' }, [
              el('span', { className: meta.badgeClass, text: meta.badgeLabel }),
            ]),
            el('span', { text: choice.feedback }),
          ])
        );
      }

      return el(
        'button',
        {
          type: 'button',
          className: cls.join(' '),
          'aria-pressed': String(inspected),
          on: {
            click: () => {
              runnerState.inspectedChoices.add(choice.id);
              runnerState.selectedChoiceId = choice.id;
              recordScenarioCompletion();
              render();
            },
          },
        },
        children
      );
    });

    const stageChildren = [
      el('div', { className: 'stack-sm' }, [
        el('h2', { className: 'section-title', text: 'Reconstruct the move' }),
        el('p', {
          className: 'body-copy',
          text: 'Choose the response that respects the real constraints without carrying inherited baggage. You can inspect all three options to compare.',
        }),
      ]),
      hardConstraints.length > 0
        ? el('div', { className: 'card-subtle stack-sm' }, [
            el('span', { className: 'eyebrow', text: 'Hard Constraints to Honor' }),
            el(
              'ul',
              { className: 'truths-list' },
              hardConstraints.map((c) => el('li', { className: 'truths-list-item', text: c.text }))
            ),
          ])
        : null,
      el('div', { className: 'move-options-list' }, optionCards),
    ];

    if (runnerState.completed && !hasSeenFirstPrinciples) {
      stageChildren.push(
        el('p', {
          className: 'meta-text',
          text: 'Tip: tap the remaining options above to compare how the first-principles move handles both constraints.',
        })
      );
    }

    if (runnerState.completed && groundTruths.length > 0) {
      stageChildren.push(
        el('section', { className: 'truths-summary-card' }, [
          el('span', { className: 'bedrock-rule-label', text: 'Distilled Ground Truths' }),
          el(
            'ul',
            { className: 'truths-list' },
            groundTruths.map((truth) => el('li', { className: 'truths-list-item', text: truth }))
          ),
        ])
      );
    }

    if (runnerState.completed) {
      const applyRoute = `#/apply?domain=${scenario.domain}`;
      stageChildren.push(
        el('div', { className: 'beat-footer' }, [
          el('a', {
            className: 'btn btn-secondary',
            href: '#/practice',
            text: 'Back to Scenarios',
            on: {
              click: (e) => {
                e.preventDefault();
                navigate('#/practice');
              },
            },
          }),
          el('a', {
            className: 'btn btn-primary',
            href: applyRoute,
            text: 'Apply this lens to your own situation →',
            on: {
              click: (e) => {
                e.preventDefault();
                navigate(applyRoute);
              },
            },
          }),
        ])
      );
    } else {
      stageChildren.push(
        el('div', { className: 'beat-footer' }, [
          el('button', {
            type: 'button',
            className: 'btn btn-ghost',
            text: '← Review Assumptions',
            on: { click: () => goToStage(2) },
          }),
          el('span', {
            className: 'meta-text',
            text: 'Pick a move above to reveal how it holds up',
          }),
        ])
      );
    }

    return el('div', { className: 'stack-lg' }, stageChildren);
  }

  function render() {
    let stageNode;
    if (runnerState.stage === 1) stageNode = renderStage1();
    else if (runnerState.stage === 2) stageNode = renderStage2();
    else stageNode = renderStage3();

    const wrapper = el('div', { className: 'container-narrow view-enter' }, [
      el('div', { className: 'beat-shell' }, [renderHeader(), stageNode]),
    ]);
    container.replaceChildren(wrapper);
  }

  render();
}

function renderNotFound(container, navigate) {
  const wrapper = el('div', { className: 'container-narrow view-enter' }, [
    el('div', { className: 'empty-state' }, [
      el('h1', { className: 'section-title', text: 'Scenario not found' }),
      el('p', {
        className: 'meta-text',
        text: 'That practice scenario could not be found.',
      }),
      el('a', {
        className: 'btn btn-primary',
        href: '#/practice',
        text: 'Back to Scenarios',
        on: {
          click: (e) => {
            e.preventDefault();
            navigate('#/practice');
          },
        },
      }),
    ]),
  ]);
  container.replaceChildren(wrapper);
}

/**
 * Render the Practice view (scenario studio grid or 3-stage interactive runner).
 * @param {HTMLElement} container
 * @param {{ concept: object, state: object, param: string|null, query: object, navigate: Function, toast: Function, aiAdapter?: object }} ctx
 */
export function renderPracticeView(container, ctx) {
  const { concept, param, navigate } = ctx;
  if (!param) {
    renderScenarioGrid(container, ctx);
    return;
  }
  const scenarios = Array.isArray(concept?.scenarios) ? concept.scenarios : [];
  const scenario = scenarios.find((s) => s.id === param);
  if (!scenario) {
    renderNotFound(container, navigate);
    return;
  }
  renderScenarioRunner(container, ctx, scenario);
}
