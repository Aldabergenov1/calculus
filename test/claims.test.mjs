// Mathematics promised in the lessons: numbers and identities from the texts are checked with the calculator.
import test from 'node:test';
import assert from 'node:assert/strict';
import { accumulate, integral } from '../calculator/subjects/functions/integral.js';
import { bendAt, descend, slopeAt } from '../calculator/subjects/functions/slopes.js';
import { entry, halve } from '../calculator/subjects/functions/limits.js';
import { torn } from '../calculator/subjects/functions/graph.js';
import { Plane } from '../calculator/engine/plane.js';
import { drawMap, layout } from '../course/map.js';
import { EXAMPLES } from '../calculator/subjects/functions/examples.js';
import { euler, solve } from '../calculator/subjects/functions/ode.js';
import { close, last, scene, testScene } from './engine.mjs';

const HILL = 'f(x) = x - x^2/4', value = (...rows) => last(...rows).value;

test('functions and limits: numbers from the lessons', () => {
  const near = (row, v, eps) => close(value(row), v, row, eps);
  near('2^42 * 0.0001/1000', 440000, 1e-3); near('5.77^4/2^5.77', 20.3, 1e-2); near('ln(2)/ln(1.1)', 7.27, 1e-3); near('1e6 ln(3e9) - 3e9 ln(1.01)', -8.03e6, 1e-2); // 1.01^x has won by three billion
  near('(1 + 1/12)^12', 2.61, 2e-3); near('(1 + 1/365)^365', 2.71, 2e-3); near('(1 + 1/60)^60', 2.696, 1e-4);
  near('sin(0.1)/0.1', 0.9983, 1e-4); near('sin(0.01)/0.01', 0.99998, 1e-5);
  const terms = (row) => last(row).shape.terms, waves = terms('sequence(1 + (-1)^n/n, 40)');
  assert.deepEqual([0.3, 0.1].map((e) => entry(waves, { level: 1, e })), [4, 11]);
  assert.equal(entry(terms('sequence((-1)^n, 9)'), { level: 1, e: 0.5 }), null);
  const guesses = terms('iterate((x + 2/x)/2, 4, 8)');
  assert.equal(entry(guesses, { level: Math.SQRT2, e: 0.01 }), 4); close(guesses.at(-1), Math.SQRT2, 'the root'); close(terms('iterate((x + 2/x)/2, 0.2, 8)').at(-1), Math.SQRT2, 'an absurd guess', 1e-4);
  close(halve((x) => x ** 3 - x - 1, 1, 2, 20)[20], [1.324718, 1.324718], 'the root after 20 steps', 1e-6);
  assert.deepEqual(halve((x) => x ** 3 + x - 1, 0, 1, 3)[3], [0.625, 0.75]);
  close(halve((x) => 1 / (x - 1), 0, 2.5, 20)[20], [1, 1], 'the trap', 1e-5);
  assert.throws(() => halve((x) => x * x + 1, 0, 1, 3));
});

test('derivatives: numbers from the lessons', () => {
  const slope = (row) => last(row).shape.slope, near = (row, v, eps) => close(value(...[row].flat()), v, `${row}`, eps);
  close([3, 2, 1.1].map((b) => slope(`secant(x^2/2, 1, ${b})`)), [2, 1.5, 1.05], 'the secant');
  assert.ok(scene(['secant(x^2/2, 1, 1)']).items[0].error);
  near('sqrt(4.1)', 2.02485, 1e-5); near('8.12^(1/3)', 2.00995, 1e-5);
  const root = descend((x) => x * x - 2, 3, 6), next = (x) => (x + 2 / x) / 2;
  root.slice(1).forEach((x, k) => close(x, next(root[k]), 'the recipe for the square root', 1e-9)); assert.ok(Math.abs(root[3] - Math.SQRT2) < 0.01);
  close(descend((x) => x * x - 2, 0.3, 6).at(-1), Math.SQRT2, 'from 0.3', 1e-3);
  assert.throws(() => descend((x) => x * x + 1, 0, 1));
  const sides = ['u(x) = 1 + x^2/4', 'v(x) = 1 + x/2', 'p(x) = u(x) v(x)'], grown = (h) => { const { u, v, du, dv } = last(...sides, `grow(u(2), v(2), u(${2 + h}) - u(2), v(${2 + h}) - v(2))`).shape; return [du * dv, du * v + u * dv + du * dv]; };
  close(value(...sides, "p'(2)"), 3, 'the rate'); close(grown(0.5), [0.14, 1.77], 'h = 0.5', 5e-3); close(grown(0.1), [0.005, 0.31], 'h = 0.1', 1e-3);
  near(['f(x) = x/(x^2 + 1)', "f'(1)"], 0); near(['f(x) = x exp(-x)', "f'(1)"], 0);
  const { factors } = last('chain(x^2/2, x^2/3, 2, 0.3)').shape;
  close(factors, [2, 4 / 3], 'two gears'); near(['y(x) = (x^2/2)^2/3', "y'(2)"], factors[0] * factors[1]);
  close([slope('tangent(x^2/2, 2)'), slope('tangent(sqrt(2x), 2)')], [2, 0.5], 'the mirror'); close(slope('tangent(sqrt(25 - x^2), 3)'), -0.75, 'the circle');
  for (const p of [-2, 0.3]) near([`a = 2`, 'f(x) = a^x', `f'(${p})/f(${p})`], Math.LN2);
  near('ln(3)', 1.099, 1e-3);
  for (const [f, d] of [['tan(x)', '1/cos(x)^2'], ['asin(x)', '1/sqrt(1 - x^2)'], ['atan(x)', '1/(1 + x^2)'], ['x^2.5', '2.5x^1.5'], ['ln(x)', '1/x']]) near([`f(x) = ${f}`, `g(x) = ${d}`, "f'(0.4) - g(0.4)"], 0);
});

test('what the derivative tells: numbers from the lessons', () => {
  const near = (row, v, eps) => close(value(...[row].flat()), v, `${row}`, eps), chord = (row) => last(row).shape;
  close([chord('chord(2sqrt(x), 0, 4)').at, chord('chord(2sqrt(x), 0, 2)').at], [1, 0.5], 'the point of contact', 1e-5);
  close(chord('chord(x^3/6 - x, 0, sqrt(6))').at, Math.SQRT2, 'Rolle', 1e-5);
  assert.deepEqual([chord('chord(x^3, 0, 3)').touches, chord('chord(|x|, -1, 1)').touches], [true, false]);
  close(last('sheet(3, 0.5)').shape.volume, 2, 'two liters');
  for (const c of [0.1, 0.4, 0.6, 1.2]) assert.ok(last(`sheet(3, ${c})`).shape.volume < 2);
  const W = 'f(x) = x^3/6 - x'; near([W, 'f(-sqrt(2))'], 0.943, 1e-3); near([W, 'f(3)'], 1.5); near([W, 'f(-3)'], -1.5);
  const D = 'd(x) = sqrt(x^2 + 1) + sqrt((4 - x)^2 + 4)'; near([D, 'd(4/3)'], 5); near([D, "d'(4/3)"], 0);
  assert.deepEqual([-2, -0.5, 0.5, 3].map((x) => bendAt((t) => t ** 3 / 6 - t, x)), [-1, -1, 1, 1]);
  assert.deepEqual([-2, 0.5, 1.5, 6].map((x) => bendAt((t) => t * t / (t - 1), x)), [-1, -1, 1, 1]); assert.equal(bendAt((t) => 3 * t + 1, 2), 0);
  const P = 'f(x) = x^2/(x - 1)'; near([P, "f'(0)"], 0); near([P, "f'(2)"], 0); near([P, 'f(2)'], 4); near([P, 'f(5) - (5 + 1 + 1/4)'], 0);
  near(['r(x) = ln(x)/x^0.5', "r'(e^2)"], 0); near('(exp(0.001) - 1 - 0.001)/0.001^2', 0.5, 1e-3); near('0.0001 ln(0.0001)', 0, 1e-3);
});

test('the integral: numbers from the lessons', () => {
  const near = (row, v, eps) => close(value(...[row].flat()), v, `${row}`, eps), shape = (row) => last(row).shape;
  for (const n of [4, 36, 60]) { const s = shape(`sums(x^2/3, 0, 3, ${n})`); assert.ok(s.low < 3 && s.high > 3); close(s.high - s.low, 9 / n, `the gap for ${n}`); }
  close([0, 1].map((t) => shape(`columns(x^2/3, 0, 3, 6, ${t})`).value), [2.29, 3.79], 'the choice of a point', 2e-3);
  assert.ok(shape('columns(x^2/3, 0, 3, 60, 1)').value - shape('columns(x^2/3, 0, 3, 60, 0)').value < 0.16);
  const waves = shape('sums(sin(x), 0, 6.28, 7)'); assert.ok(waves.low < 0 && waves.high > 0); // extremes inside a piece are noticed
  near('integral(sin(x), 0, π)', 2); near('integral(sin(x), 0, 2π)', 0); near('integral(|sin(x)|, 0, 2π)', 4); near('integral(x^3 - 5x + 3, -2, 2)', 12);
  for (const b of [1, 3, 4]) close(shape(`mean(x^2/3, 0, ${b})`).value, b * b / 9, 'a third of the last height');
  near('2/(1/60 + 1/100)', 75); // two halves of a road
  near(['F(x) = x^3 - 2x + 5', "F'(2) - (3*2^2 - 2) + F(1)"], 4);
  for (const [F, f] of [['x sin(x) + cos(x)', 'x cos(x)'], ['sin(3x)/3', 'cos(3x)'], ['ln(|x|)', '1/x'], ['-cos(x)', 'sin(x)']]) for (const x of [-0.8, 1.3]) near([`F(x) = ${F}`, `f(x) = ${f}`, `F'(${x}) - f(${x})`], 0);
  assert.ok(scene(['mean(1/x, -1, 1)']).items[0].error);
});

test('techniques and applications: numbers from the lessons', () => {
  const near = (row, v, eps) => close(value(...[row].flat()), v, `${row}`, eps), shape = (row) => last(row).shape;
  const swapped = shape('swap(cos(x), x^2, 0, 1.2533, 8, 0.9)');
  close(swapped.value, 1, 'the area', 1e-6); for (const { from, to, y, image } of swapped.strips) close((to - from) * y, (image.to - image.from) * image.y, 'a strip keeps its area');
  assert.ok(swapped.marked.from <= 0.9 && swapped.marked.to >= 0.9);
  close(shape('swap(cos(x), x^2, -1, 1, 8)').value, 0, 'the limits have met'); for (const k of [0.6, 2, 3]) close(shape(`swap(sin(x), ${k}x, 0, π/${k}, 8)`).value, 2, 'one hill');
  near('integral(x exp(x^2), 0, 1) - (e - 1)/2', 0); near('integral(sqrt(1 - x^2), 0, 1)', Math.PI / 4);
  near(['F(x) = -ln(|cos(x)|)', "F'(0.6) - tan(0.6)"], 0);
  const p = shape('parts(x, sin(x), 0, π/2)'); close([p.under, p.left], [1, Math.PI / 2 - 1], 'two parts');
  close(shape('parts(ln(x), x, 1, e)').left, 1, 'the logarithm'); const q = shape('parts(x, x^3, 0, 1)'); close(q.left / q.under, 3, 'k times larger');
  near(['F(x) = exp(x) (sin(x) - cos(x))/2', "F'(0.7) - exp(0.7) sin(0.7)"], 0);
  close(shape('gap(x, x^2/2, 0, 2)').value, 2 / 3, 'the leaf'); assert.ok(shape('gap(x, x^2/2, 0, 3)').value > 2 / 3);
  const L = value('integral(sqrt(1 + cos(x)^2), 0, π)'), wave = (n) => shape(`broken(sin(x), 0, π, ${n})`).length;
  assert.ok(wave(1) < wave(2) && wave(2) < wave(15) && wave(15) < L && L - wave(15) < 0.003);
  close(shape('revolve(sqrt(1 - x^2), -1, 1, 60)').sum, 4.189, 'the ball', 1e-3); close(shape('revolve(sqrt(x), 0, 2, 30)').value, 2 * Math.PI, 'the bowl');
  for (const b of [4, 12]) close(shape(`revolve(1/x, 1, ${b}, 60)`).value, Math.PI * (1 - 1 / b), 'the horn');
  near('integral(1/x, 1, 20)', 3, 5e-3); near('integral(1/sqrt(x), 0.09, 1)', 2 - 2 * 0.3); near('integral(exp(-x), 1, 40)', 1 / Math.E);
});

test('series: numbers from the lessons', () => {
  const near = (row, v, eps) => close(value(...[row].flat()), v, `${row}`, eps), sums = (row) => last(row).shape.terms;
  close(sums('partial(0.5^(n-1), 20)').at(-1), 2, 'a geometric series', 1e-5); near('27 sum(0.01^n, 1, 9)', 3 / 11);
  assert.ok(value('sum(1/n, 1, 2000)') > 8 && value('sum(1/n, 1, 2000)') < 8.5);
  assert.ok(Math.log(272e6) + 0.5772156649 < 20 && Math.log(273e6) + 0.5772156649 > 20); // the harmonic series passes 20
  for (const n of [5, 60]) assert.ok(value(`sum(1/n, 1, ${n})`) > Math.log(n));
  const jumps = sums('partial((-1)^(n+1)/n, 40)'); jumps.forEach((s, k) => assert.ok(Math.abs(s - Math.LN2) < 1 / (k + 2)));
  close(sums('partial(1/(4n-3) + 1/(4n-1) - 1/(2n), 1500)').at(-1), 1.5 * Math.LN2, 'another order', 1e-3);
  assert.ok(value('sum(1/n^2, 2, 20)') < value('integral(1/x^2, 1, 20)')); near('sum(n 0.5^n, 1, 60)', 2);
  near('sum(1/factorial(n), 0, 7)', 2.71825, 5e-6); assert.ok(Math.E - value('sum(1/factorial(n), 0, 7)') < 0.000075);
  const sine = (N) => value(`sum((-1)^n 3^(2n + 1)/factorial(2n + 1), 0, ${N})`) - Math.sin(3); assert.ok(Math.abs(sine(5)) < 0.001 && Math.abs(sine(4)) > 0.001);
  for (const x of [-1, 0.3, 2]) near(`${x}^3 - 2*(${x}) + 5 - (4 + (${x} - 1) + 3(${x} - 1)^2 + (${x} - 1)^3)`.replace('-1^3', '(-1)^3'), 0);
  near('sum((-1)^n/(factorial(n) (2n + 1)), 0, 5)', 0.7467, 1e-4); near('integral(exp(-x^2), 0, 1)', 0.7468, 1e-4);
  const hill = (x) => value(`sum((-1)^n (${x})^(2n), 0, 25)`) - 1 / (1 + x * x); assert.ok(Math.abs(hill(0.7)) < 1e-6 && Math.abs(hill(1.3)) > 100);
  assert.ok(scene(['sum(1/n, 1, 1e9)']).items[0].error);
});

test('equations: known solutions, blow-up, the Euler method', () => {
  const xs = [-1, 0, 0.5, 2];
  close(solve((x, y) => y, [0, 1], xs), xs.map(Math.exp), 'y = e^x'); close(solve((x, y) => 2 * x * y, [0, 1], xs), xs.map((x) => Math.exp(x * x)), 'separation', 1e-5);
  close(solve((x, y) => -0.5 * (y - 1), [0, 3], xs), xs.map((x) => 1 + 2 * Math.exp(-x / 2)), 'cooling');
  const burst = solve((x, y) => y * y, [0, 1], [0.5, 1.5]); close(burst[0], 2, 'before the pole', 1e-5); assert.ok(Number.isNaN(burst[1]));
  close(euler((x, y) => y, [0, 1], 0.5, 4).at(-1), [2, 5.0625], 'four steps'); close(euler((x, y) => y, [0, 1], 1 / 60, 60).at(-1)[1], (1 + 1 / 60) ** 60, 'a deposit');
  close(value('T(t) = 20 + 70*2^(-t/10)', 'T(20)'), 37.5, 'coffee'); close(value('T(t) = 20 + 70*2^(-t/10)', 'T(10)'), 55, 'coffee');
});

test('scenes of the examples open too', () => { for (const e of EXAMPLES) testScene({ title: e.title, scene: e }); });

test('the window of a limit', () => {
  const fits = (row) => last(row).shape.fits;
  assert.deepEqual(['box(x^2, 2, 4, 1, 0.236)', 'box(x^2, 2, 4, 1, 0.24)', 'box(x^2/2, 2, 2, 0.8, 0.8)', 'box(sin(x)/x, 0, 1, 0.1, 0.5)'].map(fits), [true, false, false, true]);
  for (const d of [1, 0.1, 0.01, 1e-3]) assert.equal(fits(`box(sin(1/x), 0, 0, 0.5, ${d})`), false);
  assert.ok(scene(['box(x, 0, 0, 0, 1)']).items[0].error && scene(['mark(sin(x)/x, 0)']).items[0].error);
});

test('a jump tears the graph, a steep piece does not', () => {
  const gap = (f, a, b) => torn(f, a, f(a), b, f(b));
  assert.deepEqual([gap((x) => 1 / x, -0.01, 0.013), gap(Math.floor, 0.99, 1.01), gap((x) => (x < 1 ? x * x : 3 - x), 0.99, 1.02)], [true, true, true]);
  assert.deepEqual([gap(Math.exp, 9, 9.02), gap((x) => Math.tanh(1000 * x), -0.01, 0.01), gap(Math.cbrt, -0.01, 0.012)], [false, false, false]);
});

test('y may be stretched against x', () => {
  const plane = new Plane({ getContext: () => ({}) });
  Object.assign(plane, { w: 400, h: 200, view: { x: 10, y: 1, scale: 0.1, tall: 10 } });
  assert.deepEqual(plane.px([20, 2]), [300, 0]); close(plane.at(300, 0), [20, 2], 'back');
});

test('claims made in the lessons', () => {
  close(value(HILL, 'integral(f, 0, 6)'), 0, 'the pink part eats the blue one'); close(value(HILL, 'integral(f, 0, 4)'), 8 / 3, 'the hill');
  close(value(HILL, "f'(2)"), 0, 'f is highest at 2'); close(value(HILL, 'f(4)'), 0, 'S stops at 4');
  close(value(HILL, 'integral(f, 1, 1.8)/0.8'), 0.897, 'the strip', 1e-3);
  const gap = value(HILL, 'integral(f, 1, 1.01)/0.01 - f(1)');
  assert.ok(gap > 0.001 && gap < 0.01);
  for (const x of [0.5, 2, 5]) close(value(HILL, 'S(x) = integral(f, 0, x)', `S'(${x})`), value(HILL, `f(${x})`), 'the fundamental theorem');
  close(value('integral(x^2 - 2x, 0, 3)'), 0, 'the task');
  assert.ok(scene(['integral(1/x^2, -1, 1)']).items[0].error);
});

test('integrals: known values, ends without a value, divergence', () => {
  for (const [f, a, b, v] of [[Math.sin, 0, Math.PI, 2], [(x) => Math.exp(-x * x), 0, 10, Math.sqrt(Math.PI) / 2], [Math.floor, 0, 3, 3], [(x) => x, 2, 0, -2], [(x) => Math.sin(x) / x, 0, 1, 0.946083070367183]]) close(integral(f, a, b), v, `${f}`, 1e-9);
  close(integral((x) => 1 / Math.sqrt(x), 0, 1), 2, 'a vertical asymptote with a finite area');
  assert.ok(Number.isNaN(integral((x) => 1 / x, 0, 1)) && Number.isNaN(integral((x) => 1 / x, -1, 2)));
  const xs = Array.from({ length: 41 }, (_, k) => -2 + k / 10);
  for (const a of [-3, 0, 0.05, 5]) accumulate(Math.cos, a, xs).forEach((y, k) => close(y, Math.sin(xs[k]) - Math.sin(a), `from ${a}`));
});

test('there is no tangent at a corner, and steep smooth graphs have one', () => {
  assert.throws(() => slopeAt(Math.abs, 0));
  assert.throws(() => slopeAt((x) => Math.abs(x * x - 1), 1));
  close(slopeAt((x) => x ** 3 - 5 * x * x, 100), 29000, 'steep'); close(slopeAt((x) => Math.sin(30 * x), 1), 30 * Math.cos(30), 'fast', 1e-4); close(slopeAt(Math.abs, 1e-2), 1, 'next to a corner');
});

test('cells of the map do not overlap and fit into the picture', () => {
  const plan = [5, 5, 4, 4, 4, 5];
  for (const rows of [[1], [5], plan, [60], [4, 5, 4, 4, 4, 4, 6, 6, 7, 5, 6, 5], [1, 59]]) {
    const { points, side, tops } = layout(rows);
    assert.equal(points.length, rows.reduce((a, b) => a + b, 0));
    points.forEach((p, i) => {
      assert.ok(Math.max(...p.map(Math.abs)) + side / 2 < 255, `${rows}`);
      points.slice(0, i).forEach((q) => assert.ok(Math.max(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1])) > side - 1e-6, `${rows}`));
    });
    assert.ok(side >= 34 && tops.every((t) => t[1] > -250), `${rows}: ${side}`);
    const lessons = rows.flatMap((n, s) => Array.from({ length: n }, (_, k) => ({ id: `l${s}-${k}`, title: 'x', stage: `${s}` })));
    assert.ok(!/NaN|undefined/.test(drawMap({ lessons, isDone: () => false, here: null, t: { lesson: String, mapLabel: '' } })));
  }
});
