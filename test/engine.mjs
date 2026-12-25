// What scenes and answers mean in this course, for test/course.test.mjs.
import { harness } from '../calculator/test/harness.mjs';
import { COURSE } from '../course/config.js';

export const { checkAnswer, checkScene, close, last, player, scene, subject, testScene, verify } = harness(COURSE.mode);

/** One row that solves each "do" task, by the id of the lesson; it replaces the row with the same left side. */
export const SOLUTIONS = {
  graph: ['g(x) = 2(x - 2)^2 - 3'],
  exponential: ['a = 1.5'],
  sequence: ['c = 1.5'],
  limit: ['δ = 0.236'],
  continuity: ['k = 0.5'],
  velocity: ['a = 2'],
  linear: ['k = 2'],
  rules: ['k = 2'],
  chain: ['a = 2'],
  elementary: ['a = 1.65'],
  'mean-value': ['b = 2.45'],
  extrema: ['p = 1.33'],
  convexity: ['k = 0.5'],
  lhopital: ['k = 2'],
  riemann: ['n = 36'],
  'signed-area': ['k = 1'],
  antiderivative: ['c = 1'],
  substitution: ['b = 0.7236'],
  'by-parts': ['k = 1'],
  slicing: ['b = 2'],
  improper: ['p = 1.5'],
  series: ['q = 0.75'],
  convergence: ['q = 0.5'],
  'taylor-polynomial': ['b = 0.5'],
  'taylor-series': ['k = 0.5'],
  ode: ['c = 2.718'],
  fundamental: ['x = 3'],
};
