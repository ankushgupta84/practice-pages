// "Large picture with a missing piece" puzzles. A design is a stack of coloured layers on a 300x200 canvas.
'use strict';
const W = 300, H = 200, PW = 100, PH = 70;

/*SHARED*/
const inside = (l, x, y) => {
  if (l.t === 'rect') return x >= l.x && x < l.x + l.w && y >= l.y && y < l.y + l.h;
  if (l.t === 'ellipse') return ((x - l.x) / l.rx) ** 2 + ((y - l.y) / l.ry) ** 2 < 1;
  let hit = false;
  for (let i = 0, j = l.pts.length - 1; i < l.pts.length; j = i++) {
    const [xi, yi] = l.pts[i], [xj, yj] = l.pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
};
const topLayer = (layers, x, y) => layers.findLastIndex(l => inside(l, x, y));
const colorAt = (layers, x, y) => layers[topLayer(layers, x, y)].fill;

// Colour of piece `o` at offset (dx, dy) from its top-left corner.
const pieceAt = (layers, o, dx, dy) => {
  const c = colorAt(layers, o.x + (o.fx ? PW - dx : dx), o.y + (o.fy ? PH - dy : dy));
  return o.swap && o.swap.includes(c) ? o.swap.find(s => s !== c) : c;
};

/*END*/

const STEP = 4, OFF = 2;
function difference(layers, p, q) {
  let bad = 0, n = 0;
  for (let x = OFF; x < PW; x += STEP) for (let y = OFF; y < PH; y += STEP) { n++; if (pieceAt(layers, p, x, y) !== pieceAt(layers, q, x, y)) bad++; }
  return bad / n;
}
// Share of the hole's border where the piece joins up with the picture around it.
function joins(layers, hole, o) {
  let ok = 0, n = 0;
  const check = (dx, dy, ox, oy) => { n++; if (pieceAt(layers, o, dx, dy) === colorAt(layers, hole.x + ox, hole.y + oy)) ok++; };
  for (let x = OFF; x < PW; x += STEP) { check(x, 1, x, -1); check(x, PH - 1, x, PH + 1); }
  for (let y = OFF; y < PH; y += STEP) { check(1, y, -1, y); check(PW - 1, y, PW + 1, y); }
  return ok / n;
}

const rect = (x, y, w, h, fill) => ({ t: 'rect', x, y, w, h, fill });
const oval = (rx, ry, fill) => ({ t: 'ellipse', x: W / 2, y: H / 2, rx, ry, fill });
const poly = (pts, fill) => ({ t: 'poly', pts, fill });
const diamond = (rx, ry, fill) => poly([[150, 100 - ry], [150 + rx, 100], [150, 100 + ry], [150 - rx, 100]], fill);
const box = (rx, ry, fill) => rect(150 - rx, 100 - ry, 2 * rx, 2 * ry, fill);

const DESIGNS = [
  (r, [a, b, c]) => { const m = r.pick([oval, diamond, box]), n = r.pick([oval, diamond, box]); return [rect(0, 0, W, H, a), m(120, 80, b), n(60, 42, c)]; },
  (r, [a, b, c]) => { const n = r.pick([4, 5]), h = H / n, v = 30 + 10 * r.int(3); return [...Array.from({ length: n }, (_, i) => rect(0, i * h, W, h, i % 2 ? a : b)), rect(150 - v, 0, 2 * v, H, c)]; },
  (r, [a, b, c]) => { const w = r.pick([50, 60]), s = r.pick([1, -1]), cols = r.pick([[a, b], [a, b, c]]); return [rect(0, 0, W, H, a), ...Array.from({ length: 12 }, (_, i) => { const x = -200 + i * w, k = s > 0 ? [[x, H], [x + w, H], [x + w + H, 0], [x + H, 0]] : [[x, 0], [x + w, 0], [x + w + H, H], [x + H, H]]; return poly(k, cols[i % cols.length]); })]; },
  (r, [a, b, c]) => [rect(0, 0, 150, 100, a), rect(150, 0, 150, 100, b), rect(0, 100, 150, 100, b), rect(150, 100, 150, 100, a), r.pick([oval, diamond, box])(80, 60, c)],
  (r, [a, b]) => { const x = 70 + 10 * r.int(5), y = 50 + 10 * r.int(4); return [rect(0, 0, 150, H, a), rect(150, 0, 150, H, b), poly([[150, 100 - y], [150 - x, 100], [150, 100 + y]], b), poly([[150, 100 - y], [150 + x, 100], [150, 100 + y]], a)]; },
];

function makeDesign(r) {
  const colors = r.shuffle(['white', 'blue', 'yellow']), layers = r.pick(DESIGNS)(r, colors);
  const hole = { x: 20 + 10 * r.int(17), y: 15 + 5 * r.int(21) };
  const visible = new Set();
  for (let x = OFF; x < W; x += STEP) for (let y = OFF; y < H; y += STEP) {
    if (x < hole.x || x >= hole.x + PW || y < hole.y || y >= hole.y + PH) visible.add(topLayer(layers, x, y));
  }
  const answer = { x: hole.x, y: hole.y }, shown = new Set();
  for (let x = OFF; x < PW; x += STEP) for (let y = OFF; y < PH; y += STEP) shown.add(topLayer(layers, hole.x + x, hole.y + y));
  if (joins(layers, hole, answer) < 0.9 || shown.size < 2 || [...shown].some(i => !visible.has(i))) return null;
  const pool = [{ fx: 1 }, { fy: 1 }, { fx: 1, fy: 1 }, { swap: [colors[0], colors[1]] }, { swap: [colors[1], colors[2]] }].map(m => ({ ...answer, ...m }));
  for (let i = 0; i < 40; i++) pool.push({ x: 10 * r.int(21), y: 5 * r.int(27) });
  const wrong = [];
  for (const o of [...r.shuffle(pool.slice(0, 5)), ...pool.slice(5)]) {
    if (wrong.length < 4 && joins(layers, hole, o) < 0.8 && [answer, ...wrong].every(q => difference(layers, o, q) > 0.12)) wrong.push(o);
  }
  return wrong.length < 4 ? null : { stem: { design: layers, hole }, answer, distractors: wrong };
}

// Smallest difference between two pieces when one may slide over the other: the same stripes moved along a little look alike.
const DX = 10, COLS = PW / DX, ROWS = PH / DX;
const grid = (layers, p) => Array.from({ length: COLS * ROWS * 4 }, (_, i) => pieceAt(layers, p, (i % (COLS * 2) + .5) * DX / 2, (Math.floor(i / (COLS * 2)) + .5) * DX / 2));
function slidDifference(layers, p, q) {
  const a = grid(layers, p), b = grid(layers, q), w = COLS * 2, h = ROWS * 2;
  // With three colors a big slide puts another color in the middle, which is easy to see; with two it is not.
  const far = new Set([...a, ...b]).size > 2 ? 6 : w / 2;
  let least = 1;
  for (let sx = -far; sx <= far; sx++) for (let sy = -4; sy <= 4; sy += 2) {
    let bad = 0, n = 0;
    for (let y = Math.max(0, sy); y < Math.min(h, h + sy); y++) for (let x = Math.max(0, sx); x < Math.min(w, w + sx); x++) { n++; if (a[y * w + x] !== b[(y - sy) * w + x - sx]) bad++; }
    least = Math.min(least, bad / n);
  }
  return least;
}
module.exports = { makeDesign, joins, difference, slidDifference };
