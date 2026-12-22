// Makes a finished puzzle easy to see: a child should get it wrong because of the rule, never because two pictures look alike.
// The rule, the order and the place of the right answer stay the same, so saved answers on published pages remain valid.
'use strict';
const { joins, difference, slidDifference } = require('./design');

const ALIKE = { // pairs that are hard to tell apart when small
  shape: ['circle hexagon', 'circle pentagon', 'hexagon pentagon', 'hexagon square', 'hexagon diamond', 'pentagon square', 'pentagon trapezoid', 'pentagon triangle', 'trapezoid triangle', 'trapezoid square', 'square diamond',
    'drop heart', 'drop circle', 'semi trapezoid', 'semi circle', 'arrow flag'],
  fill: ['half duo'],
};
const SPARE = { plain: ['circle', 'star', 'triangle', 'plus', 'square', 'diamond'], directional: ['arrow', 'heart', 'semi', 'ell'], fill: ['blue', 'yellow', 'white', 'half'] };
const alike = (attr, a, b) => ALIKE[attr].some(p => p === `${a} ${b}` || p === `${b} ${a}`);
const isCell = c => !Array.isArray(c);

// How far apart two pictures must be. Sizes next to each other (small-medium, medium-large) and marks inside small shapes do not count.
const lines = (a, b) => a.filter(l => !b.includes(l)).length + b.filter(l => !a.includes(l)).length;
const cellsDiffer = (a, b) => ['shape', 'fill', 'rot', 'count'].some(k => a[k] !== b[k]) || (a.inner !== b.inner && a.size !== 1 && b.size !== 1) || Math.abs((a.size || 3) - (b.size || 3)) === 2;
function clear(p, a, b) {
  if (p.stem.design) return difference(p.stem.design, a, b) >= 0.3 && slidDifference(p.stem.design, a, b) >= 0.15;
  if (p.type === 'combine') return lines(a, b) >= 3 || Math.max(a.length, b.length) >= 2 * Math.min(a.length, b.length);
  if (p.type === 'pattern') return a.filter((c, i) => cellsDiffer(c, b[i])).length >= 2;
  return cellsDiffer(a, b);
}

// Swaps a look-alike value for a clearer one everywhere in the puzzle, which leaves its rule untouched.
function rename(attr, used, spare) {
  const map = new Map();
  for (const v of used) {
    const taken = [...map.values()], fits = x => !taken.includes(x) && !taken.some(t => alike(attr, t, x));
    const to = fits(v) ? v : spare.find(x => fits(x) && !used.includes(x)) ?? spare.find(fits);
    if (to === undefined) throw Error(`No clear ${attr} left for ${v} beside ${taken}`);
    map.set(v, to);
  }
  return map;
}

function clarify(p, r) {
  if (p.type === 'combine' || p.stem.design) return refill(p, r, p.stem, p.options);
  const wall = p.type === 'pattern', answer = p.options[p.correct];
  const shown = [...p.stem.cells.filter(Boolean), ...(wall ? answer : [answer])];
  const values = attr => [...new Set(shown.map(c => c[attr]))];
  const turns = shown.some(c => c.rot);
  const shape = rename('shape', values('shape'), turns ? SPARE.directional : SPARE.plain), fill = rename('fill', values('fill'), SPARE.fill);
  const sizes = values('size').sort(), size = new Map(sizes.map((v, i) => [v, sizes.length === 2 ? [1, 3][i] : v]));
  const known = c => shape.has(c.shape) && fill.has(c.fill) && size.has(c.size);
  const swap = c => ({ ...c, shape: shape.get(c.shape), fill: fill.get(c.fill), ...(c.size === undefined ? {} : { size: size.get(c.size) }) });
  // Wrong answers that used a value seen nowhere in the puzzle are dropped here and replaced below.
  const options = p.options.map(o => (isCell(o) ? (known(o) ? swap(o) : null) : o.every(known) ? o.map(swap) : null));
  return refill(p, r, { ...p.stem, cells: p.stem.cells.map(c => c && swap(c)) }, options);
}

// Keeps every wrong answer that is clear, and replaces the others.
function refill(p, r, stem, options) {
  const q = { ...p, stem, options }, answer = options[p.correct], kept = [answer];
  const sized = !stem.design && p.type !== 'combine' && p.type !== 'pattern' && new Set(stem.cells.filter(Boolean).map(c => c.size)).size > 1;
  // Where size matters, a wrong answer is never medium: it would sit next to the small and the large ones.
  // When the shape itself changes across a row, a turned copy of the right shape cannot be ruled out by looking at the top row.
  const reshaped = ['analogy', 'series'].includes(p.type) && stem.cells[0].shape !== stem.cells[1].shape;
  const fits = o => !(sized && o.size === 2) && !(reshaped && o.shape === answer.shape && o.rot !== answer.rot) && kept.every(k => clear(q, k, o)) && (!stem.design || joins(stem.design, stem.hole, o) < 0.7);
  const out = options.map((o, i) => { if (i === p.correct) return o; if (!o || !fits(o)) return null; kept.push(o); return o; });
  const more = candidates(q, r, answer);
  for (let i = 0; i < out.length; i++) while (!out[i]) {
    const { value, done } = more.next();
    if (done) throw Error(`Not enough clear answers for a ${p.type} puzzle: ${JSON.stringify({ stem, answer })}`);
    if (fits(value)) { out[i] = value; kept.push(value); }
  }
  return { ...q, options: out };
}

function* candidates({ type, stem }, r, answer) {
  if (stem.design) {
    const colors = ['white', 'blue', 'yellow'], swaps = [undefined, ...colors.flatMap((a, i) => colors.slice(i + 1).map(b => [a, b]))];
    for (let i = 0; i < 4000; i++) {
      const o = i % 2 ? { ...answer } : { x: 10 * r.int(21), y: 5 * r.int(27) }, s = r.pick(swaps);
      yield { ...o, ...(r.int(2) && { fx: 1 }), ...(r.int(2) && { fy: 1 }), ...(s && { swap: s }) };
    }
    return;
  }
  if (type === 'combine') {
    const [a, b] = stem.cells.slice(-3), all = [...Array(13).keys()], sort = l => [...l].sort((x, y) => x - y);
    yield a; yield b;
    for (let i = 0; i < 4000; i++) { // the answer with two or three lines moved
      const n = 2 + r.int(2), rest = r.shuffle(answer).slice(n), extra = r.take(all.filter(l => !answer.includes(l)), n);
      if (rest.length) yield sort([...rest, ...extra]);
    }
    return;
  }
  const cells = stem.cells.filter(Boolean);
  if (type === 'pattern') {
    const tiles = [...new Map(cells.map(c => [JSON.stringify(c), c])).values()];
    for (let i = 0; i < 4000; i++) yield answer.map(() => r.pick(tiles));
    return;
  }
  const attrs = ['shape', 'fill', 'size', 'rot', 'inner', 'count'], extra = { fill: SPARE.fill, inner: ['none', 'ring', 'box', 'cross'], count: [1, 2, 3, 4], rot: [0, 90, 180, 270], shape: SPARE.plain, size: [1, 3] };
  const seen = Object.fromEntries(attrs.map(a => [a, [...new Set([...cells, answer].map(c => c[a]))]])), turns = cells.some(c => c.rot);
  const changing = attrs.filter(a => seen[a].length > 1), diff = c => changing.filter(a => c[a] !== answer[a]).length;
  const combos = vals => { let l = [answer]; for (const a of changing) l = l.flatMap(c => vals[a].map(v => ({ ...c, [a]: v }))); return r.shuffle(l).sort((x, y) => diff(x) - diff(y)); };
  yield* combos(seen);
  // Few values in the puzzle itself: add new ones, as long as they do not look like those already there.
  const wide = Object.fromEntries(changing.map(a => { const list = a === 'shape' && turns ? SPARE.directional : extra[a]; return [a, [...seen[a], ...list.filter(v => !seen[a].includes(v) && !(ALIKE[a] && seen[a].some(s => alike(a, s, v))))]]; }));
  if (changing.includes('shape')) { const picked = []; for (const v of wide.shape) if (!picked.some(x => alike('shape', x, v))) picked.push(v); wide.shape = picked; }
  yield* combos(wide);
}
module.exports = { clarify, clear, alike };
