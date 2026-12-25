// The roadmap: a graph over columns, as in the first estimate of an area. A section is a column, a lesson is a cell of it,
// and the cells of finished lessons fill with blue, so the area under the curve accumulates while the reader goes on.

/** Cells in a square from -250 to 250: centers of the lessons, the side of a cell, tops of the columns, the base line.
 *  rows: how many lessons each section has. A section too long for one column takes several. */
export function layout(rows) {
  const cap = Math.max(6, Math.ceil(Math.sqrt(rows.reduce((a, b) => a + b, 0))));
  const columns = rows.flatMap((n) => { const parts = Math.ceil(n / cap); return Array.from({ length: parts }, (_, k) => Math.floor((n + k) / parts)); });
  const tallest = Math.max(...columns), side = Math.min(110, 450 / columns.length, 430 / tallest);
  const left = (-columns.length * side) / 2, base = (tallest * side) / 2 + 8;
  const x = (i) => left + (i + 0.5) * side;
  return {
    side, base, left,
    points: columns.flatMap((n, i) => Array.from({ length: n }, (_, j) => [x(i), base - (j + 0.5) * side])),
    tops: columns.map((n, i) => [x(i), base - n * side]),
  };
}

/** A smooth curve through the tops of the columns, from the left edge of the first one to the right edge of the last. */
function curve(tops, side) {
  const y = (i) => tops[Math.max(0, Math.min(tops.length - 1, i))][1], slope = (i) => ((y(i + 1) - y(i)) * (y(i) - y(i - 1)) > 0 ? (y(i + 1) - y(i - 1)) / 2 : 0); // level at tops and plateaus, so the curve does not rise above the columns
  const all = [[tops[0][0] - side / 2, y(0), 0], ...tops.map(([x, top], i) => [x, top, slope(i)]), [tops.at(-1)[0] + side / 2, y(tops.length - 1), 0]];
  const n = (v) => v.toFixed(1);
  return all.slice(1).reduce((path, [x, top, k], i) => {
    const [x0, y0, k0] = all[i], step = (x - x0) / 3;
    return `${path} C ${n(x0 + step)} ${n(y0 + (k0 * step) / side)} ${n(x - step)} ${n(top - (k * step) / side)} ${n(x)} ${n(top)}`;
  }, `M ${n(all[0][0])} ${n(all[0][1])}`);
}

/**
 * Markup of the map. The shell expects links a.node with data-k, the number of the lesson from zero.
 * lessons: [{ id, title, stage }]; isDone(id); here: id of the lesson where the reader stopped, or null; dark: theme; t: texts.
 */
export function drawMap({ lessons, isDone, here, t }) {
  const rows = [...new Set(lessons.map((l) => l.stage))].map((s) => lessons.filter((l) => l.stage === s).length);
  const { points, tops, side, base, left } = layout(rows), a = side - 5, x0 = left - 14;
  const axes = `<path class="axis" d="M ${x0 - 8} ${base} H ${(-left + 24).toFixed(1)} M ${x0} ${base + 8} V ${(Math.min(...tops.map((p) => p[1])) - 24).toFixed(1)}"/>`;
  const nodes = lessons.map((l, k) => {
    const [x, y] = points[k], state = [l.id === here && 'here', isDone(l.id) && 'done'].filter(Boolean).join(' ');
    const label = `${t.lesson(k + 1)}: ${l.title}${isDone(l.id) ? `, ${t.done}` : ''}${l.id === here ? `, ${t.here}` : ''}`;
    return `<a class="node ${state}" href="#lesson/${l.id}" data-k="${k}" aria-label="${label}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect x="${(-a / 2).toFixed(1)}" y="${(-a / 2).toFixed(1)}" width="${a.toFixed(1)}" height="${a.toFixed(1)}" rx="3"/><text style="font-size: ${(0.42 * side).toFixed(1)}px">${k + 1}</text></a>`;
  }).join('');
  return `<svg viewBox="-260 -260 520 520" role="group" aria-label="${t.mapLabel}">${axes}${nodes}<path class="graph" d="${curve(tops, side)}"/></svg>`;
}
