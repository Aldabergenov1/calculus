// The roadmap: a parabola that nobody draws, it appears as the envelope of its tangents. A lesson is a point of contact. The chosen one shows
// its tangent, and the area to the left of it is filled: slope and area, the two halves of the course.
import { glide, mix, nodes, number, path, radius, slide } from '../site/picture.js';

const WIDTH = 620, HEIGHT = 560, A = 284, B = 372, FLOOR = 470; // the parabola y = x² for x from -1 to 1 in the units of the picture
const at = (x) => [WIDTH / 2 + A * x, FLOOR - B * x * x], steep = (x) => 2 * B * x / A;

/** Points of contact for n lessons, equally spaced along the curve, places of the circles and their radius. Many lessons stand in two rows. */
export function layout(n) {
  const N = 2000, length = [0], x = (i) => -1 + 2 * i / N;
  for (let i = 1; i <= N; i++) { const [p, q] = [at(x(i - 1)), at(x(i))]; length.push(length[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1])); }
  const contacts = Array.from({ length: n }, (_, k) => x(length.findIndex((l) => l >= length[N] * (k + 0.4) / (n - 0.2))));
  return [1, 2].map((rows) => {
    const points = contacts.map((c, k) => { const m = steep(c), d = Math.hypot(1, m), off = (k % rows - (rows - 1) / 2) * 29, p = at(c); return [p[0] - off * m / d, p[1] - off / d]; });
    return { contacts, points, size: radius(points, 13.5) };
  }).reduce((a, b) => (b.size > a.size + 1 ? b : a));
}

/** The part of the tangent at x that is inside the picture. */
function tangent(x) {
  const [px, py] = at(x), m = steep(x), xs = [0, WIDTH];
  if (Math.abs(m) > 0.05) { const cross = [0, HEIGHT].map((y) => px - (y - py) / m).sort((a, b) => a - b); xs[0] = Math.max(0, cross[0]); xs[1] = Math.min(WIDTH, cross[1]); }
  return xs.map((v) => [v, py - m * (v - px)]);
}

/**
 * Markup of the map. The shell expects links a.node with data-k, the number of the lesson from zero.
 * lessons: [{ id, title, stage }]; isDone(id); here: id of the lesson where the reader stopped, or null; dark: theme; phone: a narrow screen; t: texts.
 */
export function drawMap(props) {
  const { contacts, points, size } = layout(props.lessons.length);
  const own = contacts.map((x) => path(tangent(x))).join(''), between = contacts.slice(1).flatMap((x, i) => [0.25, 0.5, 0.75].map((s) => path(tangent(mix(contacts[i], x, s))))).join('');
  return `<svg viewBox="0 0 ${WIDTH} ${HEIGHT}" role="group" aria-label="${props.t.mapLabel}"><path class="area"/><path class="web faint" d="${between}"/><path class="web" d="${own}"/><path class="tangent"/>${nodes(props, points, size)}</svg>`;
}

/** Makes the map answer to the hand, see showPicture in site/site.js. */
export function liveMap(svg, { lessons, pick, note, t }) {
  const { contacts, points } = layout(lessons.length), line = svg.querySelector('.tangent'), area = svg.querySelector('.area');
  const move = glide(svg, contacts[0], (x) => {
    line.setAttribute('d', path(tangent(x)));
    area.setAttribute('d', path([...Array.from({ length: 80 }, (_, i) => at(mix(-1, x, i / 79))), [at(x)[0], HEIGHT], [at(-1)[0], HEIGHT]], true));
  });
  slide(svg, () => points, pick);
  return (k) => { move(contacts[k]); note(t.slopeHere(number(2 * contacts[k], 2, t.locale))); };
}
