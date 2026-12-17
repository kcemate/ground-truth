/**
 * Learn View — Quiet editorial overview & 4-beat tactile lesson stage.
 * Strict CSP safe: zero inline styles, zero dynamic style mutations, zero inline handlers.
 */

import { getDraft, getUnlockedRules, loadState, markModuleComplete } from '../store.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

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
    } else if (key === 'dataset' && typeof value === 'object') {
      for (const [dk, dv] of Object.entries(value)) {
        if (dv !== undefined && dv !== null) node.dataset[dk] = String(dv);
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
  svg.setAttribute('width', '16');
  svg.setAttribute('height', '16');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');

  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.6');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');

  if (name === 'check') {
    path.setAttribute('d', 'M3.5 8.5L6.5 11.5L12.5 4.8');
  } else if (name === 'arrow-left') {
    path.setAttribute('d', 'M10 3.5L5.5 8L10 12.5');
  } else {
    // arrow-right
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

function hasMeaningfulDraft(draft) {
  if (!draft || typeof draft !== 'object') return false;
  if (typeof draft.title === 'string' && draft.title.trim()) return true;
  if (typeof draft.situation === 'string' && draft.situation.trim()) return true;
  if (typeof draft.conventionalPath === 'string' && draft.conventionalPath.trim()) return true;
  if (Array.isArray(draft.assumptions) && draft.assumptions.length > 0) return true;
  return false;
}

function domainBadge(domain) {
  const isPersonal = domain === 'personal';
  return el('span', {
    className: isPersonal ? 'badge badge-personal' : 'badge badge-work',
    text: isPersonal ? 'Personal Life' : 'Working Life',
  });
}

function renderOverview(container, ctx) {
  const { concept, navigate } = ctx;
  const state = loadState();
  const curriculum = Array.isArray(concept?.curriculum)
    ? [...concept.curriculum].sort((a, b) => (a.order || 0) - (b.order || 0))
    : [];
  const completedSet = new Set(state.completedModuleIds || []);
  const completedCount = curriculum.filter((m) => completedSet.has(m.id)).length;
  const totalCount = curriculum.length;
  const nextModule = curriculum.find((m) => !completedSet.has(m.id)) || null;
  const allDone = totalCount > 0 && completedCount === totalCount;
  const draft = getDraft(concept?.id);
  const unlockedModuleRules = getUnlockedRules(concept).filter((r) => !r.isCustom);

  const wrapper = el('div', { className: 'container-narrow view-enter' });

  // 1. Editorial Studio Hero
  let primaryCtaLabel = 'Start Lesson 1';
  let primaryCtaRoute = curriculum[0] ? `#/learn/${curriculum[0].id}` : '#/practice';
  if (allDone) {
    primaryCtaLabel = 'Practice on Real Scenarios';
    primaryCtaRoute = '#/practice';
  } else if (completedCount > 0 && nextModule) {
    primaryCtaLabel = `Continue Lesson ${nextModule.order}`;
    primaryCtaRoute = `#/learn/${nextModule.id}`;
  }

  const hero = el('section', { className: 'studio-hero' }, [
    el('p', { className: 'eyebrow', text: concept?.title || 'First Principles' }),
    el('h1', {
      className: 'display-title',
      text: concept?.subtitle || 'Think from bedrock, not habit.',
    }),
    el('p', {
      className: 'lead-copy',
      text:
        concept?.summary ||
        'Strip work and personal problems down to what is undeniably true, then rebuild simpler answers from the ground up.',
    }),
    el('div', { className: 'hero-actions' }, [
      el('a', {
        className: 'btn btn-primary',
        href: primaryCtaRoute,
        text: primaryCtaLabel,
        on: {
          click: (e) => {
            e.preventDefault();
            navigate(primaryCtaRoute);
          },
        },
      }),
      el('a', {
        className: 'btn btn-ghost',
        href: '#/apply',
        text: 'Apply directly to a problem →',
        on: {
          click: (e) => {
            e.preventDefault();
            navigate('#/apply');
          },
        },
      }),
    ]),
  ]);
  wrapper.appendChild(hero);

  // 2. Discreet Resume Strip (workbench draft or partial curriculum progress)
  if (hasMeaningfulDraft(draft)) {
    const draftTitle =
      (typeof draft.title === 'string' && draft.title.trim()) || 'Untitled problem breakdown';
    const strip = el('aside', { className: 'resume-strip', 'aria-label': 'Resume saved draft' }, [
      el('div', { className: 'resume-strip-copy' }, [
        el('span', { className: 'eyebrow', text: 'Saved Workbench Draft' }),
        el('span', { className: 'card-title', text: draftTitle }),
      ]),
      el('a', {
        className: 'btn btn-secondary btn-sm',
        href: '#/apply',
        text: 'Resume Workbench →',
        on: {
          click: (e) => {
            e.preventDefault();
            navigate('#/apply');
          },
        },
      }),
    ]);
    wrapper.appendChild(strip);
  } else if (completedCount > 0 && nextModule) {
    const strip = el('aside', { className: 'resume-strip', 'aria-label': 'Resume curriculum' }, [
      el('div', { className: 'resume-strip-copy' }, [
        el('span', { className: 'eyebrow', text: 'Up Next' }),
        el('span', {
          className: 'card-title',
          text: `Lesson ${nextModule.order}: ${nextModule.title}`,
        }),
      ]),
      el('a', {
        className: 'btn btn-secondary btn-sm',
        href: `#/learn/${nextModule.id}`,
        text: 'Continue →',
        on: {
          click: (e) => {
            e.preventDefault();
            navigate(`#/learn/${nextModule.id}`);
          },
        },
      }),
    ]);
    wrapper.appendChild(strip);
  }

  // 3. Curriculum Progress Hairline
  const progressSection = el('section', { 'aria-labelledby': 'curriculum-heading' }, [
    el('div', { className: 'curriculum-progress' }, [
      el('div', { className: 'curriculum-progress-head' }, [
        el('h2', { id: 'curriculum-heading', className: 'section-title', text: 'Core Curriculum' }),
        el('span', {
          className: 'meta-text tabular',
          text: `${completedCount} of ${totalCount} modules completed`,
        }),
      ]),
      el('progress', {
        className: 'hairline-progress',
        value: String(completedCount),
        max: String(Math.max(totalCount, 1)),
        'aria-label': `${completedCount} of ${totalCount} modules completed`,
      }),
    ]),
  ]);

  // 4. Vertical Module List
  const list = el('ol', { className: 'module-list' });
  for (const mod of curriculum) {
    const isDone = completedSet.has(mod.id);
    const isNext = !isDone && nextModule && nextModule.id === mod.id;
    const cardClasses = ['module-card'];
    if (isDone) cardClasses.push('is-done');
    else if (isNext) cardClasses.push('is-next');

    const indexEl = el(
      'span',
      { className: 'module-index', 'aria-hidden': 'true' },
      isDone ? createIcon('check') : String(mod.order)
    );

    const metaItems = [];
    if (isDone) {
      metaItems.push(el('span', { className: 'badge badge-done', text: 'Done' }));
    } else if (isNext && completedCount > 0) {
      metaItems.push(el('span', { className: 'badge badge-accent', text: 'Next' }));
    }
    metaItems.push(el('span', { text: `${mod.durationMinutes || 3} min` }));
    metaItems.push(el('span', { className: 'module-arrow' }, createIcon('arrow-right')));

    const link = el(
      'a',
      {
        className: cardClasses.join(' '),
        href: `#/learn/${mod.id}`,
        on: {
          click: (e) => {
            e.preventDefault();
            navigate(`#/learn/${mod.id}`);
          },
        },
      },
      [
        indexEl,
        el('span', { className: 'module-content' }, [
          el('span', { className: 'card-title', text: mod.title }),
          el('span', { className: 'meta-text', text: mod.subtitle }),
        ]),
        el('span', { className: 'module-meta' }, metaItems),
      ]
    );

    list.appendChild(el('li', {}, link));
  }
  progressSection.appendChild(list);
  wrapper.appendChild(progressSection);

  // 5. Unlocked Bedrock Rules Preview & Bridge CTA once modules are done
  if (unlockedModuleRules.length > 0) {
    const rulesSection = el('section', { className: 'section-block stack-md' }, [
      el('div', { className: 'row-between' }, [
        el('div', { className: 'stack-sm' }, [
          el('span', { className: 'eyebrow', text: 'Unlocked Bedrock Rules' }),
          el('h2', {
            className: 'section-title',
            text: `${unlockedModuleRules.length} of ${totalCount} saved to Library`,
          }),
        ]),
        el('a', {
          className: 'btn btn-ghost btn-sm',
          href: '#/library',
          text: 'View in Library →',
          on: {
            click: (e) => {
              e.preventDefault();
              navigate('#/library');
            },
          },
        }),
      ]),
      el(
        'div',
        { className: 'rules-grid' },
        unlockedModuleRules.map((rule) =>
          el('article', { className: 'rule-tile' }, [
            el('span', {
              className: 'rule-tile-source',
              text: `Lesson ${rule.order || ''} · ${rule.title}`,
            }),
            el('p', { className: 'rule-tile-text', text: rule.text }),
          ])
        )
      ),
    ]);
    wrapper.appendChild(rulesSection);
  }

  if (allDone) {
    const nextStepCard = el('section', { className: 'section-block' }, [
      el('div', { className: 'card stack-md' }, [
        el('div', { className: 'stack-sm' }, [
          el('span', { className: 'eyebrow', text: 'Curriculum Complete' }),
          el('h2', { className: 'section-title', text: 'Ready to sharpen the reflex.' }),
          el('p', {
            className: 'body-copy',
            text: 'Put these four mental shifts to work on six realistic working-life and personal-life decisions.',
          }),
        ]),
        el('div', { className: 'row-wrap' }, [
          el('a', {
            className: 'btn btn-primary',
            href: '#/practice',
            text: 'Practice on Real Scenarios →',
            on: {
              click: (e) => {
                e.preventDefault();
                navigate('#/practice');
              },
            },
          }),
          el('a', {
            className: 'btn btn-secondary',
            href: '#/apply',
            text: 'Open Apply Workbench',
            on: {
              click: (e) => {
                e.preventDefault();
                navigate('#/apply');
              },
            },
          }),
        ]),
      ]),
    ]);
    wrapper.appendChild(nextStepCard);
  }

  container.replaceChildren(wrapper);
}

/* ── Interactive 4-Beat Lesson Mode ──────────────────────────────────────── */

function renderLesson(container, ctx, mod) {
  const { concept, navigate, toast } = ctx;
  const curriculum = Array.isArray(concept?.curriculum)
    ? [...concept.curriculum].sort((a, b) => (a.order || 0) - (b.order || 0))
    : [];
  const modIndex = curriculum.findIndex((m) => m.id === mod.id);
  const nextMod = modIndex >= 0 && modIndex + 1 < curriculum.length ? curriculum[modIndex + 1] : null;

  // Lesson local state (preserved as user steps between beats)
  const lessonState = {
    beat: 1,
    // classify-binary
    binaryPicks: {},
    // tap-to-peel
    activeTokenId: null,
    peelPicks: {},
    // depth-ladder
    unlockedLevel: 1,
    ladderSolvedLevels: new Set(),
    ladderLastChoiceByLevel: {},
    // truth-composer
    selectedBlocks: new Set(),
    lastToggledBlockId: null,
    comparisonRevealed: false,
    // completion guard
    completionHandled: false,
  };

  function goToBeat(nextBeat) {
    lessonState.beat = nextBeat;
    if (nextBeat === 4 && !lessonState.completionHandled) {
      lessonState.completionHandled = true;
      const before = loadState();
      const wasDone = (before.completedModuleIds || []).includes(mod.id);
      markModuleComplete(mod.id);
      if (!wasDone && typeof toast === 'function') {
        toast('Bedrock rule saved to Library');
      }
    }
    renderStage();
    scrollTopCalm();
  }

  function renderTopBar() {
    const dots = el(
      'div',
      {
        className: 'beat-dots',
        role: 'img',
        'aria-label': `Beat ${lessonState.beat} of 4`,
      },
      [1, 2, 3, 4].map((num) => {
        const cls = ['beat-dot'];
        if (num < lessonState.beat) cls.push('is-done');
        else if (num === lessonState.beat) cls.push('is-active');
        return el('span', { className: cls.join(' ') });
      })
    );

    return el('div', { className: 'beat-topbar' }, [
      el(
        'a',
        {
          className: 'beat-back',
          href: '#/learn',
          on: {
            click: (e) => {
              e.preventDefault();
              navigate('#/learn');
            },
          },
        },
        [createIcon('arrow-left'), el('span', { text: 'Back to Learn' })]
      ),
      el('span', {
        className: 'meta-text',
        text: `Lesson ${mod.order} · ${mod.title}`,
      }),
      dots,
    ]);
  }

  function renderBeat1() {
    const hook = mod.hook || {};
    return el('section', { className: 'beat-card' }, [
      el('span', { className: 'eyebrow', text: 'Beat 1 · The Contrast' }),
      el('h1', { className: 'page-title', text: hook.headline || mod.title }),
      el('div', { className: 'contrast-grid' }, [
        el('div', { className: 'contrast-card is-analogy' }, [
          el('span', { className: 'contrast-label', text: hook.leftLabel || 'By Analogy' }),
          el('p', { className: 'body-copy', text: hook.leftExample || '' }),
        ]),
        el('div', { className: 'contrast-card is-fp' }, [
          el('span', { className: 'contrast-label', text: hook.rightLabel || 'First Principles' }),
          el('p', { className: 'body-copy', text: hook.rightExample || '' }),
        ]),
      ]),
      el('div', { className: 'beat-footer' }, [
        el('span', { className: 'meta-text tabular', text: `${mod.durationMinutes || 3} min lesson` }),
        el('button', {
          type: 'button',
          className: 'btn btn-primary',
          text: 'Try it yourself →',
          on: { click: () => goToBeat(2) },
        }),
      ]),
    ]);
  }

  function renderClassifyBinary(interaction) {
    const items = Array.isArray(interaction.items) ? interaction.items : [];
    const labels = interaction.labels || { a: 'By Analogy', b: 'First Principles' };
    const answeredCount = items.filter((it) => Boolean(lessonState.binaryPicks[it.id])).length;
    const allDone = items.length > 0 && answeredCount === items.length;

    const cards = items.map((item) => {
      const picked = lessonState.binaryPicks[item.id] || null;
      const isCorrect = picked !== null && picked === item.answer;

      const btnClass = (choiceKey) => {
        const cls = ['classify-choice'];
        if (!picked) return cls.join(' ');
        if (choiceKey === item.answer) {
          cls.push('is-correct');
        } else if (choiceKey === picked) {
          cls.push('is-reframe');
        }
        return cls.join(' ');
      };

      const topChildren = [domainBadge(item.domain)];
      if (picked) {
        topChildren.push(
          el('span', {
            className: isCorrect ? 'badge badge-truth' : 'badge badge-convention',
            text: isCorrect ? 'Spot on' : `Actually ${labels[item.answer]}`,
          })
        );
      }

      const cardChildren = [
        el('div', { className: 'row-between' }, topChildren),
        el('p', { className: 'classify-statement', text: item.statement }),
        el('div', { className: 'classify-actions' }, [
          el('button', {
            type: 'button',
            className: btnClass('a'),
            'aria-pressed': String(picked === 'a'),
            text: labels.a,
            on: {
              click: () => {
                lessonState.binaryPicks[item.id] = 'a';
                renderStage();
              },
            },
          }),
          el('button', {
            type: 'button',
            className: btnClass('b'),
            'aria-pressed': String(picked === 'b'),
            text: labels.b,
            on: {
              click: () => {
                lessonState.binaryPicks[item.id] = 'b';
                renderStage();
              },
            },
          }),
        ]),
      ];

      if (picked) {
        cardChildren.push(
          el('div', {
            className: isCorrect ? 'feedback-panel is-truth' : 'feedback-panel is-convention',
            text: item.explanation,
          })
        );
      }

      return el('article', { className: 'classify-card' }, cardChildren);
    });

    return el('section', { className: 'beat-card' }, [
      el('div', { className: 'row-between' }, [
        el('span', { className: 'eyebrow', text: 'Beat 2 · Tactile Exercise' }),
        el('span', {
          className: 'meta-text tabular',
          text: `${answeredCount} of ${items.length} sorted`,
        }),
      ]),
      el('h1', { className: 'page-title', text: interaction.prompt || 'Sort each decision' }),
      el('div', { className: 'classify-list' }, cards),
      el('div', { className: 'beat-footer' }, [
        el('button', {
          type: 'button',
          className: 'btn btn-ghost',
          text: '← Back',
          on: { click: () => goToBeat(1) },
        }),
        el('button', {
          type: 'button',
          className: 'btn btn-primary',
          disabled: !allDone,
          text: allDone ? 'Continue →' : `Sort all ${items.length} to continue`,
          on: { click: () => goToBeat(3) },
        }),
      ]),
    ]);
  }

  function renderTapToPeel(interaction) {
    const segments = Array.isArray(interaction.sentenceSegments)
      ? interaction.sentenceSegments
      : [];
    const peelables = segments.filter((s) => s.kind === 'peelable');
    const examinedCount = peelables.filter((s) => Boolean(lessonState.peelPicks[s.id])).length;
    const allDone = peelables.length > 0 && examinedCount === peelables.length;

    const sentenceNodes = segments.map((seg) => {
      if (seg.kind !== 'peelable') return seg.text;
      const picked = lessonState.peelPicks[seg.id] || null;
      const cls = ['peel-token'];
      if (picked) {
        cls.push(seg.verdict === 'convention' ? 'is-convention' : 'is-constraint');
      }
      if (lessonState.activeTokenId === seg.id) {
        cls.push('is-active');
      }
      return el('button', {
        type: 'button',
        className: cls.join(' '),
        'aria-expanded': String(lessonState.activeTokenId === seg.id),
        text: seg.phrase,
        on: {
          click: () => {
            lessonState.activeTokenId = seg.id;
            renderStage();
          },
        },
      });
    });

    const activeSeg = peelables.find((s) => s.id === lessonState.activeTokenId) || null;
    const nextUnexamined = peelables.find(
      (s) => s.id !== lessonState.activeTokenId && !lessonState.peelPicks[s.id]
    );

    let drawerNode;
    if (!activeSeg) {
      drawerNode = el('div', { className: 'card-subtle' }, [
        el('p', {
          className: 'meta-text',
          text: 'Tap any highlighted phrase above to inspect its underlying assumption.',
        }),
      ]);
    } else {
      const picked = lessonState.peelPicks[activeSeg.id] || null;
      const isConventionTruth = activeSeg.verdict === 'convention';
      const isMatch = picked === activeSeg.verdict;

      const convBtnClass = ['seg-classify-btn'];
      const constBtnClass = ['seg-classify-btn'];
      if (picked) {
        if (isConventionTruth) convBtnClass.push('is-convention');
        else constBtnClass.push('is-truth');
      }

      const drawerChildren = [
        el('div', { className: 'row-between' }, [
          el('span', { className: 'eyebrow', text: 'Inspecting Phrase' }),
          picked
            ? el('span', {
                className: isConventionTruth ? 'badge badge-convention' : 'badge badge-truth',
                text: isConventionTruth ? 'Inherited Convention' : 'Hard Constraint',
              })
            : null,
        ]),
        el('p', { className: 'card-title', text: `“${activeSeg.phrase}”` }),
        el('p', {
          className: 'meta-text',
          text: `Hidden assumption: ${activeSeg.underlyingAssumption}`,
        }),
        el('div', { className: 'peel-verdict-row' }, [
          el('div', { className: 'seg-classify', role: 'group', 'aria-label': 'Tag this phrase' }, [
            el('button', {
              type: 'button',
              className: convBtnClass.join(' '),
              'aria-pressed': String(picked === 'convention'),
              text: 'Inherited Convention',
              on: {
                click: () => {
                  lessonState.peelPicks[activeSeg.id] = 'convention';
                  renderStage();
                },
              },
            }),
            el('button', {
              type: 'button',
              className: constBtnClass.join(' '),
              'aria-pressed': String(picked === 'constraint'),
              text: 'Hard Constraint',
              on: {
                click: () => {
                  lessonState.peelPicks[activeSeg.id] = 'constraint';
                  renderStage();
                },
              },
            }),
          ]),
        ]),
      ];

      if (picked) {
        const prefix = isMatch
          ? 'Spot on — '
          : `Closer look: this is actually ${isConventionTruth ? 'an Inherited Convention' : 'a Hard Constraint'}. `;
        drawerChildren.push(
          el('div', {
            className: isConventionTruth
              ? 'feedback-panel is-convention'
              : 'feedback-panel is-truth',
            text: `${prefix}${activeSeg.explanation}`,
          })
        );
        if (nextUnexamined) {
          drawerChildren.push(
            el('div', { className: 'row-wrap' }, [
              el('button', {
                type: 'button',
                className: 'btn btn-secondary btn-sm',
                text: 'Inspect next phrase →',
                on: {
                  click: () => {
                    lessonState.activeTokenId = nextUnexamined.id;
                    renderStage();
                  },
                },
              }),
            ])
          );
        }
      }

      drawerNode = el('div', { className: 'peel-drawer' }, drawerChildren);
    }

    return el('section', { className: 'beat-card' }, [
      el('div', { className: 'row-between' }, [
        el('span', { className: 'eyebrow', text: 'Beat 2 · Peel the Assumptions' }),
        el('span', {
          className: 'meta-text tabular',
          text: `${examinedCount} of ${peelables.length} peeled`,
        }),
      ]),
      el('h1', { className: 'page-title', text: interaction.prompt || 'Tap each phrase to classify it.' }),
      el('div', { className: 'peel-box' }, [
        el('p', { className: 'peel-sentence' }, sentenceNodes),
      ]),
      drawerNode,
      el('div', { className: 'beat-footer' }, [
        el('button', {
          type: 'button',
          className: 'btn btn-ghost',
          text: '← Back',
          on: { click: () => goToBeat(1) },
        }),
        el('button', {
          type: 'button',
          className: 'btn btn-primary',
          disabled: !allDone,
          text: allDone ? 'Continue →' : `Inspect all ${peelables.length} phrases`,
          on: { click: () => goToBeat(3) },
        }),
      ]),
    ]);
  }

  function renderDepthLadder(interaction) {
    const rungs = Array.isArray(interaction.rungs) ? interaction.rungs : [];
    const finalGroundTruths = Array.isArray(interaction.finalGroundTruths)
      ? interaction.finalGroundTruths
      : [];
    const allSolved = rungs.length > 0 && lessonState.ladderSolvedLevels.size === rungs.length;

    const stackChildren = [
      el('div', { className: 'ladder-problem stack-sm' }, [
        el('span', { className: 'eyebrow', text: 'Surface Problem' }),
        el('span', { text: interaction.surfaceProblem || '' }),
      ]),
    ];

    for (const rung of rungs) {
      if (rung.level > lessonState.unlockedLevel) continue;
      const isSolved = lessonState.ladderSolvedLevels.has(rung.level);
      const lastChoiceId = lessonState.ladderLastChoiceByLevel[rung.level] || null;
      const lastChoice = (rung.choices || []).find((c) => c.id === lastChoiceId) || null;

      const choiceButtons = (rung.choices || []).map((choice) => {
        const cls = ['ladder-choice'];
        if (isSolved && choice.isBedrock) {
          cls.push('is-bedrock');
        } else if (lastChoiceId === choice.id && !choice.isBedrock) {
          cls.push('is-lateral');
        }
        return el('button', {
          type: 'button',
          className: cls.join(' '),
          'aria-pressed': String(lastChoiceId === choice.id || (isSolved && choice.isBedrock)),
          text: choice.question,
          on: {
            click: () => {
              lessonState.ladderLastChoiceByLevel[rung.level] = choice.id;
              if (choice.isBedrock) {
                lessonState.ladderSolvedLevels.add(rung.level);
                if (rung.level + 1 > lessonState.unlockedLevel) {
                  lessonState.unlockedLevel = rung.level + 1;
                }
              }
              renderStage();
            },
          },
        });
      });

      const rungChildren = [
        el('div', { className: 'row-between' }, [
          el('span', { className: 'eyebrow', text: `Layer ${rung.level} of ${rungs.length}` }),
          isSolved ? el('span', { className: 'badge badge-truth', text: 'Bedrock question' }) : null,
        ]),
        el('p', { className: 'meta-text', text: rung.context || '' }),
        el('div', { className: 'ladder-choices' }, choiceButtons),
      ];

      if (lastChoice && !lastChoice.isBedrock && !isSolved) {
        rungChildren.push(
          el('div', {
            className: 'feedback-panel is-convention',
            text: `${lastChoice.feedback} Try the other question to dig deeper.`,
          })
        );
      } else if (isSolved) {
        const bedrockChoice = (rung.choices || []).find((c) => c.isBedrock);
        if (bedrockChoice?.feedback) {
          rungChildren.push(
            el('div', { className: 'feedback-panel is-truth', text: bedrockChoice.feedback })
          );
        }
        if (rung.revealedTruth) {
          rungChildren.push(
            el('div', { className: 'ladder-truth-reveal' }, [
              el('strong', { text: 'Revealed truth: ' }),
              rung.revealedTruth,
            ])
          );
        }
      }

      stackChildren.push(
        el('article', { className: isSolved ? 'ladder-rung is-done' : 'ladder-rung' }, rungChildren)
      );
    }

    if (allSolved && finalGroundTruths.length > 0) {
      stackChildren.push(
        el('div', { className: 'truths-summary-card' }, [
          el('span', { className: 'bedrock-rule-label', text: 'Bedrock Ground Truths Reached' }),
          el(
            'ul',
            { className: 'truths-list' },
            finalGroundTruths.map((truth) =>
              el('li', { className: 'truths-list-item', text: truth })
            )
          ),
        ])
      );
    }

    return el('section', { className: 'beat-card' }, [
      el('div', { className: 'row-between' }, [
        el('span', { className: 'eyebrow', text: 'Beat 2 · Depth Ladder' }),
        el('span', {
          className: 'meta-text tabular',
          text: `${lessonState.ladderSolvedLevels.size} of ${rungs.length} layers cleared`,
        }),
      ]),
      el('h1', { className: 'page-title', text: 'Choose the question that digs to bedrock.' }),
      el('div', { className: 'ladder-stack' }, stackChildren),
      el('div', { className: 'beat-footer' }, [
        el('button', {
          type: 'button',
          className: 'btn btn-ghost',
          text: '← Back',
          on: { click: () => goToBeat(1) },
        }),
        el('button', {
          type: 'button',
          className: 'btn btn-primary',
          disabled: !allSolved,
          text: allSolved ? 'Continue →' : 'Reach bedrock to continue',
          on: { click: () => goToBeat(3) },
        }),
      ]),
    ]);
  }

  function renderTruthComposer(interaction) {
    const truths = Array.isArray(interaction.groundTruths) ? interaction.groundTruths : [];
    const blocks = Array.isArray(interaction.buildingBlocks) ? interaction.buildingBlocks : [];
    const essentialBlocks = blocks.filter((b) => b.isEssential);
    const selectedEssentialCount = essentialBlocks.filter((b) =>
      lessonState.selectedBlocks.has(b.id)
    ).length;
    const selectedBloatCount = blocks.filter(
      (b) => !b.isEssential && lessonState.selectedBlocks.has(b.id)
    ).length;
    const allEssentialSelected =
      essentialBlocks.length > 0 && selectedEssentialCount === essentialBlocks.length;

    const lastBlock = blocks.find((b) => b.id === lessonState.lastToggledBlockId) || null;
    const conventional = interaction.conventionalDefault || {
      title: 'Conventional Default',
      description: '',
    };

    const blockButtons = blocks.map((block) => {
      const isSelected = lessonState.selectedBlocks.has(block.id);
      const cls = ['composer-block'];
      if (isSelected) {
        cls.push(block.isEssential ? 'is-essential' : 'is-bloat');
      }

      const content = [el('span', { className: 'card-title', text: block.label })];
      if (isSelected) {
        content.push(
          el('span', {
            className: block.isEssential ? 'badge badge-truth' : 'badge badge-convention',
            text: block.isEssential ? 'Essential block' : 'Inherited habit',
          })
        );
      } else {
        content.push(el('span', { className: 'meta-text', text: 'Tap to include' }));
      }

      return el(
        'button',
        {
          type: 'button',
          className: cls.join(' '),
          'aria-pressed': String(isSelected),
          on: {
            click: () => {
              if (lessonState.selectedBlocks.has(block.id)) {
                lessonState.selectedBlocks.delete(block.id);
              } else {
                lessonState.selectedBlocks.add(block.id);
              }
              lessonState.lastToggledBlockId = block.id;
              renderStage();
            },
          },
        },
        content
      );
    });

    const bodyChildren = [
      el('div', { className: 'row-between' }, [
        el('span', { className: 'eyebrow', text: 'Beat 2 · Reconstruct from Bedrock' }),
        el('span', {
          className: 'meta-text tabular',
          text: `${selectedEssentialCount} of ${essentialBlocks.length} essential selected`,
        }),
      ]),
      el('h1', {
        className: 'page-title',
        text: interaction.problemContext || 'Assemble only what the ground truths require.',
      }),
      el('div', { className: 'composer-truths-tray' }, [
        el('span', { className: 'bedrock-rule-label', text: 'Pinned Ground Truths' }),
        el(
          'ul',
          { className: 'truths-list' },
          truths.map((t) => el('li', { className: 'truths-list-item', text: t }))
        ),
      ]),
      el('p', {
        className: 'meta-text',
        text: 'Select the smallest set of building blocks that satisfies all three truths without inherited bloat.',
      }),
      el('div', { className: 'composer-blocks-grid' }, blockButtons),
    ];

    if (lastBlock) {
      const stillSelected = lessonState.selectedBlocks.has(lastBlock.id);
      const prefix = stillSelected
        ? `${lastBlock.label}: `
        : `Removed “${lastBlock.label}” — `;
      bodyChildren.push(
        el('div', {
          className: lastBlock.isEssential
            ? 'feedback-panel is-truth'
            : 'feedback-panel is-convention',
          text: `${prefix}${lastBlock.feedback}`,
        })
      );
    }

    if (allEssentialSelected && !lessonState.comparisonRevealed) {
      const hintText =
        selectedBloatCount > 0
          ? 'You have all essential blocks selected. You can drop the inherited habits above, or compare systems now.'
          : 'Clean selection — every essential block is in place with zero inherited baggage.';
      bodyChildren.push(
        el('div', { className: 'row-between card-subtle' }, [
          el('span', { className: 'meta-text', text: hintText }),
          el('button', {
            type: 'button',
            className: 'btn btn-secondary btn-sm',
            text: 'Compare Systems',
            on: {
              click: () => {
                lessonState.comparisonRevealed = true;
                renderStage();
              },
            },
          }),
        ])
      );
    }

    if (lessonState.comparisonRevealed) {
      bodyChildren.push(
        el('div', { className: 'comparison-grid' }, [
          el('div', { className: 'comparison-panel is-conventional' }, [
            el('span', { className: 'eyebrow', text: conventional.title || 'Conventional Default' }),
            el('p', { className: 'body-copy', text: conventional.description || '' }),
          ]),
          el('div', { className: 'comparison-panel is-reconstructed' }, [
            el('span', { className: 'bedrock-rule-label', text: 'Reconstructed System' }),
            el('p', { className: 'body-copy', text: interaction.reconstructedSummary || '' }),
          ]),
        ])
      );
    }

    const canAdvance = lessonState.comparisonRevealed;
    const footerPrimaryLabel = canAdvance
      ? 'Continue →'
      : allEssentialSelected
        ? 'Compare Systems →'
        : `Select all ${essentialBlocks.length} essential blocks`;

    bodyChildren.push(
      el('div', { className: 'beat-footer' }, [
        el('button', {
          type: 'button',
          className: 'btn btn-ghost',
          text: '← Back',
          on: { click: () => goToBeat(1) },
        }),
        el('button', {
          type: 'button',
          className: 'btn btn-primary',
          disabled: !allEssentialSelected,
          text: footerPrimaryLabel,
          on: {
            click: () => {
              if (!lessonState.comparisonRevealed) {
                lessonState.comparisonRevealed = true;
                renderStage();
              } else {
                goToBeat(3);
              }
            },
          },
        }),
      ])
    );

    return el('section', { className: 'beat-card' }, bodyChildren);
  }

  function renderBeat2() {
    const interaction = mod.interaction || {};
    switch (interaction.type) {
      case 'classify-binary':
        return renderClassifyBinary(interaction);
      case 'tap-to-peel':
        return renderTapToPeel(interaction);
      case 'depth-ladder':
        return renderDepthLadder(interaction);
      case 'truth-composer':
        return renderTruthComposer(interaction);
      default:
        return el('section', { className: 'beat-card' }, [
          el('p', { className: 'body-copy', text: 'Exercise ready.' }),
          el('div', { className: 'beat-footer' }, [
            el('button', {
              type: 'button',
              className: 'btn btn-ghost',
              text: '← Back',
              on: { click: () => goToBeat(1) },
            }),
            el('button', {
              type: 'button',
              className: 'btn btn-primary',
              text: 'Continue →',
              on: { click: () => goToBeat(3) },
            }),
          ]),
        ]);
    }
  }

  function renderBeat3() {
    return el('section', { className: 'beat-card' }, [
      el('span', { className: 'eyebrow', text: 'Beat 3 · The Mental Shift' }),
      el('h1', { className: 'page-title', text: mod.title }),
      el('div', { className: 'shift-card' }, [
        el('p', { className: 'body-copy', text: mod.shiftInsight || '' }),
      ]),
      el('div', { className: 'beat-footer' }, [
        el('button', {
          type: 'button',
          className: 'btn btn-ghost',
          text: '← Review Exercise',
          on: { click: () => goToBeat(2) },
        }),
        el('button', {
          type: 'button',
          className: 'btn btn-primary',
          text: 'Lock in Bedrock Rule →',
          on: { click: () => goToBeat(4) },
        }),
      ]),
    ]);
  }

  function renderBeat4() {
    const nextAction = nextMod
      ? el('a', {
          className: 'btn btn-primary',
          href: `#/learn/${nextMod.id}`,
          text: `Next: ${nextMod.title} →`,
          on: {
            click: (e) => {
              e.preventDefault();
              navigate(`#/learn/${nextMod.id}`);
            },
          },
        })
      : el('a', {
          className: 'btn btn-primary',
          href: '#/practice',
          text: 'Practice on Real Scenarios →',
          on: {
            click: (e) => {
              e.preventDefault();
              navigate('#/practice');
            },
          },
        });

    return el('section', { className: 'beat-card' }, [
      el('span', { className: 'eyebrow', text: 'Beat 4 · The Bedrock Rule' }),
      el('div', { className: 'bedrock-rule-card' }, [
        el('span', { className: 'bedrock-rule-label', text: 'Bedrock Rule · Saved to Library' }),
        el('blockquote', { className: 'bedrock-rule-quote', text: mod.bedrockRule || '' }),
      ]),
      el('p', {
        className: 'meta-text',
        text: nextMod
          ? `Lesson ${mod.order} complete. Up next: Lesson ${nextMod.order} — ${nextMod.title}.`
          : 'All four core lessons complete. Test this lens on realistic work and personal decisions.',
      }),
      el('div', { className: 'beat-footer' }, [
        el('a', {
          className: 'btn btn-ghost',
          href: '#/learn',
          text: 'Back to Overview',
          on: {
            click: (e) => {
              e.preventDefault();
              navigate('#/learn');
            },
          },
        }),
        nextAction,
      ]),
    ]);
  }

  function renderStage() {
    let beatNode;
    if (lessonState.beat === 1) beatNode = renderBeat1();
    else if (lessonState.beat === 2) beatNode = renderBeat2();
    else if (lessonState.beat === 3) beatNode = renderBeat3();
    else beatNode = renderBeat4();

    const shell = el('div', { className: 'container-narrow view-enter' }, [
      el('div', { className: 'beat-shell' }, [renderTopBar(), beatNode]),
    ]);
    container.replaceChildren(shell);
  }

  renderStage();
}

function renderNotFound(container, navigate) {
  const wrapper = el('div', { className: 'container-narrow view-enter' }, [
    el('div', { className: 'empty-state' }, [
      el('h1', { className: 'section-title', text: 'Lesson not found' }),
      el('p', {
        className: 'meta-text',
        text: 'That module could not be found in this curriculum.',
      }),
      el('a', {
        className: 'btn btn-primary',
        href: '#/learn',
        text: 'Back to Learn',
        on: {
          click: (e) => {
            e.preventDefault();
            navigate('#/learn');
          },
        },
      }),
    ]),
  ]);
  container.replaceChildren(wrapper);
}

/**
 * Render the Learn view (overview or 4-beat lesson stage).
 * @param {HTMLElement} container
 * @param {{ concept: object, state: object, param: string|null, query: object, navigate: Function, toast: Function, aiAdapter?: object }} ctx
 */
export function renderLearnView(container, ctx) {
  const { concept, param, navigate } = ctx;
  if (!param) {
    renderOverview(container, ctx);
    return;
  }
  const curriculum = Array.isArray(concept?.curriculum) ? concept.curriculum : [];
  const mod = curriculum.find((m) => m.id === param);
  if (!mod) {
    renderNotFound(container, navigate);
    return;
  }
  renderLesson(container, ctx, mod);
}
