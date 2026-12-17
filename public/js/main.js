/**
 * Ground Truth — App Router & Shell Controller.
 * Hash-based SPA router, concept switcher, synced desktop/mobile nav,
 * header progress indicator, toast manager, privacy sheet, and PWA registration.
 * Strict CSP safe (zero inline styles/handlers).
 */

import { getConcept, getAllConcepts, DEFAULT_CONCEPT_ID } from './concepts/registry.js';
import {
  loadState,
  subscribe,
  setActiveConcept,
  resetState,
  exportStateJson,
  STORAGE_KEY,
} from './store.js';
import { createSocraticAdapter } from './ai-adapter.js';
import { renderLearnView } from './views/learn.js';
import { renderPracticeView } from './views/practice.js';
import { renderApplyView } from './views/apply.js';
import { renderLibraryView } from './views/library.js';

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'className') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') {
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

const appEl = document.getElementById('app');
const desktopNavEl = document.getElementById('desktop-nav');
const mobileNavEl = document.getElementById('mobile-nav');
const conceptTriggerEl = document.getElementById('concept-trigger');
const conceptTriggerLabelEl = document.getElementById('concept-trigger-label');
const conceptPopoverEl = document.getElementById('concept-popover');
const headerMetaEl = document.getElementById('header-meta');
const toastRegionEl = document.getElementById('toast-region');

const aiAdapter = createSocraticAdapter();

let activeCleanup = null;
let hasRenderedOnce = false;

/* ── Toast Notifications ────────────────────────────────────────────────── */

function toast(message) {
  if (!toastRegionEl || !message) return;
  const text = String(message).trim();
  if (!text) return;

  while (toastRegionEl.children.length >= 3) {
    toastRegionEl.firstElementChild.remove();
  }

  const pill = el('div', { className: 'toast', role: 'status', text });
  toastRegionEl.appendChild(pill);

  setTimeout(() => {
    pill.remove();
  }, 2800);
}

/* ── Active Concept & Header Sync ───────────────────────────────────────── */

function getCurrentConcept(state) {
  const fromState = getConcept(state?.activeConceptId);
  if (fromState && fromState.status === 'active') return fromState;
  return getConcept(DEFAULT_CONCEPT_ID);
}

function updateHeaderMeta(state) {
  if (!headerMetaEl) return;
  const concept = getCurrentConcept(state);
  const totalModules = Array.isArray(concept?.curriculum) ? concept.curriculum.length : 0;
  const completedSet = new Set(state?.completedModuleIds || []);
  const learnedCount = Array.isArray(concept?.curriculum)
    ? concept.curriculum.filter((m) => completedSet.has(m.id)).length
    : 0;
  const savedCount = Array.isArray(state?.breakdowns) ? state.breakdowns.length : 0;

  let label = `${learnedCount}/${totalModules} learned`;
  if (savedCount > 0) {
    label = `${learnedCount}/${totalModules} learned · ${savedCount} saved`;
  }

  headerMetaEl.textContent = '';
  headerMetaEl.appendChild(
    el(
      'a',
      {
        href: savedCount > 0 ? '#/library' : '#/learn',
        className: 'header-pill',
        'aria-label': `${concept?.title || 'First Principles'}: ${label}`,
      },
      [
        el('span', { className: 'header-pill-dot', 'aria-hidden': 'true' }),
        el('span', { text: label }),
      ]
    )
  );
}

/* ── Concept Switcher Popover ───────────────────────────────────────────── */

function isPopoverOpen() {
  return Boolean(conceptPopoverEl && !conceptPopoverEl.hidden);
}

function closePopover(returnFocus = false) {
  if (!conceptPopoverEl || !conceptTriggerEl) return;
  conceptPopoverEl.hidden = true;
  conceptTriggerEl.setAttribute('aria-expanded', 'false');
  if (returnFocus) conceptTriggerEl.focus();
}

function renderConceptPopover(state) {
  if (!conceptPopoverEl || !conceptTriggerLabelEl) return;
  const activeConcept = getCurrentConcept(state);
  conceptTriggerLabelEl.textContent = activeConcept?.title || 'First Principles';

  const all = getAllConcepts();
  const activeList = all.filter((c) => c.status === 'active');
  const soonList = all.filter((c) => c.status !== 'active');

  conceptPopoverEl.textContent = '';
  conceptPopoverEl.appendChild(
    el('div', { className: 'concept-popover-label', text: 'Mental Models' })
  );

  for (const c of activeList) {
    const isSelected = c.id === activeConcept?.id;
    conceptPopoverEl.appendChild(
      el(
        'button',
        {
          type: 'button',
          className: `concept-option${isSelected ? ' is-active' : ''}`,
          'aria-pressed': String(isSelected),
          onClick: () => {
            setActiveConcept(c.id);
            closePopover(true);
            renderCurrentRoute({ moveFocus: false });
          },
        },
        [
          el('span', {}, [
            el('span', { className: 'concept-option-title', text: c.title }),
            el('span', { className: 'concept-option-sub', text: c.subtitle }),
          ]),
          isSelected
            ? el('span', { className: 'badge badge-truth', text: 'Active' })
            : null,
        ]
      )
    );
  }

  if (soonList.length > 0) {
    conceptPopoverEl.appendChild(
      el('div', { className: 'concept-divider', role: 'separator' })
    );
    conceptPopoverEl.appendChild(
      el('div', { className: 'concept-popover-label', text: 'Coming Soon' })
    );

    for (const c of soonList) {
      conceptPopoverEl.appendChild(
        el(
          'button',
          {
            type: 'button',
            className: 'concept-option is-soon',
            disabled: true,
          },
          [
            el('span', {}, [
              el('span', { className: 'concept-option-title', text: c.title }),
              el('span', { className: 'concept-option-sub', text: c.subtitle }),
            ]),
            el('span', { className: 'badge badge-muted', text: 'Coming soon' }),
          ]
        )
      );
    }
  }
}

function initConceptSwitcher() {
  if (!conceptTriggerEl || !conceptPopoverEl) return;

  conceptTriggerEl.addEventListener('click', (e) => {
    e.stopPropagation();
    const nextOpen = !isPopoverOpen();
    if (nextOpen) {
      renderConceptPopover(loadState());
      conceptPopoverEl.hidden = false;
      conceptTriggerEl.setAttribute('aria-expanded', 'true');
    } else {
      closePopover(false);
    }
  });

  document.addEventListener('click', (e) => {
    if (!isPopoverOpen()) return;
    const target = e.target;
    if (
      target instanceof Node &&
      !conceptPopoverEl.contains(target) &&
      !conceptTriggerEl.contains(target)
    ) {
      closePopover(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isPopoverOpen()) {
      e.preventDefault();
      closePopover(true);
    }
  });
}

/* ── Navigation Active State Sync ───────────────────────────────────────── */

function syncActiveNav(route) {
  const navRoutes = new Set(['learn', 'practice', 'apply', 'library']);
  const activeKey = navRoutes.has(route) ? route : null;

  if (desktopNavEl) {
    for (const link of desktopNavEl.querySelectorAll('.seg-link[data-route]')) {
      const match = link.dataset.route === activeKey;
      link.classList.toggle('is-active', match);
      if (match) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }

  if (mobileNavEl) {
    for (const tab of mobileNavEl.querySelectorAll('.mobile-tab[data-route]')) {
      const match = tab.dataset.route === activeKey;
      tab.classList.toggle('is-active', match);
      if (match) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    }
  }
}

/* ── Hash Router Parsing & Legacy Redirects ─────────────────────────────── */

function parseHash(rawHash) {
  const cleaned = String(rawHash || '').replace(/^#/, '');
  const qIdx = cleaned.indexOf('?');
  const pathPart = qIdx >= 0 ? cleaned.slice(0, qIdx) : cleaned;
  const queryPart = qIdx >= 0 ? cleaned.slice(qIdx + 1) : '';
  const query = new URLSearchParams(queryPart);

  const segments = pathPart
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean);

  if (segments.length === 0) {
    return { route: 'learn', param: null, query, canonicalHash: null };
  }

  const head = segments[0].toLowerCase();
  let param = segments[1] || null;
  if (param) {
    try {
      param = decodeURIComponent(param);
    } catch {
      // Keep raw segment if malformed percent-encoding.
    }
  }

  // Legacy route compatibility
  if (head === 'lesson') {
    return { route: 'learn', param: null, query, canonicalHash: '#/learn' };
  }
  if (head === 'rules') {
    return { route: 'library', param: null, query, canonicalHash: '#/library' };
  }
  if (head === 'solve') {
    return { route: 'apply', param: null, query, canonicalHash: '#/apply' };
  }

  const validRoutes = new Set(['learn', 'practice', 'apply', 'library', 'privacy']);
  if (!validRoutes.has(head)) {
    return { route: 'learn', param: null, query, canonicalHash: '#/learn' };
  }

  return { route: head, param, query, canonicalHash: null };
}

function normalizeHashTarget(target) {
  const raw = String(target || '#/learn').trim();
  if (raw.startsWith('#/')) return raw;
  if (raw.startsWith('#')) return `#/${raw.slice(1)}`;
  if (raw.startsWith('/')) return `#${raw}`;
  return `#/${raw}`;
}

function navigate(target) {
  const nextHash = normalizeHashTarget(target);
  if (window.location.hash === nextHash) {
    renderCurrentRoute({ moveFocus: true });
    return;
  }
  window.location.hash = nextHash;
}

/* ── Privacy Sheet (#/privacy) ──────────────────────────────────────────── */

function renderPrivacyView(container) {
  let clearArmed = false;
  let clearTimer = null;

  container.textContent = '';

  const clearBtn = el('button', {
    type: 'button',
    className: 'btn btn-danger-ghost btn-sm',
    text: 'Clear local data',
    onClick: () => {
      if (!clearArmed) {
        clearArmed = true;
        clearBtn.textContent = 'Confirm clear all data?';
        clearTimeout(clearTimer);
        clearTimer = setTimeout(() => {
          clearArmed = false;
          clearBtn.textContent = 'Clear local data';
        }, 4000);
        return;
      }
      clearTimeout(clearTimer);
      clearArmed = false;
      resetState();
      clearBtn.textContent = 'Clear local data';
      toast('Local data cleared');
    },
  });

  const exportBtn = el('button', {
    type: 'button',
    className: 'btn btn-secondary btn-sm',
    text: 'Export JSON backup',
    onClick: () => {
      const dateTag = new Date().toISOString().slice(0, 10);
      const blob = new Blob([exportStateJson()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ground-truth-backup-${dateTag}.json`;
      a.className = 'sr-only';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast('JSON backup downloaded');
    },
  });

  const sheet = el('article', { className: 'privacy-sheet' }, [
    el('span', { className: 'eyebrow', text: 'Privacy & Data Ownership' }),
    el('h1', { className: 'page-title', text: 'Local-first. Private by design.' }),
    el('p', {
      className: 'lead-copy',
      text: 'Your thoughts, decisions, and personal reflections belong solely to you.',
    }),
    el('hr', { className: 'divider' }),
    el('section', { className: 'stack-sm' }, [
      el('h2', { className: 'card-title', text: 'Stored only in your browser' }),
      el('p', {
        className: 'body-copy',
        text: `All completed modules, practice scenarios, workbench drafts, saved breakdowns, and personal rules are stored exclusively in this browser’s localStorage under the key “${STORAGE_KEY}”. Nothing is synced to a remote database or account.`,
      }),
    ]),
    el('section', { className: 'stack-sm' }, [
      el('h2', { className: 'card-title', text: 'Zero tracking, zero mandatory AI' }),
      el('p', {
        className: 'body-copy',
        text: 'Ground Truth uses zero analytics scripts, zero ad pixels, zero third-party fonts, and zero required API keys. Every core feature works completely offline. If hosted alongside optional coaching endpoints, prompts are only sent when you explicitly tap a nudge button.',
      }),
    ]),
    el('section', { className: 'stack-sm' }, [
      el('h2', { className: 'card-title', text: 'Export or erase anytime' }),
      el('p', {
        className: 'body-copy',
        text: 'Download a portable JSON backup of everything in your Library, copy any breakdown as Markdown, or wipe all local data in one click.',
      }),
      el('div', { className: 'row-wrap' }, [
        exportBtn,
        el('a', { href: '#/library', className: 'btn btn-subtle btn-sm', text: 'Open Library' }),
        clearBtn,
      ]),
    ]),
  ]);

  container.appendChild(
    el('div', { className: 'container-narrow view-enter stack-md' }, [
      el('div', {}, [
        el('a', { href: '#/learn', className: 'btn btn-ghost btn-sm', text: '← Back to Studio' }),
      ]),
      sheet,
    ])
  );

  return () => {
    clearTimeout(clearTimer);
  };
}

/* ── Route Rendering ────────────────────────────────────────────────────── */

const ROUTE_TITLES = {
  learn: 'Learn — Ground Truth',
  practice: 'Practice — Ground Truth',
  apply: 'Apply — Ground Truth',
  library: 'Library — Ground Truth',
  privacy: 'Privacy — Ground Truth',
};

function renderCurrentRoute({ moveFocus = true } = {}) {
  if (!appEl) return;

  closePopover(false);

  if (typeof activeCleanup === 'function') {
    try {
      activeCleanup();
    } catch {
      // Ignore view cleanup errors.
    }
    activeCleanup = null;
  }

  const parsed = parseHash(window.location.hash);

  if (parsed.canonicalHash && window.history && typeof window.history.replaceState === 'function') {
    try {
      window.history.replaceState(null, '', parsed.canonicalHash);
    } catch {
      // Ignore restricted history APIs.
    }
  }

  const state = loadState();
  const concept = getCurrentConcept(state);

  syncActiveNav(parsed.route);
  updateHeaderMeta(state);
  renderConceptPopover(state);
  document.title = ROUTE_TITLES[parsed.route] || 'Ground Truth — First Principles Studio';

  const ctx = {
    concept,
    state,
    param: parsed.param,
    query: parsed.query,
    navigate,
    toast,
    aiAdapter,
  };

  let maybeCleanup = null;
  if (parsed.route === 'learn') {
    maybeCleanup = renderLearnView(appEl, ctx);
  } else if (parsed.route === 'practice') {
    maybeCleanup = renderPracticeView(appEl, ctx);
  } else if (parsed.route === 'apply') {
    maybeCleanup = renderApplyView(appEl, ctx);
  } else if (parsed.route === 'library') {
    maybeCleanup = renderLibraryView(appEl, ctx);
  } else if (parsed.route === 'privacy') {
    maybeCleanup = renderPrivacyView(appEl);
  }

  if (typeof maybeCleanup === 'function') {
    activeCleanup = maybeCleanup;
  }

  if (moveFocus && hasRenderedOnce) {
    window.scrollTo({ top: 0, behavior: 'auto' });
    appEl.focus({ preventScroll: true });
  }
  hasRenderedOnce = true;
}

/* ── Bootstrap ──────────────────────────────────────────────────────────── */

function registerServiceWorker() {
  if (
    typeof navigator !== 'undefined' &&
    'serviceWorker' in navigator &&
    (window.location.protocol === 'https:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1')
  ) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
}

function init() {
  initConceptSwitcher();

  // Keep header progress pill & concept label live whenever views mutate store state
  subscribe((nextState) => {
    updateHeaderMeta(nextState);
    if (conceptTriggerLabelEl) {
      const c = getCurrentConcept(nextState);
      conceptTriggerLabelEl.textContent = c?.title || 'First Principles';
    }
  });

  window.addEventListener('hashchange', () => {
    renderCurrentRoute({ moveFocus: true });
  });

  // Silent background probe for optional Socratic AI endpoints
  aiAdapter
    .checkAvailability()
    .then((ok) => {
      if (ok) {
        window.dispatchEvent(new CustomEvent('gt:ai-ready'));
      }
    })
    .catch(() => {});

  registerServiceWorker();

  // Initial route render
  renderCurrentRoute({ moveFocus: false });
}

init();
