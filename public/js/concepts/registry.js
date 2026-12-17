/**
 * Concept registry for Ground Truth.
 * Keeps First Principles deeply honed today while allowing future mental models
 * to plug into the exact same Learn / Practice / Apply / Library architecture.
 */

import { FIRST_PRINCIPLES_CONCEPT } from './first-principles.js';

export const DEFAULT_CONCEPT_ID = 'first-principles';

const INVERSION_STUB = {
  id: 'inversion',
  slug: 'inversion',
  title: 'Inversion',
  subtitle: 'Avoid stupidity before chasing brilliance.',
  status: 'coming-soon',
  accentToken: 'indigo',
  estimatedMinutes: 12,
  summary:
    'Flip hard goals upside down—identify what guarantees failure, then systematically eliminate those paths.',
  curriculum: [],
  scenarios: [],
  workbench: {
    conceptId: 'inversion',
    ctaLabel: 'Apply Inversion',
    nudgePrompts: [],
    starterTemplates: { work: [], personal: [] },
    truthGroundings: [],
  },
};

const SECOND_ORDER_STUB = {
  id: 'second-order-thinking',
  slug: 'second-order-thinking',
  title: 'Second-Order Thinking',
  subtitle: 'Ask "and then what?" before deciding.',
  status: 'coming-soon',
  accentToken: 'sage',
  estimatedMinutes: 12,
  summary:
    'Trace downstream ripples beyond immediate relief so short-term fixes do not create harder long-term problems.',
  curriculum: [],
  scenarios: [],
  workbench: {
    conceptId: 'second-order-thinking',
    ctaLabel: 'Apply Second-Order Thinking',
    nudgePrompts: [],
    starterTemplates: { work: [], personal: [] },
    truthGroundings: [],
  },
};

export const CONCEPTS = [
  FIRST_PRINCIPLES_CONCEPT,
  INVERSION_STUB,
  SECOND_ORDER_STUB,
];

/**
 * Look up a concept entry by id or slug.
 * @param {string} id
 * @returns {object|null}
 */
export function getConcept(id) {
  if (!id) return null;
  return CONCEPTS.find((c) => c.id === id || c.slug === id) || null;
}

/**
 * Return all active concepts ready for daily use.
 * @returns {Array<object>}
 */
export function getActiveConcepts() {
  return CONCEPTS.filter((c) => c.status === 'active');
}

/**
 * Return all registered concepts (active + coming-soon).
 * @returns {Array<object>}
 */
export function getAllConcepts() {
  return CONCEPTS.slice();
}
