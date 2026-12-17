/**
 * Library view for Ground Truth.
 * Renders the Library Overview (Saved Breakdowns, Bedrock Rules, Data Backup)
 * and the Editorial Detail Sheet with Living Revisit Reflection.
 * Strict CSP safe (zero inline styles/handlers).
 */

import {
  loadState,
  updateBreakdown,
  deleteBreakdown,
  addCustomRule,
  deleteCustomRule,
  getUnlockedRules,
  formatBreakdownMarkdown,
  formatRulesMarkdown,
  exportStateJson,
  importStateJson,
} from '../store.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'className') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k === 'dataset' && typeof v === 'object') {
      for (const [dk, dv] of Object.entries(v)) {
        if (dv !== undefined && dv !== null) node.dataset[dk] = String(dv);
      }
    } else if (k.startsWith('on') && typeof v === 'function') {
      node.addEventListener(k.slice(2).toLowerCase(), v);
    } else if (v === true) {
      node.setAttribute(k, '');
    } else {
      node.setAttribute(k, String(v));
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

function svgIcon(elements, size = 18, className = '') {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  if (className) svg.setAttribute('class', className);
  for (const spec of elements) {
    const child = document.createElementNS(SVG_NS, spec.tag);
    for (const [k, v] of Object.entries(spec.attrs)) {
      child.setAttribute(k, String(v));
    }
    svg.appendChild(child);
  }
  return svg;
}

function searchSvg() {
  return svgIcon(
    [
      {
        tag: 'circle',
        attrs: { cx: 11, cy: 11, r: 7, stroke: 'currentColor', 'stroke-width': 1.7 },
      },
      {
        tag: 'path',
        attrs: {
          d: 'M20 20l-3.5-3.5',
          stroke: 'currentColor',
          'stroke-width': 1.7,
          'stroke-linecap': 'round',
        },
      },
    ],
    16,
    'search-icon'
  );
}

function bookmarkSvg() {
  return svgIcon(
    [
      {
        tag: 'path',
        attrs: {
          d: 'M6 4h12a1 1 0 0 1 1 1v15l-7-4-7 4V5a1 1 0 0 1 1-1Z',
          stroke: 'currentColor',
          'stroke-width': 1.6,
          'stroke-linejoin': 'round',
        },
      },
    ],
    22
  );
}

function closeSvg() {
  return svgIcon(
    [
      {
        tag: 'path',
        attrs: {
          d: 'M18 6L6 18M6 6l12 12',
          stroke: 'currentColor',
          'stroke-width': 1.8,
          'stroke-linecap': 'round',
        },
      },
    ],
    15
  );
}

function formatDisplayDate(iso) {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso).slice(0, 10);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return String(iso).slice(0, 10);
  }
}

async function copyText(text) {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to execCommand copy below.
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.className = 'sr-only';
    ta.setAttribute('readonly', '');
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

function triggerJsonDownload(jsonText) {
  const dateTag = new Date().toISOString().slice(0, 10);
  const blob = new Blob([jsonText], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ground-truth-backup-${dateTag}.json`;
  a.className = 'sr-only';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function getChosenDirection(breakdown) {
  const recs = Array.isArray(breakdown?.reconstructions) ? breakdown.reconstructions : [];
  return recs.find((r) => r.isSelected) || recs[0] || null;
}

function domainBadge(domain) {
  const isPersonal = domain === 'personal';
  return el('span', {
    className: `badge ${isPersonal ? 'badge-personal' : 'badge-work'}`,
    text: isPersonal ? 'Personal Life' : 'Working Life',
  });
}

/* ── Editorial Breakdown Detail View ────────────────────────────────────── */

function renderDetailView(container, breakdown, ctx) {
  const { navigate, toast } = ctx;
  let deleteArmed = false;
  let deleteTimer = null;
  let revisitTimer = null;

  container.textContent = '';
  const wrapper = el('div', { className: 'container-narrow view-enter stack-lg' });

  // Toolbar
  const deleteBtn = el('button', {
    type: 'button',
    className: 'btn btn-danger-ghost btn-sm',
    text: 'Delete',
    onClick: () => {
      if (!deleteArmed) {
        deleteArmed = true;
        deleteBtn.textContent = 'Confirm delete?';
        clearTimeout(deleteTimer);
        deleteTimer = setTimeout(() => {
          deleteArmed = false;
          deleteBtn.textContent = 'Delete';
        }, 4000);
        return;
      }
      clearTimeout(deleteTimer);
      deleteBreakdown(breakdown.id);
      toast('Breakdown deleted');
      navigate('#/library');
    },
  });

  const toolbar = el('div', { className: 'detail-toolbar no-print' }, [
    el('a', {
      href: '#/library',
      className: 'btn btn-ghost btn-sm',
      text: '← Back to Library',
    }),
    el('div', { className: 'row-wrap' }, [
      el('a', {
        href: `#/apply/${encodeURIComponent(breakdown.id)}`,
        className: 'btn btn-secondary btn-sm',
        text: 'Edit in Workbench',
      }),
      el('button', {
        type: 'button',
        className: 'btn btn-secondary btn-sm',
        text: 'Copy Markdown',
        onClick: async () => {
          const md = formatBreakdownMarkdown(breakdown);
          const ok = await copyText(md);
          toast(ok ? 'Copied as Markdown' : 'Could not copy to clipboard');
        },
      }),
      el('button', {
        type: 'button',
        className: 'btn btn-secondary btn-sm',
        text: 'Print',
        onClick: () => window.print(),
      }),
      deleteBtn,
    ]),
  ]);

  // Editorial Sheet
  const assumptions = Array.isArray(breakdown.assumptions) ? breakdown.assumptions : [];
  const conventions = assumptions.filter((a) => a.classification === 'convention');
  const truths = assumptions.filter((a) => a.classification === 'ground-truth');
  const unclassified = assumptions.filter((a) => a.classification === 'unclassified');
  const reconstructions = Array.isArray(breakdown.reconstructions) ? breakdown.reconstructions : [];
  const chosen = getChosenDirection(breakdown);
  const alternatives = reconstructions.filter((r) => r !== chosen);

  const metaRow = el('div', { className: 'row-between' }, [
    el('div', { className: 'row-wrap' }, [
      domainBadge(breakdown.domain),
      breakdown.clarityScore
        ? el('span', {
            className: 'badge badge-accent tabular',
            text: `Clarity ${breakdown.clarityScore}/5`,
          })
        : null,
    ]),
    el('span', {
      className: 'meta-text tabular',
      text: formatDisplayDate(breakdown.updatedAt || breakdown.createdAt),
    }),
  ]);

  const sheetChildren = [
    el('header', { className: 'sheet-header' }, [
      metaRow,
      el('h1', { className: 'page-title', text: breakdown.title || 'Untitled breakdown' }),
    ]),
  ];

  // 1. Situation & Conventional Default
  const sitSectionChildren = [
    el('span', { className: 'sheet-section-label', text: '1 · Situation & Conventional Default' }),
    el('p', {
      className: 'body-copy',
      text: breakdown.situation || 'No situation notes recorded.',
    }),
  ];
  if (breakdown.conventionalPath) {
    sitSectionChildren.push(
      el('div', { className: 'sheet-callout stack-sm' }, [
        el('span', { className: 'eyebrow', text: 'Conventional Default' }),
        el('p', { className: 'body-copy', text: breakdown.conventionalPath }),
      ])
    );
  }
  sheetChildren.push(el('section', { className: 'sheet-section' }, sitSectionChildren));

  // 2. Discarded Conventions
  const convChildren = [
    el('span', { className: 'sheet-section-label', text: '2 · Discarded Conventions' }),
  ];
  if (conventions.length > 0) {
    convChildren.push(
      el(
        'ul',
        { className: 'convention-strike-list' },
        conventions.map((c) =>
          el('li', {}, [
            el('span', { className: 'convention-strike-text', text: c.text }),
            c.inversionNote
              ? el('span', {
                  className: 'convention-inversion-note',
                  text: `If dropped or inverted: ${c.inversionNote}`,
                })
              : null,
          ])
        )
      )
    );
  } else {
    convChildren.push(
      el('p', { className: 'meta-text', text: 'No inherited conventions marked in this breakdown.' })
    );
  }
  sheetChildren.push(el('section', { className: 'sheet-section' }, convChildren));

  // 3. Ground Truths
  const truthChildren = [
    el('span', { className: 'sheet-section-label', text: '3 · Ground Truths' }),
  ];
  if (truths.length > 0) {
    truthChildren.push(
      el('div', { className: 'sheet-callout is-truth' }, [
        el(
          'ul',
          { className: 'truths-list' },
          truths.map((t) =>
            el('li', { className: 'truths-list-item' }, [
              el('span', {}, [
                t.text,
                t.groundingTag ? ` ` : null,
                t.groundingTag
                  ? el('span', { className: 'badge badge-truth', text: t.groundingTag })
                  : null,
              ]),
            ])
          )
        ),
      ])
    );
  } else {
    truthChildren.push(
      el('p', { className: 'meta-text', text: 'No ground truths recorded yet.' })
    );
  }
  sheetChildren.push(el('section', { className: 'sheet-section' }, truthChildren));

  // Open questions (if any unclassified assumptions remain)
  if (unclassified.length > 0) {
    sheetChildren.push(
      el('section', { className: 'sheet-section' }, [
        el('span', { className: 'sheet-section-label', text: 'Open Questions' }),
        el(
          'ul',
          { className: 'stack-sm' },
          unclassified.map((u) => el('li', { className: 'meta-text', text: u.text }))
        ),
      ])
    );
  }

  // 4. Reconstructed Direction
  const recChildren = [
    el('span', { className: 'sheet-section-label', text: '4 · Reconstructed Direction' }),
  ];
  if (chosen) {
    recChildren.push(el('p', { className: 'card-title', text: chosen.text }));
    if (alternatives.length > 0) {
      recChildren.push(
        el('div', { className: 'stack-sm' }, [
          el('span', { className: 'field-hint', text: 'Other options considered:' }),
          el(
            'ul',
            { className: 'stack-sm' },
            alternatives.map((alt) => el('li', { className: 'meta-text', text: alt.text }))
          ),
        ])
      );
    }
  } else {
    recChildren.push(
      el('p', { className: 'meta-text', text: 'No reconstructed direction recorded yet.' })
    );
  }
  sheetChildren.push(el('section', { className: 'sheet-section' }, recChildren));

  // 5. 7-Day Concrete Test & Success Signal
  const testChildren = [
    el('span', { className: 'sheet-section-label', text: '5 · 7-Day Concrete Test' }),
    el('div', { className: 'sheet-callout is-action stack-sm' }, [
      el('p', {
        className: 'body-copy',
        text: breakdown.nextAction || 'No 7-day action recorded yet.',
      }),
      breakdown.successSignal
        ? el('p', { className: 'meta-text' }, [
            el('strong', { text: 'Success signal: ' }),
            breakdown.successSignal,
          ])
        : null,
    ]),
  ];
  sheetChildren.push(el('section', { className: 'sheet-section' }, testChildren));

  const sheet = el('article', { className: 'editorial-sheet' }, sheetChildren);

  // Living Revisit Reflection Card
  const revisitStatusText = el('span', {
    text: breakdown.revisitReflection ? 'Saved locally' : 'Optional follow-up',
  });
  const revisitIndicator = el('span', { className: 'save-indicator', 'aria-live': 'polite' }, [
    el('span', { className: 'save-dot', 'aria-hidden': 'true' }),
    revisitStatusText,
  ]);

  const revisitInput = el('textarea', {
    id: 'revisit-reflection',
    className: 'textarea',
    rows: 3,
    placeholder: 'What happened when you tried this? Did your ground truths hold up?',
    onInput: () => {
      revisitStatusText.textContent = 'Saving…';
      clearTimeout(revisitTimer);
      revisitTimer = setTimeout(() => {
        const updated = updateBreakdown(breakdown.id, {
          revisitReflection: revisitInput.value,
        });
        if (updated) {
          breakdown.revisitReflection = updated.revisitReflection;
        }
        revisitStatusText.textContent = 'Saved locally';
      }, 300);
    },
  });
  revisitInput.value = breakdown.revisitReflection || '';

  const revisitCard = el('section', { className: 'revisit-card' }, [
    el('div', { className: 'row-between' }, [
      el('label', {
        className: 'field-label',
        for: 'revisit-reflection',
        text: 'Revisit Reflection',
      }),
      revisitIndicator,
    ]),
    el('p', {
      className: 'field-hint',
      text: 'Come back after your 7-day test. What happened when you tried this?',
    }),
    revisitInput,
    el('div', { className: 'row-between' }, [
      el('span', { className: 'meta-text', text: 'Saves automatically to this device.' }),
      el('button', {
        type: 'button',
        className: 'btn btn-secondary btn-sm',
        text: 'Save reflection',
        onClick: () => {
          clearTimeout(revisitTimer);
          const updated = updateBreakdown(breakdown.id, {
            revisitReflection: revisitInput.value,
          });
          if (updated) {
            breakdown.revisitReflection = updated.revisitReflection;
          }
          revisitStatusText.textContent = 'Saved locally';
          toast('Reflection saved');
        },
      }),
    ]),
  ]);

  wrapper.appendChild(toolbar);
  wrapper.appendChild(sheet);
  wrapper.appendChild(revisitCard);
  container.appendChild(wrapper);

  return () => {
    clearTimeout(deleteTimer);
    clearTimeout(revisitTimer);
  };
}

/* ── Library Overview ───────────────────────────────────────────────────── */

export function renderLibraryView(container, ctx) {
  const { concept, param, toast } = ctx;
  const currentState = loadState();

  // Detail route: #/library/:breakdownId
  if (param) {
    const found = currentState.breakdowns.find((b) => b.id === param);
    if (found) {
      return renderDetailView(container, found, ctx);
    }
    container.textContent = '';
    container.appendChild(
      el('div', { className: 'container-narrow view-enter' }, [
        el('div', { className: 'empty-state' }, [
          el('div', { className: 'empty-state-icon' }, [bookmarkSvg()]),
          el('h1', { className: 'section-title', text: 'Breakdown not found' }),
          el('p', {
            className: 'meta-text',
            text: 'This breakdown may have been deleted or belongs to another browser.',
          }),
          el('a', {
            href: '#/library',
            className: 'btn btn-primary',
            text: '← Back to Library',
          }),
        ]),
      ])
    );
    return;
  }

  // Overview route: #/library
  let domainFilter = 'all';
  let searchQuery = '';

  container.textContent = '';
  const wrapper = el('div', { className: 'container-wide view-enter' });

  // Page header
  wrapper.appendChild(
    el('header', { className: 'page-header' }, [
      el('div', { className: 'row-between' }, [
        el('div', { className: 'stack-sm' }, [
          el('h1', { className: 'page-title', text: 'Library' }),
          el('p', {
            className: 'lead-copy',
            text: 'Your saved First Principles breakdowns and unlocked Bedrock Rules.',
          }),
        ]),
        el('a', {
          href: '#/apply',
          className: 'btn btn-primary btn-sm no-print',
          text: 'New breakdown',
        }),
      ]),
    ])
  );

  // Section A — Saved Breakdowns
  const filterButtons = new Map();
  const domainGroup = el('div', {
    className: 'segmented-control',
    role: 'group',
    'aria-label': 'Filter breakdowns by domain',
  });

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'work', label: 'Working Life' },
    { id: 'personal', label: 'Personal Life' },
  ];

  const breakdownsMount = el('div', {});

  const searchInput = el('input', {
    type: 'search',
    className: 'search-input',
    placeholder: 'Search breakdowns…',
    'aria-label': 'Search saved breakdowns',
    onInput: (e) => {
      searchQuery = e.target.value;
      renderBreakdownsGrid();
    },
  });

  for (const f of filters) {
    const btn = el('button', {
      type: 'button',
      className: `seg-btn${domainFilter === f.id ? ' is-active' : ''}`,
      'aria-pressed': String(domainFilter === f.id),
      text: f.label,
      onClick: () => {
        domainFilter = f.id;
        for (const [id, b] of filterButtons.entries()) {
          const active = id === domainFilter;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        }
        renderBreakdownsGrid();
      },
    });
    filterButtons.set(f.id, btn);
    domainGroup.appendChild(btn);
  }

  const toolbar = el('div', { className: 'library-toolbar no-print' }, [
    domainGroup,
    el('div', { className: 'search-wrap' }, [searchSvg(), searchInput]),
  ]);

  function renderBreakdownsGrid() {
    breakdownsMount.textContent = '';
    const stateNow = loadState();
    const allBreakdowns = stateNow.breakdowns || [];

    if (allBreakdowns.length === 0) {
      breakdownsMount.appendChild(
        el('div', { className: 'empty-state' }, [
          el('div', { className: 'empty-state-icon' }, [bookmarkSvg()]),
          el('h2', { className: 'section-title', text: 'Your library is quiet' }),
          el('p', {
            className: 'meta-text',
            text: 'Run a real work or personal decision through the 5-step Apply workbench to save its ground truths and 7-day test here.',
          }),
          el('a', {
            href: '#/apply',
            className: 'btn btn-primary',
            text: 'Start your first breakdown →',
          }),
        ])
      );
      return;
    }

    const q = searchQuery.trim().toLowerCase();
    const filtered = allBreakdowns.filter((b) => {
      if (domainFilter !== 'all' && b.domain !== domainFilter) return false;
      if (!q) return true;
      const chosen = getChosenDirection(b);
      const haystack = [
        b.title,
        b.situation,
        b.conventionalPath,
        b.nextAction,
        chosen?.text || '',
        ...(Array.isArray(b.assumptions) ? b.assumptions.map((a) => a.text) : []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    if (filtered.length === 0) {
      breakdownsMount.appendChild(
        el('div', { className: 'empty-state' }, [
          el('h2', { className: 'card-title', text: 'No matching breakdowns' }),
          el('p', {
            className: 'meta-text',
            text: 'Try a different keyword or switch back to All domains.',
          }),
          el('button', {
            type: 'button',
            className: 'btn btn-secondary btn-sm',
            text: 'Clear filters',
            onClick: () => {
              domainFilter = 'all';
              searchQuery = '';
              searchInput.value = '';
              for (const [id, b] of filterButtons.entries()) {
                b.classList.toggle('is-active', id === 'all');
                b.setAttribute('aria-pressed', String(id === 'all'));
              }
              renderBreakdownsGrid();
            },
          }),
        ])
      );
      return;
    }

    const grid = el('div', { className: 'breakdown-grid' });
    for (const b of filtered) {
      const chosen = getChosenDirection(b);
      const preview = chosen?.text || b.nextAction || b.situation || 'Open to view breakdown.';
      const truthCount = (b.assumptions || []).filter(
        (a) => a.classification === 'ground-truth'
      ).length;

      const card = el(
        'a',
        {
          href: `#/library/${encodeURIComponent(b.id)}`,
          className: 'breakdown-card',
        },
        [
          el('div', { className: 'row-between' }, [
            domainBadge(b.domain),
            b.clarityScore
              ? el('span', {
                  className: 'badge badge-accent tabular',
                  text: `Clarity ${b.clarityScore}/5`,
                })
              : null,
          ]),
          el('h3', { className: 'card-title', text: b.title || 'Untitled breakdown' }),
          el('p', { className: 'breakdown-card-excerpt', text: preview }),
          el('div', { className: 'breakdown-card-footer' }, [
            el('span', { text: formatDisplayDate(b.updatedAt || b.createdAt) }),
            el('span', {
              text: b.revisitReflection
                ? `${truthCount} ${truthCount === 1 ? 'truth' : 'truths'} · Revisited`
                : `${truthCount} ground truth${truthCount === 1 ? '' : 's'}`,
            }),
          ]),
        ]
      );
      grid.appendChild(card);
    }

    breakdownsMount.appendChild(grid);
  }

  renderBreakdownsGrid();

  wrapper.appendChild(
    el('section', { className: 'stack-md', 'aria-label': 'Saved Breakdowns' }, [
      toolbar,
      breakdownsMount,
    ])
  );

  // Section B — Bedrock Rules
  const rulesMount = el('div', {});

  function renderRulesSection() {
    rulesMount.textContent = '';
    const rules = getUnlockedRules(concept);
    if (rules.length === 0) {
      rulesMount.appendChild(
        el('div', { className: 'card-subtle row-between' }, [
          el('p', {
            className: 'meta-text',
            text: 'Complete a Learn module to unlock its Bedrock Rule, or add a personal principle below.',
          }),
          el('a', {
            href: '#/learn',
            className: 'btn btn-secondary btn-sm no-print',
            text: 'Go to Learn',
          }),
        ])
      );
      return;
    }

    const grid = el('div', { className: 'rules-grid' });
    for (const rule of rules) {
      const sourceLabel = rule.isCustom
        ? 'Personal Rule'
        : `Module ${rule.order || ''} · ${rule.title}`;

      const topRow = el('div', { className: 'row-between' }, [
        el('span', { className: 'rule-tile-source', text: sourceLabel }),
        rule.isCustom
          ? el(
              'button',
              {
                type: 'button',
                className: 'icon-delete-btn no-print',
                'aria-label': 'Delete personal rule',
                onClick: () => {
                  deleteCustomRule(rule.id);
                  renderRulesSection();
                  toast('Personal rule removed');
                },
              },
              [closeSvg()]
            )
          : null,
      ]);

      grid.appendChild(
        el('article', { className: 'rule-tile' }, [
          topRow,
          el('p', { className: 'rule-tile-text', text: rule.text }),
        ])
      );
    }
    rulesMount.appendChild(grid);
  }

  const customRuleInput = el('input', {
    type: 'text',
    id: 'custom-rule-input',
    className: 'input',
    placeholder: 'Add a personal first-principles rule…',
    'aria-label': 'Add a personal principle',
  });

  const customRuleForm = el(
    'form',
    {
      className: 'custom-rule-form no-print',
      onSubmit: (e) => {
        e.preventDefault();
        const text = customRuleInput.value.trim();
        if (!text) {
          customRuleInput.focus();
          return;
        }
        addCustomRule(text, concept.id);
        customRuleInput.value = '';
        renderRulesSection();
        toast('Rule added to Library');
      },
    },
    [
      customRuleInput,
      el('button', { type: 'submit', className: 'btn btn-secondary', text: 'Add rule' }),
    ]
  );

  renderRulesSection();

  wrapper.appendChild(
    el('section', { className: 'section-block stack-md', 'aria-label': 'Bedrock Rules' }, [
      el('div', { className: 'row-between' }, [
        el('div', { className: 'stack-sm' }, [
          el('h2', { className: 'section-title', text: 'Bedrock Rules' }),
          el('p', {
            className: 'meta-text',
            text: 'Distilled rules unlocked from Learn modules alongside your own personal principles.',
          }),
        ]),
        el('div', { className: 'row-wrap no-print' }, [
          el('button', {
            type: 'button',
            className: 'btn btn-secondary btn-sm',
            text: 'Copy Markdown',
            onClick: async () => {
              const rules = getUnlockedRules(concept);
              const ok = await copyText(formatRulesMarkdown(rules));
              toast(ok ? 'Rules copied as Markdown' : 'Could not copy to clipboard');
            },
          }),
          el('button', {
            type: 'button',
            className: 'btn btn-secondary btn-sm',
            text: 'Print Rules',
            onClick: () => window.print(),
          }),
        ]),
      ]),
      rulesMount,
      customRuleForm,
    ])
  );

  // Quiet Data Utility Bar
  const fileInput = el('input', {
    type: 'file',
    id: 'import-backup-input',
    className: 'sr-only',
    accept: 'application/json,.json',
    onChange: async (e) => {
      const file = e.target.files?.[0];
      fileInput.value = '';
      if (!file) return;
      try {
        const text = await file.text();
        const res = importStateJson(text);
        if (res.ok) {
          renderBreakdownsGrid();
          renderRulesSection();
          toast('Backup imported');
        } else {
          toast(res.error || 'Could not import backup');
        }
      } catch {
        toast('Could not read selected file');
      }
    },
  });

  const dataUtilityBar = el('div', { className: 'data-utility-bar no-print' }, [
    el('span', {
      className: 'meta-text',
      text: 'Stored locally on this device · Export anytime to back up or move browsers.',
    }),
    el('div', { className: 'row-wrap' }, [
      el('button', {
        type: 'button',
        className: 'btn btn-ghost btn-sm',
        text: 'Export JSON backup',
        onClick: () => {
          triggerJsonDownload(exportStateJson());
          toast('JSON backup downloaded');
        },
      }),
      el('button', {
        type: 'button',
        className: 'btn btn-ghost btn-sm',
        text: 'Import JSON',
        onClick: () => fileInput.click(),
      }),
      fileInput,
    ]),
  ]);

  wrapper.appendChild(dataUtilityBar);
  container.appendChild(wrapper);
}
