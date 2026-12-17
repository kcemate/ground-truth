/**
 * Apply Workbench view for Ground Truth.
 * Calm, tactile 5-step First Principles workbench for real working-life
 * and personal-life decisions. Strict CSP safe (zero inline styles/handlers).
 */

import {
  loadState,
  getDraft,
  saveDraft,
  clearDraft,
  saveBreakdown,
  updateBreakdown,
} from '../store.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

const STEPS = [
  { num: 1, label: 'Situation' },
  { num: 2, label: 'Assumptions' },
  { num: 3, label: 'Bedrock' },
  { num: 4, label: 'Rebuild' },
  { num: 5, label: 'Test' },
];

function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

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

function svgIcon(paths, size = 16) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  for (const d of paths) {
    const p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', d);
    p.setAttribute('stroke', 'currentColor');
    p.setAttribute('stroke-width', '1.8');
    p.setAttribute('stroke-linecap', 'round');
    p.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(p);
  }
  return svg;
}

function closeIcon() {
  return svgIcon(['M18 6L6 18', 'M6 6l12 12'], 15);
}

function checkIcon() {
  return svgIcon(['M5 13l4 4L19 7'], 13);
}

function createEmptyModel(conceptId, domain = 'work') {
  return {
    conceptId,
    domain: domain === 'personal' ? 'personal' : 'work',
    title: '',
    situation: '',
    conventionalPath: '',
    assumptions: [],
    reconstructions: [],
    nextAction: '',
    successSignal: '',
    clarityScore: null,
    step: 1,
    activeTemplateId: null,
  };
}

function hasContent(model) {
  if (!model) return false;
  if (model.title && model.title.trim()) return true;
  if (model.situation && model.situation.trim()) return true;
  if (model.conventionalPath && model.conventionalPath.trim()) return true;
  if (Array.isArray(model.assumptions) && model.assumptions.some((a) => a.text && a.text.trim())) {
    return true;
  }
  if (Array.isArray(model.reconstructions) && model.reconstructions.some((r) => r.text && r.text.trim())) {
    return true;
  }
  if (model.nextAction && model.nextAction.trim()) return true;
  if (model.successSignal && model.successSignal.trim()) return true;
  return false;
}

function hydrateModel(raw, conceptId, defaultDomain) {
  const base = createEmptyModel(conceptId, defaultDomain);
  if (!raw || typeof raw !== 'object') return base;
  return {
    ...base,
    domain: raw.domain === 'personal' ? 'personal' : raw.domain === 'work' ? 'work' : base.domain,
    title: typeof raw.title === 'string' ? raw.title : '',
    situation: typeof raw.situation === 'string' ? raw.situation : '',
    conventionalPath: typeof raw.conventionalPath === 'string' ? raw.conventionalPath : '',
    assumptions: Array.isArray(raw.assumptions)
      ? raw.assumptions.map((a) => ({
          id: a?.id || makeId('as'),
          text: typeof a?.text === 'string' ? a.text : '',
          classification:
            a?.classification === 'convention' || a?.classification === 'ground-truth'
              ? a.classification
              : 'unclassified',
          inversionNote: typeof a?.inversionNote === 'string' ? a.inversionNote : '',
          groundingTag: typeof a?.groundingTag === 'string' ? a.groundingTag : '',
        }))
      : [],
    reconstructions: Array.isArray(raw.reconstructions)
      ? raw.reconstructions.map((r) => ({
          id: r?.id || makeId('rc'),
          text: typeof r?.text === 'string' ? r.text : '',
          isSelected: Boolean(r?.isSelected),
        }))
      : [],
    nextAction: typeof raw.nextAction === 'string' ? raw.nextAction : '',
    successSignal: typeof raw.successSignal === 'string' ? raw.successSignal : '',
    clarityScore:
      Number.isInteger(Number(raw.clarityScore)) && Number(raw.clarityScore) >= 1 && Number(raw.clarityScore) <= 5
        ? Number(raw.clarityScore)
        : null,
    step: Number.isInteger(raw.step) && raw.step >= 1 && raw.step <= 5 ? raw.step : 1,
    activeTemplateId: typeof raw.activeTemplateId === 'string' ? raw.activeTemplateId : null,
  };
}

function isStepDone(model, stepNum) {
  switch (stepNum) {
    case 1:
      return Boolean(model.title.trim() || model.situation.trim());
    case 2:
      return model.assumptions.some((a) => a.text.trim());
    case 3:
      return model.assumptions.some(
        (a) => a.text.trim() && (a.classification === 'convention' || a.classification === 'ground-truth')
      );
    case 4:
      return model.reconstructions.some((r) => r.text.trim());
    case 5:
      return Boolean(model.nextAction.trim());
    default:
      return false;
  }
}

export function renderApplyView(container, ctx) {
  const { concept, param, query, navigate, toast, aiAdapter } = ctx;
  const workbench = concept?.workbench || {
    nudgePrompts: [],
    starterTemplates: { work: [], personal: [] },
    truthGroundings: [],
  };

  const latestState = loadState();
  const existingBreakdown = param
    ? latestState.breakdowns.find((b) => b.id === param) || null
    : null;
  const isEditing = Boolean(existingBreakdown);

  const queryDomain = query?.get('domain');
  const preferredDomain = queryDomain === 'personal' ? 'personal' : 'work';

  let model;
  if (isEditing) {
    model = hydrateModel(existingBreakdown, concept.id, existingBreakdown.domain);
    model.step = 1;
  } else {
    const savedDraft = getDraft(concept.id);
    if (savedDraft) {
      model = hydrateModel(savedDraft, concept.id, preferredDomain);
      if ((queryDomain === 'work' || queryDomain === 'personal') && !hasContent(model)) {
        model.domain = queryDomain;
      }
    } else {
      model = createEmptyModel(concept.id, preferredDomain);
    }
  }

  let saveTimer = null;
  let resetConfirmActive = false;
  let resetConfirmTimer = null;
  let activeNudgeId = null;
  let aiNudgeResult = null;
  let aiLoading = false;
  let showDiscarded = false;
  let showCompare = false;
  let pendingStep2Input = '';
  let pendingStep4Input = '';

  container.textContent = '';

  const wrapper = el('div', { className: 'container-narrow view-enter' });

  // Top bar
  const saveIndicatorText = el('span', {
    text: isEditing ? 'Editing saved breakdown' : 'Saved locally',
  });
  const saveIndicator = el('span', { className: 'save-indicator', 'aria-live': 'polite' }, [
    el('span', { className: 'save-dot', 'aria-hidden': 'true' }),
    saveIndicatorText,
  ]);

  let startFreshBtn = null;
  const topActions = el('div', { className: 'row-wrap' }, [saveIndicator]);

  if (isEditing) {
    topActions.appendChild(
      el('a', {
        href: `#/library/${encodeURIComponent(existingBreakdown.id)}`,
        className: 'btn btn-ghost btn-sm',
        text: 'Cancel',
      })
    );
  } else {
    startFreshBtn = el('button', {
      type: 'button',
      className: 'btn btn-ghost btn-sm',
      text: 'Start fresh',
      hidden: !hasContent(model),
      onClick: () => {
        if (!resetConfirmActive) {
          resetConfirmActive = true;
          startFreshBtn.textContent = 'Confirm reset?';
          clearTimeout(resetConfirmTimer);
          resetConfirmTimer = setTimeout(() => {
            resetConfirmActive = false;
            if (startFreshBtn) startFreshBtn.textContent = 'Start fresh';
          }, 3500);
          return;
        }
        clearTimeout(resetConfirmTimer);
        resetConfirmActive = false;
        clearDraft(concept.id);
        model = createEmptyModel(concept.id, model.domain);
        activeNudgeId = null;
        aiNudgeResult = null;
        showDiscarded = false;
        showCompare = false;
        pendingStep2Input = '';
        pendingStep4Input = '';
        startFreshBtn.textContent = 'Start fresh';
        startFreshBtn.hidden = true;
        saveIndicatorText.textContent = 'Saved locally';
        syncStepChrome();
        renderActiveStep();
        toast('Started a fresh workbench');
      },
    });
    topActions.appendChild(startFreshBtn);
  }

  const topBar = el('div', { className: 'workbench-top' }, [
    el('div', {}, [
      el('h1', { className: 'page-title', text: isEditing ? 'Edit Breakdown' : 'Apply' }),
    ]),
    topActions,
  ]);

  // Hairline progress
  const progressBar = el('progress', {
    className: 'hairline-progress',
    value: model.step,
    max: 5,
    'aria-label': `Step ${model.step} of 5`,
  });

  // 5-Step clickable rail
  const stepButtons = new Map();
  const stepRail = el('nav', {
    className: 'step-rail',
    'aria-label': 'Workbench steps',
  });

  for (const s of STEPS) {
    const btn = el(
      'button',
      {
        type: 'button',
        className: 'step-pill',
        onClick: () => goToStep(s.num),
      },
      [
        el('span', { className: 'step-pill-num', text: String(s.num) }),
        el('span', { text: s.label }),
      ]
    );
    stepButtons.set(s.num, btn);
    stepRail.appendChild(btn);
  }

  const cardMount = el('div', { className: 'stack-md' });

  wrapper.appendChild(topBar);
  wrapper.appendChild(
    el('div', { className: 'stack-sm' }, [progressBar, stepRail])
  );
  wrapper.appendChild(cardMount);
  container.appendChild(wrapper);

  function syncStepChrome() {
    progressBar.value = model.step;
    progressBar.setAttribute('aria-label', `Step ${model.step} of 5`);
    for (const s of STEPS) {
      const btn = stepButtons.get(s.num);
      if (!btn) continue;
      const active = model.step === s.num;
      const done = isStepDone(model, s.num);
      btn.classList.toggle('is-active', active);
      btn.classList.toggle('is-done', done);
      if (active) btn.setAttribute('aria-current', 'step');
      else btn.removeAttribute('aria-current');
    }
    if (startFreshBtn) {
      startFreshBtn.hidden = !hasContent(model);
    }
  }

  function scheduleSave(immediate = false) {
    syncStepChrome();
    if (isEditing) {
      saveIndicatorText.textContent = 'Unsaved edits';
      return;
    }
    clearTimeout(saveTimer);
    if (immediate) {
      saveDraft(concept.id, model);
      saveIndicatorText.textContent = 'Saved locally';
      return;
    }
    saveIndicatorText.textContent = 'Saving…';
    saveTimer = setTimeout(() => {
      saveDraft(concept.id, model);
      saveIndicatorText.textContent = 'Saved locally';
    }, 180);
  }

  function commitPendingInputs() {
    if (pendingStep2Input.trim()) {
      model.assumptions.push({
        id: makeId('as'),
        text: pendingStep2Input.trim(),
        classification: 'unclassified',
        inversionNote: '',
        groundingTag: '',
      });
      pendingStep2Input = '';
    }
    if (pendingStep4Input.trim()) {
      const hasSelected = model.reconstructions.some((r) => r.isSelected && r.text.trim());
      model.reconstructions.push({
        id: makeId('rc'),
        text: pendingStep4Input.trim(),
        isSelected: !hasSelected,
      });
      pendingStep4Input = '';
    }
  }

  function goToStep(stepNum) {
    const next = Math.max(1, Math.min(5, stepNum));
    commitPendingInputs();
    model.step = next;
    scheduleSave(true);
    renderActiveStep();
  }

  function getSelectedTemplate() {
    const list = workbench.starterTemplates?.[model.domain] || [];
    return list.find((t) => t.id === model.activeTemplateId) || null;
  }

  function getChosenReconstruction() {
    const valid = model.reconstructions.filter((r) => r.text.trim());
    return valid.find((r) => r.isSelected) || valid[0] || null;
  }

  function handleSaveToLibrary() {
    commitPendingInputs();
    const cleanedAssumptions = model.assumptions
      .map((a) => ({
        ...a,
        text: a.text.trim(),
        inversionNote: a.inversionNote ? a.inversionNote.trim() : '',
        groundingTag: a.groundingTag ? a.groundingTag.trim() : '',
      }))
      .filter((a) => a.text);

    const cleanedReconstructions = model.reconstructions
      .map((r) => ({ ...r, text: r.text.trim() }))
      .filter((r) => r.text);

    if (cleanedReconstructions.length > 0 && !cleanedReconstructions.some((r) => r.isSelected)) {
      cleanedReconstructions[0].isSelected = true;
    }

    let derivedTitle = model.title.trim();
    if (!derivedTitle) {
      const source = model.situation.trim() || model.nextAction.trim();
      derivedTitle = source
        ? source.length > 56
          ? source.slice(0, 56).trim() + '…'
          : source
        : 'Untitled breakdown';
    }

    const payload = {
      conceptId: concept.id,
      domain: model.domain,
      title: derivedTitle,
      situation: model.situation.trim(),
      conventionalPath: model.conventionalPath.trim(),
      assumptions: cleanedAssumptions,
      reconstructions: cleanedReconstructions,
      nextAction: model.nextAction.trim(),
      successSignal: model.successSignal.trim(),
      clarityScore: model.clarityScore || undefined,
      status: 'completed',
    };

    let saved;
    if (isEditing && existingBreakdown) {
      saved = updateBreakdown(existingBreakdown.id, payload);
      toast('Saved to your Library');
    } else {
      saved = saveBreakdown(payload);
      clearDraft(concept.id);
      toast('Saved to your Library');
    }

    if (saved && saved.id) {
      navigate(`#/library/${encodeURIComponent(saved.id)}`);
    } else {
      navigate('#/library');
    }
  }

  function buildFooter() {
    const leftSlot = el('div', { className: 'row-wrap' });
    if (model.step > 1) {
      leftSlot.appendChild(
        el('button', {
          type: 'button',
          className: 'btn btn-secondary',
          text: '← Back',
          onClick: () => goToStep(model.step - 1),
        })
      );
    }

    const rightSlot = el('div', { className: 'row-wrap' });
    if (model.step < 5) {
      rightSlot.appendChild(
        el('button', {
          type: 'button',
          className: 'btn btn-primary',
          text: 'Continue →',
          onClick: () => goToStep(model.step + 1),
        })
      );
    } else {
      rightSlot.appendChild(
        el('button', {
          type: 'button',
          className: 'btn btn-primary',
          text: isEditing ? 'Save changes' : 'Save to Library',
          onClick: handleSaveToLibrary,
        })
      );
    }

    return el('div', { className: 'workbench-footer' }, [leftSlot, rightSlot]);
  }

  /* ── Step 1: Situation ─────────────────────────────────────────────────── */
  function renderStep1(card) {
    card.appendChild(
      el('div', { className: 'stack-sm' }, [
        el('span', { className: 'eyebrow', text: 'Step 1 of 5 · Situation' }),
        el('h2', { className: 'section-title', text: 'Frame a real decision' }),
        el('p', {
          className: 'meta-text',
          text: 'Choose working life or personal life, then describe what is happening and the default path you feel pulled toward.',
        }),
      ])
    );

    // Domain toggle
    const domainControl = el(
      'div',
      { className: 'segmented-control', role: 'group', 'aria-label': 'Life domain' },
      [
        el('button', {
          type: 'button',
          className: `seg-btn${model.domain === 'work' ? ' is-active' : ''}`,
          'aria-pressed': String(model.domain === 'work'),
          text: 'Working Life',
          onClick: () => {
            if (model.domain === 'work') return;
            model.domain = 'work';
            model.activeTemplateId = null;
            scheduleSave(true);
            renderActiveStep();
          },
        }),
        el('button', {
          type: 'button',
          className: `seg-btn${model.domain === 'personal' ? ' is-active' : ''}`,
          'aria-pressed': String(model.domain === 'personal'),
          text: 'Personal Life',
          onClick: () => {
            if (model.domain === 'personal') return;
            model.domain = 'personal';
            model.activeTemplateId = null;
            scheduleSave(true);
            renderActiveStep();
          },
        }),
      ]
    );
    card.appendChild(el('div', { className: 'row-between' }, [domainControl]));

    // Inputs created up-front so starter template chips can update placeholders live without rerender
    const activeTpl = getSelectedTemplate();
    const defaultTitlePh =
      model.domain === 'personal'
        ? 'e.g. Making weekends genuinely restorative again'
        : 'e.g. Redesigning our weekly product review';
    const defaultSitPh =
      model.domain === 'personal'
        ? 'What is happening right now that feels draining, stuck, or overly complicated?'
        : 'What bottleneck, recurring friction, or trade-off are you facing?';
    const defaultPathPh =
      model.domain === 'personal'
        ? 'What is the standard advice, habit, or peer default here?'
        : 'What is the conventional corporate move or expected next step?';

    const titleInput = el('input', {
      type: 'text',
      id: 'apply-title',
      className: 'input',
      value: model.title,
      placeholder: activeTpl ? activeTpl.titlePlaceholder : defaultTitlePh,
      onInput: (e) => {
        model.title = e.target.value;
        scheduleSave();
      },
    });

    const situationInput = el('textarea', {
      id: 'apply-situation',
      className: 'textarea',
      rows: 3,
      placeholder: activeTpl ? activeTpl.situationPlaceholder : defaultSitPh,
      onInput: (e) => {
        model.situation = e.target.value;
        scheduleSave();
      },
    });
    situationInput.value = model.situation;

    const defaultPathInput = el('textarea', {
      id: 'apply-default-path',
      className: 'textarea',
      rows: 3,
      placeholder: activeTpl ? activeTpl.defaultPathPlaceholder : defaultPathPh,
      onInput: (e) => {
        model.conventionalPath = e.target.value;
        scheduleSave();
      },
    });
    defaultPathInput.value = model.conventionalPath;

    // Starter template chips
    const templates = workbench.starterTemplates?.[model.domain] || [];
    if (templates.length > 0) {
      const chipsWrap = el('div', { className: 'template-chips' });
      const tplHintMount = el('div', {});

      function renderTplHint() {
        tplHintMount.textContent = '';
        const selected = getSelectedTemplate();
        if (!selected) return;
        const canPrefill =
          !model.title.trim() && !model.situation.trim() && !model.conventionalPath.trim();
        const hintChildren = [
          el('span', {
            className: 'meta-text',
            text: `Placeholder inspiration active for “${selected.label}”.`,
          }),
        ];
        if (canPrefill) {
          hintChildren.push(
            el('button', {
              type: 'button',
              className: 'btn btn-ghost btn-sm',
              text: 'Prefill example',
              onClick: () => {
                const stripEx = (s) => s.replace(/^Example:\s*/i, '');
                model.title = selected.titlePlaceholder;
                model.situation = stripEx(selected.situationPlaceholder);
                model.conventionalPath = stripEx(selected.defaultPathPlaceholder);
                titleInput.value = model.title;
                situationInput.value = model.situation;
                defaultPathInput.value = model.conventionalPath;
                scheduleSave(true);
                renderTplHint();
              },
            })
          );
        }
        tplHintMount.appendChild(el('div', { className: 'row-between' }, hintChildren));
      }

      const chipBtns = new Map();
      for (const tpl of templates) {
        const chip = el('button', {
          type: 'button',
          className: `chip-btn${model.activeTemplateId === tpl.id ? ' is-active' : ''}`,
          text: tpl.label,
          onClick: () => {
            model.activeTemplateId = model.activeTemplateId === tpl.id ? null : tpl.id;
            for (const [id, btn] of chipBtns.entries()) {
              btn.classList.toggle('is-active', id === model.activeTemplateId);
            }
            const nextTpl = getSelectedTemplate();
            titleInput.placeholder = nextTpl ? nextTpl.titlePlaceholder : defaultTitlePh;
            situationInput.placeholder = nextTpl ? nextTpl.situationPlaceholder : defaultSitPh;
            defaultPathInput.placeholder = nextTpl ? nextTpl.defaultPathPlaceholder : defaultPathPh;
            renderTplHint();
            scheduleSave(true);
          },
        });
        chipBtns.set(tpl.id, chip);
        chipsWrap.appendChild(chip);
      }

      renderTplHint();

      card.appendChild(
        el('div', { className: 'template-bar' }, [
          el('span', { className: 'field-hint', text: 'Starter inspiration (optional):' }),
          chipsWrap,
          tplHintMount,
        ])
      );
    }

    card.appendChild(
      el('div', { className: 'field-group' }, [
        el('label', { className: 'field-label', for: 'apply-title', text: 'Title' }),
        titleInput,
      ])
    );

    card.appendChild(
      el('div', { className: 'field-group' }, [
        el('label', { className: 'field-label', for: 'apply-situation', text: 'Situation' }),
        situationInput,
      ])
    );

    card.appendChild(
      el('div', { className: 'field-group' }, [
        el('label', {
          className: 'field-label',
          for: 'apply-default-path',
          text: 'Default / Conventional Path',
        }),
        defaultPathInput,
      ])
    );
  }

  /* ── Step 2: Expose Hidden Assumptions ─────────────────────────────────── */
  let step2AiSlot = null;

  function renderStep2(card) {
    card.appendChild(
      el('div', { className: 'stack-sm' }, [
        el('span', { className: 'eyebrow', text: 'Step 2 of 5 · Assumptions' }),
        el('h2', { className: 'section-title', text: 'Expose hidden assumptions' }),
        el('p', {
          className: 'meta-text',
          text: 'Write down every rule, norm, or constraint baked into the default path—even ones that feel obvious.',
        }),
      ])
    );

    if (model.title.trim() || model.situation.trim()) {
      card.appendChild(
        el('div', { className: 'card-subtle stack-sm' }, [
          el('span', { className: 'eyebrow', text: 'Examining' }),
          el('p', {
            className: 'meta-text',
            text: model.situation.trim() || model.title.trim(),
          }),
        ])
      );
    }

    const listEl = el('ul', { className: 'assumption-list' });
    const countHint = el('p', { className: 'field-hint' });

    function updateCountHint() {
      const count = model.assumptions.filter((a) => a.text.trim()).length;
      if (count === 0) {
        countHint.textContent =
          'Start with 3 or more assumptions. The quietest ones are often where the breakthrough hides.';
      } else if (count < 3) {
        countHint.textContent = `${count} captured so far — try adding ${3 - count} more to look past the surface.`;
      } else {
        countHint.textContent = `${count} assumptions captured. Continue to Step 3 whenever you are ready to sort them.`;
      }
    }

    function createAssumptionRow(item) {
      const rowInput = el('input', {
        type: 'text',
        className: 'assumption-row-input',
        value: item.text,
        'aria-label': 'Edit assumption',
        onInput: (e) => {
          item.text = e.target.value;
          updateCountHint();
          scheduleSave();
        },
      });
      const row = el('li', { className: 'assumption-row' }, [
        rowInput,
        el(
          'button',
          {
            type: 'button',
            className: 'icon-delete-btn',
            'aria-label': 'Remove assumption',
            onClick: () => {
              model.assumptions = model.assumptions.filter((a) => a.id !== item.id);
              row.remove();
              updateCountHint();
              scheduleSave(true);
            },
          },
          [closeIcon()]
        ),
      ]);
      return row;
    }

    function appendAssumption(text) {
      const clean = text.trim();
      if (!clean) return;
      const item = {
        id: makeId('as'),
        text: clean,
        classification: 'unclassified',
        inversionNote: '',
        groundingTag: '',
      };
      model.assumptions.push(item);
      listEl.appendChild(createAssumptionRow(item));
      updateCountHint();
      scheduleSave(true);
    }

    for (const item of model.assumptions) {
      listEl.appendChild(createAssumptionRow(item));
    }
    updateCountHint();

    const composerInput = el('input', {
      type: 'text',
      id: 'apply-assumption-input',
      className: 'input',
      value: pendingStep2Input,
      placeholder: 'Add an assumption and press Enter…',
      'aria-label': 'New assumption',
      onInput: (e) => {
        pendingStep2Input = e.target.value;
      },
      onKeydown: (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (composerInput.value.trim()) {
            appendAssumption(composerInput.value);
            composerInput.value = '';
            pendingStep2Input = '';
            composerInput.focus();
          }
        }
      },
    });

    const addBtn = el('button', {
      type: 'button',
      className: 'btn btn-primary btn-sm',
      text: 'Add',
      onClick: () => {
        if (composerInput.value.trim()) {
          appendAssumption(composerInput.value);
          composerInput.value = '';
          pendingStep2Input = '';
          composerInput.focus();
        } else {
          composerInput.focus();
        }
      },
    });

    card.appendChild(
      el('div', { className: 'field-group' }, [
        el('label', {
          className: 'field-label',
          for: 'apply-assumption-input',
          text: 'Assumptions & beliefs',
        }),
        el('div', { className: 'assumption-composer' }, [composerInput, addBtn]),
        countHint,
      ])
    );

    card.appendChild(listEl);

    // Socratic nudge pills + optional AI Nudge button
    const nudges = workbench.nudgePrompts || [];
    const nudgeHintMount = el('div', {});
    const nudgeBtns = new Map();

    function renderNudgeHint() {
      nudgeHintMount.textContent = '';
      if (aiNudgeResult && aiNudgeResult.suggestions?.length) {
        const box = el('div', { className: 'nudge-hint-box stack-sm' }, [
          el('span', { className: 'eyebrow', text: '✦ Socratic Nudge' }),
        ]);
        for (const suggestion of aiNudgeResult.suggestions.slice(0, 3)) {
          box.appendChild(
            el('div', { className: 'row-between' }, [
              el('span', { text: suggestion }),
              el('button', {
                type: 'button',
                className: 'btn btn-secondary btn-sm',
                text: '+ Add',
                onClick: () => {
                  appendAssumption(suggestion);
                  toast('Added to assumptions');
                },
              }),
            ])
          );
        }
        nudgeHintMount.appendChild(box);
        return;
      }
      const active = nudges.find((n) => n.id === activeNudgeId);
      if (active) {
        nudgeHintMount.appendChild(
          el('div', { className: 'nudge-hint-box' }, [
            el('strong', { text: `${active.label}: ` }),
            active.hint,
          ])
        );
      }
    }

    const nudgeBar = el('div', { className: 'nudge-bar' });
    for (const nudge of nudges) {
      const btn = el('button', {
        type: 'button',
        className: `nudge-chip${activeNudgeId === nudge.id ? ' is-active' : ''}`,
        text: nudge.label,
        onClick: () => {
          aiNudgeResult = null;
          activeNudgeId = activeNudgeId === nudge.id ? null : nudge.id;
          for (const [id, b] of nudgeBtns.entries()) {
            b.classList.toggle('is-active', id === activeNudgeId);
          }
          renderNudgeHint();
        },
      });
      nudgeBtns.set(nudge.id, btn);
      nudgeBar.appendChild(btn);
    }

    step2AiSlot = el('span', {});
    nudgeBar.appendChild(step2AiSlot);

    function mountAiButtonIfAvailable() {
      if (!step2AiSlot) return;
      step2AiSlot.textContent = '';
      if (!aiAdapter || typeof aiAdapter.isAvailable !== 'function' || !aiAdapter.isAvailable()) {
        return;
      }
      const aiBtn = el('button', {
        type: 'button',
        className: 'ai-nudge-btn',
        disabled: aiLoading,
        text: aiLoading ? '✦ Thinking…' : '✦ Nudge me',
        onClick: async () => {
          if (!model.situation.trim() && !model.title.trim()) {
            toast('Add a brief situation in Step 1 first');
            return;
          }
          aiLoading = true;
          aiBtn.disabled = true;
          aiBtn.textContent = '✦ Thinking…';
          try {
            const res = await aiAdapter.nudgeAssumptions({
              domain: model.domain,
              situation: model.situation.trim() || model.title.trim(),
              conventionalPath: model.conventionalPath.trim(),
            });
            aiLoading = false;
            if (res && res.ok && res.suggestions?.length) {
              activeNudgeId = null;
              for (const b of nudgeBtns.values()) b.classList.remove('is-active');
              aiNudgeResult = res;
              renderNudgeHint();
            } else if (!aiAdapter.isAvailable()) {
              mountAiButtonIfAvailable();
              return;
            } else {
              toast('No suggestion right now — try a nudge lens instead');
            }
          } catch {
            aiLoading = false;
            mountAiButtonIfAvailable();
            return;
          }
          mountAiButtonIfAvailable();
        },
      });
      step2AiSlot.appendChild(aiBtn);
    }

    mountAiButtonIfAvailable();
    renderNudgeHint();

    card.appendChild(
      el('div', { className: 'stack-sm' }, [
        el('span', { className: 'field-hint', text: 'Socratic lenses — tap to spark hidden assumptions:' }),
        nudgeBar,
        nudgeHintMount,
      ])
    );

    card._refreshAiButton = mountAiButtonIfAvailable;
  }

  /* ── Step 3: Sort Convention vs Ground Truth ───────────────────────────── */
  function renderStep3(card) {
    card.appendChild(
      el('div', { className: 'stack-sm' }, [
        el('span', { className: 'eyebrow', text: 'Step 3 of 5 · Bedrock' }),
        el('h2', { className: 'section-title', text: 'Sort conventions from ground truths' }),
        el('p', {
          className: 'meta-text',
          text: 'Inherited conventions can be dropped or inverted. Ground truths are irreducible facts you build around.',
        }),
      ])
    );

    const validAssumptions = model.assumptions.filter((a) => a.text.trim());
    const sortList = el('div', { className: 'sort-card-list' });
    const groundings = workbench.truthGroundings || [];

    function buildSortCard(item) {
      const sortCard = el('div', { className: 'sort-card' });
      const convBtn = el('button', {
        type: 'button',
        className: 'seg-classify-btn',
        text: 'Inherited Convention',
      });
      const truthBtn = el('button', {
        type: 'button',
        className: 'seg-classify-btn',
        text: 'Ground Truth',
      });
      const subMount = el('div', {});

      function syncCardVisuals() {
        const isConv = item.classification === 'convention';
        const isTruth = item.classification === 'ground-truth';
        sortCard.classList.toggle('is-convention', isConv);
        sortCard.classList.toggle('is-ground-truth', isTruth);
        convBtn.classList.toggle('is-convention', isConv);
        convBtn.setAttribute('aria-pressed', String(isConv));
        truthBtn.classList.toggle('is-truth', isTruth);
        truthBtn.setAttribute('aria-pressed', String(isTruth));

        subMount.textContent = '';
        if (isConv) {
          const invInput = el('input', {
            type: 'text',
            className: 'input',
            value: item.inversionNote || '',
            placeholder: 'Optional: What happens if you drop or invert this?',
            'aria-label': 'What happens if you drop or invert this assumption?',
            onInput: (e) => {
              item.inversionNote = e.target.value;
              scheduleSave();
            },
          });
          subMount.appendChild(el('div', { className: 'sort-sub-panel' }, [invInput]));
        } else if (isTruth && groundings.length > 0) {
          const chips = el('div', { className: 'grounding-chips' });
          const chipBtns = new Map();
          for (const g of groundings) {
            const gBtn = el('button', {
              type: 'button',
              className: `grounding-chip${item.groundingTag === g ? ' is-selected' : ''}`,
              'aria-pressed': String(item.groundingTag === g),
              text: g,
              onClick: () => {
                item.groundingTag = item.groundingTag === g ? '' : g;
                for (const [label, b] of chipBtns.entries()) {
                  const sel = item.groundingTag === label;
                  b.classList.toggle('is-selected', sel);
                  b.setAttribute('aria-pressed', String(sel));
                }
                scheduleSave(true);
              },
            });
            chipBtns.set(g, gBtn);
            chips.appendChild(gBtn);
          }
          subMount.appendChild(
            el('div', { className: 'sort-sub-panel' }, [
              el('span', { className: 'field-hint', text: 'Grounded in (optional):' }),
              chips,
            ])
          );
        }
      }

      convBtn.addEventListener('click', () => {
        item.classification = item.classification === 'convention' ? 'unclassified' : 'convention';
        syncCardVisuals();
        scheduleSave(true);
      });

      truthBtn.addEventListener('click', () => {
        item.classification = item.classification === 'ground-truth' ? 'unclassified' : 'ground-truth';
        syncCardVisuals();
        scheduleSave(true);
      });

      sortCard.appendChild(
        el('div', { className: 'sort-card-head' }, [
          el('p', { className: 'sort-card-text', text: item.text }),
          el('div', { className: 'seg-classify', role: 'group', 'aria-label': 'Classify assumption' }, [
            convBtn,
            truthBtn,
          ]),
        ])
      );
      sortCard.appendChild(subMount);
      syncCardVisuals();
      return sortCard;
    }

    const emptyNotice = el('div', { className: 'card-subtle' }, [
      el('p', {
        className: 'meta-text',
        text: 'No assumptions listed yet. Go back to Step 2 to capture them, or add a Ground Truth directly below.',
      }),
    ]);

    if (validAssumptions.length === 0) {
      sortList.appendChild(emptyNotice);
    } else {
      for (const item of validAssumptions) {
        sortList.appendChild(buildSortCard(item));
      }
    }

    card.appendChild(sortList);

    // Inline "+ Add a missing Ground Truth"
    const missingTruthInput = el('input', {
      type: 'text',
      id: 'apply-missing-truth',
      className: 'input',
      placeholder: 'Add a missing Ground Truth directly (e.g. a real clock, budget, or biological limit)…',
      'aria-label': 'Add a missing Ground Truth',
      onKeydown: (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          addMissingTruth();
        }
      },
    });

    function addMissingTruth() {
      const text = missingTruthInput.value.trim();
      if (!text) {
        missingTruthInput.focus();
        return;
      }
      const item = {
        id: makeId('as'),
        text,
        classification: 'ground-truth',
        inversionNote: '',
        groundingTag: '',
      };
      model.assumptions.push(item);
      if (emptyNotice.parentNode === sortList) {
        emptyNotice.remove();
      }
      sortList.appendChild(buildSortCard(item));
      missingTruthInput.value = '';
      missingTruthInput.focus();
      scheduleSave(true);
    }

    card.appendChild(
      el('div', { className: 'field-group' }, [
        el('label', {
          className: 'field-label',
          for: 'apply-missing-truth',
          text: '+ Add a missing Ground Truth',
        }),
        el('div', { className: 'inline-add-row' }, [
          missingTruthInput,
          el('button', {
            type: 'button',
            className: 'btn btn-secondary btn-sm',
            text: '+ Add Ground Truth',
            onClick: addMissingTruth,
          }),
        ]),
      ])
    );
  }

  /* ── Step 4: Reconstruct from Bedrock ──────────────────────────────────── */
  function renderStep4(card) {
    card.appendChild(
      el('div', { className: 'stack-sm' }, [
        el('span', { className: 'eyebrow', text: 'Step 4 of 5 · Rebuild' }),
        el('h2', { className: 'section-title', text: 'Reconstruct from bedrock' }),
        el('p', {
          className: 'meta-text',
          text: 'Draft 1–3 concrete directions built strictly from your ground truths, then choose the strongest one.',
        }),
      ])
    );

    const truths = model.assumptions.filter(
      (a) => a.text.trim() && a.classification === 'ground-truth'
    );
    const conventions = model.assumptions.filter(
      (a) => a.text.trim() && a.classification === 'convention'
    );

    // Pinned emerald bedrock bar
    const bedrockChildren = [
      el('span', { className: 'eyebrow', text: `Pinned Ground Truths (${truths.length})` }),
    ];

    if (truths.length > 0) {
      const truthPills = el(
        'div',
        { className: 'pinned-truth-list' },
        truths.map((t) =>
          el('span', { className: 'pinned-truth-pill' }, [
            t.text,
            t.groundingTag ? el('span', { className: 'meta-text', text: `· ${t.groundingTag}` }) : null,
          ])
        )
      );
      bedrockChildren.push(truthPills);
    } else {
      bedrockChildren.push(
        el('p', {
          className: 'meta-text',
          text: 'No ground truths marked yet — you can still draft options below or jump back to Step 3 to mark them.',
        })
      );
    }

    if (conventions.length > 0) {
      const discardedList = el(
        'ul',
        { className: 'discarded-list', hidden: !showDiscarded },
        conventions.map((c) => el('li', { text: c.text }))
      );
      const toggleBtn = el('button', {
        type: 'button',
        className: 'discarded-toggle',
        'aria-expanded': String(showDiscarded),
        text: showDiscarded
          ? `Hide discarded conventions (${conventions.length})`
          : `Show discarded conventions (${conventions.length})`,
        onClick: () => {
          showDiscarded = !showDiscarded;
          discardedList.hidden = !showDiscarded;
          toggleBtn.setAttribute('aria-expanded', String(showDiscarded));
          toggleBtn.textContent = showDiscarded
            ? `Hide discarded conventions (${conventions.length})`
            : `Show discarded conventions (${conventions.length})`;
        },
      });
      bedrockChildren.push(toggleBtn, discardedList);
    }

    card.appendChild(el('div', { className: 'pinned-bedrock-bar' }, bedrockChildren));

    // Candidate reconstructions
    const recList = el('div', { className: 'reconstruction-list' });
    const compareMount = el('div', {});

    function renderComparison() {
      compareMount.textContent = '';
      if (!showCompare) return;
      const chosen = getChosenReconstruction();
      compareMount.appendChild(
        el('div', { className: 'compare-split' }, [
          el('div', { className: 'comparison-panel is-conventional' }, [
            el('span', { className: 'eyebrow', text: 'Conventional Path' }),
            el('p', {
              className: 'meta-text',
              text: model.conventionalPath.trim() || 'No conventional path entered in Step 1.',
            }),
          ]),
          el('div', { className: 'comparison-panel is-reconstructed' }, [
            el('span', { className: 'eyebrow', text: 'Chosen Reconstructed Direction' }),
            el('p', {
              className: 'body-copy',
              text: chosen ? chosen.text : 'Add and choose a reconstructed direction above.',
            }),
          ]),
        ])
      );
    }

    function syncReconstructionCards() {
      recList.textContent = '';
      for (const item of model.reconstructions) {
        const selectBtn = el(
          'button',
          {
            type: 'button',
            className: 'reconstruction-select-btn',
            'aria-pressed': String(item.isSelected),
            'aria-label': item.isSelected ? 'Chosen direction' : 'Select as chosen direction',
            onClick: () => {
              for (const r of model.reconstructions) {
                r.isSelected = r.id === item.id;
              }
              syncReconstructionCards();
              renderComparison();
              scheduleSave(true);
            },
          },
          [checkIcon()]
        );

        const textInput = el('textarea', {
          rows: 2,
          className: 'reconstruction-textarea',
          'aria-label': 'Edit candidate direction',
          onInput: (e) => {
            item.text = e.target.value;
            if (item.isSelected) renderComparison();
            scheduleSave();
          },
        });
        textInput.value = item.text;

        const contentCol = el('div', { className: 'module-content stack-sm' }, [
          el('div', { className: 'row-wrap' }, [
            item.isSelected
              ? el('span', { className: 'badge badge-accent', text: 'Chosen Direction' })
              : el('span', { className: 'field-hint', text: 'Alternative option — tap circle to choose' }),
          ]),
          textInput,
        ]);

        const recCard = el(
          'div',
          { className: `reconstruction-card${item.isSelected ? ' is-chosen' : ''}` },
          [
            selectBtn,
            contentCol,
            el(
              'button',
              {
                type: 'button',
                className: 'icon-delete-btn',
                'aria-label': 'Remove direction',
                onClick: () => {
                  const wasSelected = item.isSelected;
                  model.reconstructions = model.reconstructions.filter((r) => r.id !== item.id);
                  if (wasSelected && model.reconstructions.length > 0) {
                    model.reconstructions[0].isSelected = true;
                  }
                  syncReconstructionCards();
                  renderComparison();
                  scheduleSave(true);
                },
              },
              [closeIcon()]
            ),
          ]
        );
        recList.appendChild(recCard);
      }
    }

    const recInput = el('input', {
      type: 'text',
      id: 'apply-reconstruction-input',
      className: 'input',
      value: pendingStep4Input,
      placeholder: 'Draft a simpler direction built from your ground truths…',
      'aria-label': 'Candidate reconstruction',
      onInput: (e) => {
        pendingStep4Input = e.target.value;
      },
      onKeydown: (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          addReconstruction();
        }
      },
    });

    function addReconstruction() {
      const text = recInput.value.trim();
      if (!text) {
        recInput.focus();
        return;
      }
      const hasSelected = model.reconstructions.some((r) => r.isSelected);
      model.reconstructions.push({
        id: makeId('rc'),
        text,
        isSelected: !hasSelected,
      });
      recInput.value = '';
      pendingStep4Input = '';
      syncReconstructionCards();
      renderComparison();
      scheduleSave(true);
      recInput.focus();
    }

    syncReconstructionCards();

    card.appendChild(
      el('div', { className: 'field-group' }, [
        el('label', {
          className: 'field-label',
          for: 'apply-reconstruction-input',
          text: 'Candidate directions (1–3 options)',
        }),
        el('div', { className: 'assumption-composer' }, [
          recInput,
          el('button', {
            type: 'button',
            className: 'btn btn-primary btn-sm',
            text: 'Add option',
            onClick: addReconstruction,
          }),
        ]),
        el('p', {
          className: 'field-hint',
          text: 'Select the circle next to the direction you want to test first.',
        }),
      ])
    );

    card.appendChild(recList);

    // Side-by-side comparison toggle
    const compareToggle = el('button', {
      type: 'button',
      className: 'btn btn-subtle btn-sm',
      'aria-expanded': String(showCompare),
      text: showCompare ? 'Hide comparison' : 'Compare with conventional path',
      onClick: () => {
        showCompare = !showCompare;
        compareToggle.setAttribute('aria-expanded', String(showCompare));
        compareToggle.textContent = showCompare
          ? 'Hide comparison'
          : 'Compare with conventional path';
        renderComparison();
      },
    });

    renderComparison();

    card.appendChild(
      el('div', { className: 'stack-sm' }, [
        el('div', { className: 'row-wrap' }, [compareToggle]),
        compareMount,
      ])
    );
  }

  /* ── Step 5: One 7-Day Test ────────────────────────────────────────────── */
  function renderStep5(card) {
    card.appendChild(
      el('div', { className: 'stack-sm' }, [
        el('span', { className: 'eyebrow', text: 'Step 5 of 5 · 7-Day Test' }),
        el('h2', { className: 'section-title', text: 'Commit to one small test' }),
        el('p', {
          className: 'meta-text',
          text: 'Pick a concrete, low-regret action you can run in the next 7 days to test your new direction in reality.',
        }),
      ])
    );

    const chosen = getChosenReconstruction();
    if (chosen) {
      card.appendChild(
        el('div', { className: 'card-subtle stack-sm' }, [
          el('span', { className: 'eyebrow', text: 'Chosen Direction' }),
          el('p', { className: 'body-copy', text: chosen.text }),
        ])
      );
    }

    const actionInput = el('textarea', {
      id: 'apply-next-action',
      className: 'textarea',
      rows: 3,
      placeholder:
        'e.g. Cancel Tuesday’s status sync for two weeks, replace with a 200-word written Monday check-in, and ask the team how it felt on Friday.',
      onInput: (e) => {
        model.nextAction = e.target.value;
        scheduleSave();
      },
    });
    actionInput.value = model.nextAction;

    const signalInput = el('input', {
      type: 'text',
      id: 'apply-success-signal',
      className: 'input',
      value: model.successSignal,
      placeholder: 'Optional: e.g. Zero slipped dependencies and 3 hours reclaimed per person',
      onInput: (e) => {
        model.successSignal = e.target.value;
        scheduleSave();
      },
    });

    const clarityButtons = new Map();
    const clarityScale = el('div', {
      className: 'clarity-scale',
      role: 'group',
      'aria-label': 'Clarity rating from 1 to 5',
    });

    for (let n = 1; n <= 5; n += 1) {
      const pill = el('button', {
        type: 'button',
        className: `clarity-pill${model.clarityScore === n ? ' is-selected' : ''}`,
        'aria-pressed': String(model.clarityScore === n),
        text: String(n),
        onClick: () => {
          model.clarityScore = model.clarityScore === n ? null : n;
          for (const [val, btn] of clarityButtons.entries()) {
            const sel = model.clarityScore === val;
            btn.classList.toggle('is-selected', sel);
            btn.setAttribute('aria-pressed', String(sel));
          }
          scheduleSave(true);
        },
      });
      clarityButtons.set(n, pill);
      clarityScale.appendChild(pill);
    }

    card.appendChild(
      el('div', { className: 'field-group' }, [
        el('label', {
          className: 'field-label',
          for: 'apply-next-action',
          text: 'Next Concrete Action',
        }),
        actionInput,
      ])
    );

    card.appendChild(
      el('div', { className: 'field-group' }, [
        el('label', {
          className: 'field-label',
          for: 'apply-success-signal',
          text: 'Success Signal (optional)',
        }),
        signalInput,
      ])
    );

    card.appendChild(
      el('div', { className: 'field-group' }, [
        el('span', { className: 'field-label', text: 'How much clearer does this feel now?' }),
        clarityScale,
        el('p', { className: 'field-hint', text: '1 = Still foggy · 5 = Crystal clear' }),
      ])
    );
  }

  let currentCard = null;

  function renderActiveStep() {
    cardMount.textContent = '';
    step2AiSlot = null;
    const card = el('section', { className: 'workbench-card' });
    currentCard = card;

    if (model.step === 1) renderStep1(card);
    else if (model.step === 2) renderStep2(card);
    else if (model.step === 3) renderStep3(card);
    else if (model.step === 4) renderStep4(card);
    else renderStep5(card);

    card.appendChild(buildFooter());
    cardMount.appendChild(card);
    syncStepChrome();
  }

  function handleAiReady() {
    if (model.step === 2 && currentCard && typeof currentCard._refreshAiButton === 'function') {
      currentCard._refreshAiButton();
    }
  }

  window.addEventListener('gt:ai-ready', handleAiReady);

  syncStepChrome();
  renderActiveStep();

  return () => {
    clearTimeout(saveTimer);
    clearTimeout(resetConfirmTimer);
    window.removeEventListener('gt:ai-ready', handleAiReady);
  };
}
