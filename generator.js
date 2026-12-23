// Builds original nonverbal puzzles. Deterministic: same seed, same puzzles.
'use strict';
const { makeDesign } = require('./design');
const { clarify } = require('./clarify');

const FILLS = ['white', 'blue', 'yellow', 'half', 'duo'];
const SEGMENTS = 13; // 4 sides, 4 half-diagonals, 4 half-midlines, centre ring
const BASE = { shape: 'circle', fill: 'white', size: 3, rot: 0, inner: 'none', count: 1 };
const NAMES = { shape: 'shape', fill: 'color', size: 'size', rot: 'direction', inner: 'mark inside', count: 'number of shapes' };

function rng(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = n => Math.floor(next() * n);
  const shuffle = list => {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) { const j = int(i + 1); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  };
  return { int, shuffle, pick: list => list[int(list.length)], take: (list, n) => shuffle(list).slice(0, n) };
}

const key = value => JSON.stringify(value);

// Picks attributes that can be drawn together: several small copies leave no room for size or inner marks.
function pickAttrs(r, n, allowed) {
  for (;;) {
    const attrs = r.take(allowed, n);
    if (!(attrs.includes('count') && (attrs.includes('size') || attrs.includes('inner')))) return attrs;
  }
}

// Only shapes that look different at every angle may rotate.
function domains(attrs, pool) {
  return {
    shape: attrs.includes('rot') ? pool.directional : pool.plain,
    fill: FILLS, size: [1, 2, 3], rot: [0, 90, 180, 270], inner: ['none', 'ring', 'box', 'cross'], count: [1, 2, 3, 4],
  };
}

function baseCell(r, dom) {
  return { ...BASE, shape: r.pick(dom.shape), fill: r.pick(FILLS) };
}

// Wrong answers built from the puzzle's own values; those closest to the answer come first.
function cellDistractors(r, answer, attrs, dom) {
  let combos = [answer];
  for (const a of attrs) combos = combos.flatMap(c => dom[a].map(v => ({ ...c, [a]: v })));
  const diff = c => attrs.filter(a => c[a] !== answer[a]).length;
  const ranked = r.shuffle(combos.filter(c => diff(c) > 0)).sort((x, y) => diff(x) - diff(y));
  const near = ranked.filter(c => diff(c) === 1).slice(0, 3);
  return [...near, ...ranked.filter(c => !near.includes(c))].slice(0, 4);
}

function pattern(r, d, pool) {
  if (d === 1 || (d === 2 && r.int(2))) {
    const p = makeDesign(r);
    return p && { ...p, hint: 'Look at the lines and colors that touch the gap. Which piece joins up with them?', why: 'The lines and colors carry on through this piece.' };
  }
  const n = [2, 3, 4][d - 1], w = 8, h = 5;
  const tiles = r.take(pool.plain, Math.min(n, 3)).map(shape => ({ shape, fill: r.pick(FILLS) }));
  while (tiles.length < n) {
    const t = { shape: r.pick(pool.plain), fill: r.pick(FILLS) };
    if (!tiles.some(x => key(x) === key(t))) tiles.push(t);
  }
  const b = 1 + r.int(n - 1);
  const at = (x, y) => tiles[(x + b * y) % n];
  const hx = 1 + r.int(w - 3), hy = 1 + r.int(h - 3);
  const piece = (dx, dy) => [at(hx + dx, hy + dy), at(hx + dx + 1, hy + dy), at(hx + dx, hy + dy + 1), at(hx + dx + 1, hy + dy + 1)];
  const answer = piece(0, 0);
  const wrong = new Map();
  const add = p => { if (key(p) !== key(answer)) wrong.set(key(p), p); };
  for (let s = 1; s < n; s++) add(piece(s, 0));
  while (wrong.size < 8) add(answer.map(c => (r.int(2) ? c : r.pick(tiles))).map((c, i, all) => (r.int(6) ? c : { ...all[i], fill: r.pick(FILLS) })));
  const cells = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    cells.push(x >= hx && x < hx + 2 && y >= hy && y < hy + 2 ? null : at(x, y));
  }
  return {
    stem: { w, h, cells }, answer, distractors: [...wrong.values()].slice(0, 4),
    hint: 'Follow one row with your finger. What repeats?',
    why: `The same ${n} pictures repeat in order along every row, so this piece keeps the pattern going.`,
  };
}

const RULES = { row: (x, y) => y, col: x => x, diag1: (x, y) => (x + y) % 3, diag2: (x, y) => (x + 2 * y) % 3 };
const RULE_TEXT = { row: 'stays the same across each row', col: 'stays the same down each column', diag1: 'shows all three kinds in every row and column', diag2: 'shows all three kinds in every row and column' };

function matrix(r, d, pool) {
  const attrs = pickAttrs(r, d === 3 ? 3 : 2, d === 1 ? ['shape', 'fill', 'count'] : ['shape', 'fill', 'size', 'rot', 'inner', 'count']);
  const rules = d === 1 ? r.shuffle(['row', 'col'])
    : d === 2 ? r.shuffle([r.pick(['row', 'col']), r.pick(['diag1', 'diag2'])])
    : r.shuffle(['diag1', 'diag2', r.pick(['row', 'col'])]);
  const dom = domains(attrs, pool), base = baseCell(r, dom), vals = {};
  attrs.forEach(a => { vals[a] = r.take(dom[a], 3); if (a === 'count') vals[a].sort(); });
  const at = (x, y) => attrs.reduce((c, a, i) => ({ ...c, [a]: vals[a][RULES[rules[i]](x, y)] }), base);
  const cells = Array.from({ length: 9 }, (_, i) => (i === 8 ? null : at(i % 3, Math.floor(i / 3))));
  const answer = at(2, 2);
  return {
    stem: { w: 3, h: 3, cells }, answer, distractors: cellDistractors(r, answer, attrs, vals),
    hint: 'Look across each row, then down each column. What changes and what stays the same?',
    why: attrs.map((a, i) => `The ${NAMES[a]} ${RULE_TEXT[rules[i]]}.`).join(' '),
  };
}

// Top row shows a change; the bottom row makes the same change. Two pictures per row, or three.
function rowsPuzzle(r, d, pool, w) {
  const attrs = pickAttrs(r, [2, 3, 4][d - 1], ['shape', 'fill', 'size', 'rot', 'inner', 'count']);
  const changes = attrs.slice(0, d === 1 ? 1 : 2), differs = attrs.slice(changes.length);
  const dom = domains(attrs, pool), base = baseCell(r, dom), vals = {};
  for (const a of attrs) {
    vals[a] = r.take(dom[a], 3);
    if (w === 3 && changes.includes(a) && ['size', 'count'].includes(a)) vals[a] = r.pick([[1, 2, 3], [3, 2, 1]]);
    if (w === 3 && changes.includes(a) && a === 'rot') { const s = r.pick([0, 90, 180, 270]), t = r.pick([90, 270]); vals[a] = [s, (s + t) % 360, (s + 2 * t) % 360]; }
  }
  const at = (x, y) => attrs.reduce((c, a) => ({ ...c, [a]: vals[a][changes.includes(a) ? x : y] }), base);
  const cells = Array.from({ length: 2 * w }, (_, i) => (i === 2 * w - 1 ? null : at(i % w, Math.floor(i / w))));
  const answer = at(w - 1, 1);
  return {
    stem: { w, h: 2, cells }, answer, distractors: cellDistractors(r, answer, attrs, vals),
    hint: 'What changes as you go across the top row? Make the same change on the bottom.',
    why: `Going across the top, the ${changes.map(a => NAMES[a]).join(' and the ')} changed. The bottom row changes the same way.`,
  };
}
const analogy = (r, d, pool) => rowsPuzzle(r, d, pool, 2);
const series = (r, d, pool) => rowsPuzzle(r, d, pool, 3);

const union = (a, b) => [...new Set([...a, ...b])].sort((x, y) => x - y);
const xor = (a, b) => union(a.filter(s => !b.includes(s)), b.filter(s => !a.includes(s)));

function combine(r, d) {
  const cancel = d === 3, rows = d === 1 ? 2 : 3, all = [...Array(SEGMENTS).keys()];
  const makeRow = () => {
    const picks = r.shuffle(all), n = d === 1 ? 2 : 3, sort = l => [...l].sort((x, y) => x - y);
    const a = sort(picks.slice(0, n));
    const b = sort(cancel ? [picks[0], ...picks.slice(n, n + 2)] : picks.slice(n, 2 * n));
    return [a, b, cancel ? xor(a, b) : union(a, b)];
  };
  const grid = Array.from({ length: rows }, makeRow);
  const [a, b, answer] = grid[rows - 1];
  const wrong = new Map();
  const add = s => { if (s.length && key(s) !== key(answer)) wrong.set(key(s), s); };
  if (cancel) add(union(a, b));
  const without = r.pick(answer), extra = r.pick(all.filter(s => !answer.includes(s)));
  add(answer.filter(s => s !== without));
  add(union(answer.filter(s => s !== without), [extra]));
  add(union(answer, [extra]));
  add(a);
  add(b);
  const cells = grid.flat().map((segs, i) => (i === rows * 3 - 1 ? null : segs));
  return {
    stem: { w: 3, h: rows, cells }, answer, distractors: [...wrong.values()].slice(0, 4),
    hint: cancel ? 'Slide the first picture on top of the second. Watch the lines they share.' : 'Slide the first picture on top of the second. What do you see?',
    why: cancel ? 'Put the first two pictures together. Lines that are in both disappear.' : 'Put the first two pictures together to make the third.',
  };
}

const MAKERS = { pattern, matrix, analogy, series, combine };

function make(r, type, d, pool, seen) {
  for (let tries = 0; tries < 5000; tries++) {
    const p = MAKERS[type](r, d, pool);
    if (!p) continue;
    const id = type + key(p.stem);
    if (p.distractors.length < 4 || seen.has(id)) continue;
    seen.add(id);
    return { type, d, ...p };
  }
  throw new Error(`Could not build a new ${type} puzzle at level ${d}`);
}

function place(p, slot, clearly) {
  const { answer, distractors, ...rest } = p;
  const options = [...distractors];
  options.splice(slot, 0, answer);
  const p1 = { ...rest, options, correct: slot };
  return !clearly ? p1 : clarify(p1, rng([...key(p1)].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7))); // its own random numbers, so the puzzles that follow stay the same
}

// A puzzle in its final form. `strict` pages leave out puzzles with marks too small to see, and any that clarify.js has made equal to one shown before.
function fresh(r, type, d, pool, book, slot, { clearly, strict, noFine = strict }) {
  for (;;) {
    const p = make(r, type, d, pool, book.made);
    if (noFine && tooFine(p)) continue;
    const done = place(p, slot, clearly), id = type + key(done.stem);
    if (strict && book.shown.has(id)) continue;
    book.shown.add(id);
    return done;
  }
}

// Easy to hard, as in the real test: big pictures first, then small grids, then 3x3 grids and combining.
const PHASES = [
  [0.3, ['pattern', 'analogy', 'pattern', 'matrix']],
  [0.65, ['analogy', 'series', 'matrix', 'pattern']],
  [1, ['matrix', 'combine', 'series', 'combine', 'analogy']],
];

function buildSet(r, spec, pool, book, how) {
  const slots = [], puzzles = [], [lo, hi] = spec.levels;
  while (slots.length < spec.count) slots.push(...r.shuffle([0, 1, 2, 3, 4]));
  for (let i = 0; i < spec.count; i++) {
    const t = i / spec.count, order = PHASES.find(p => t < p[0])[1];
    let type = order[i % order.length];
    if (i && type === puzzles[i - 1].type) type = order[(i + 1) % order.length];
    puzzles.push(fresh(r, type, lo + Math.floor(t * (hi - lo + 1)), pool, book, slots[i], how));
  }
  const samples = ['pattern', 'analogy', 'matrix'].map((t, i) => fresh(r, t, 1, pool, book, [2, 0, 3][i], how));
  return { minutes: spec.minutes, look: spec.look, samples, puzzles };
}

const BANDS = {
  '1-2': { count: 40, minutes: 30, look: 'nv', levels: [1, 2] },
  '3-5': { count: 40, minutes: 30, look: 'nv', levels: [1, 3] },
  '6-7': { count: 48, minutes: 30, look: 'nnat', levels: [1, 3] },
};

// `book` carries puzzle ids between versions so nothing repeats: { made, shown }, before and after clarify.js.
// `clearly` replaces answers that look too much alike (see clarify.js).
// `strict` is for pages made after the first seven, which were published before those rules (see fresh).
function buildVersion(seed, pool, book, clearly = true, strict = false) {
  const r = rng(seed);
  return Object.fromEntries(Object.entries(BANDS).map(([band, spec]) => [band, buildSet(r, spec, pool, book, { clearly, strict })]));
}

// More puzzles of every type at every level, for a page to choose from.
const EXTRA = 8;
// Marks inside shapes of changing size are too small to see well.
const tooFine = p => !p.stem.design && ['matrix', 'analogy', 'series'].includes(p.type) && ['size', 'inner'].every(a => new Set(p.stem.cells.filter(Boolean).map(c => c[a])).size > 1);
function buildExtra(seed, pool, book, strict = false) {
  const r = rng(seed), out = [];
  for (const type of Object.keys(MAKERS)) for (const d of [1, 2, 3]) {
    const slots = [...r.shuffle([0, 1, 2, 3, 4]), ...r.shuffle([0, 1, 2, 3, 4])];
    for (let k = 0; k < EXTRA; k++) out.push(fresh(r, type, d, pool, book, slots[k], { clearly: true, strict, noFine: true }));
  }
  return out;
}

module.exports = { buildVersion, buildExtra, BANDS, key };
