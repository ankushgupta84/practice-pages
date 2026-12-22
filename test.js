// node test.js: re-solves every puzzle in the built pages from its picture alone.
'use strict';
const fs = require('fs'), path = require('path'), assert = require('assert');
const { BANDS, key } = require('./generator');
const { joins, difference } = require('./design');
const { clear, alike } = require('./clarify');
const ATTRS = ['shape', 'fill', 'size', 'rot', 'inner', 'count'];
const uniq = list => [...new Map(list.map(v => [key(v), v])).values()];

// Value at `target` under a rule that groups cells, or undefined if the rule contradicts the picture.
function byGroup(cells, group, target) {
  const seen = new Map();
  for (let i = 0; i < cells.length; i++) {
    if (cells[i] === null) continue;
    const g = group(i), k = key(cells[i]);
    if (seen.has(g) && key(seen.get(g)) !== k) return undefined;
    seen.set(g, cells[i]);
  }
  return seen.get(group(target));
}
const only = (list, what) => { const u = uniq(list.filter(v => v !== undefined)); assert.equal(u.length, 1, `${what}: ${u.length} possible answers`); return u[0]; };
const perAttr = fn => Object.fromEntries(ATTRS.map(a => [a, fn(a)]));

const SOLVE = {
  pattern({ w, cells }) {
    return cells.flatMap((c, i) => (c === null ? [i] : [])).map(hole => {
      const found = [];
      for (let n = 1; n <= 4; n++) for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) {
        found.push(byGroup(cells, i => (a * (i % w) + b * Math.floor(i / w)) % n, hole));
      }
      return only(found, 'pattern');
    });
  },
  matrix({ cells }) {
    const groups = [() => 0, i => i % 3, i => Math.floor(i / 3), i => (i % 3 + Math.floor(i / 3)) % 3, i => (i % 3 + 2 * Math.floor(i / 3)) % 3];
    return perAttr(a => only(groups.map(g => byGroup(cells.map(c => c && c[a]), g, 8)), `matrix ${a}`));
  },
  rows({ w, cells }) {
    const top = cells.slice(0, w), bottom = cells.slice(w, -1);
    return perAttr(a => {
      if (top.every(c => c[a] === top[0][a])) { assert(bottom.every(c => c[a] === bottom[0][a])); return bottom[0][a]; }
      bottom.forEach((c, i) => assert.equal(c[a], top[i][a]));
      return top[w - 1][a];
    });
  },
  combine({ h, cells }) {
    const sort = l => [...l].sort((x, y) => x - y);
    const ops = [(a, b) => sort(new Set([...a, ...b])), (a, b) => sort([...a.filter(s => !b.includes(s)), ...b.filter(s => !a.includes(s))]),
      (a, b) => a.filter(s => b.includes(s)), (a, b) => a.filter(s => !b.includes(s)), (a, b) => b.filter(s => !a.includes(s))];
    const rows = Array.from({ length: h }, (_, y) => cells.slice(y * 3, y * 3 + 3)), last = rows.pop();
    return only(ops.filter(op => rows.every(([a, b, c]) => key(op(a, b)) === key(c))).map(op => op(last[0], last[1])), 'combine');
  },
};

const seen = new Set(); let total = 0;
for (const v of require('./versions')) {
  const html = fs.readFileSync(path.join(__dirname, v.file), 'utf8');
  const data = JSON.parse(html.match(/^const DATA = (.*);$/m)[1]);
  for (const [band, spec] of Object.entries(BANDS)) {
    const set = data.bands[band];
    assert.equal(set.puzzles.length, spec.count); assert.equal(set.samples.length, 3);
    set.puzzles.forEach((p, i) => assert(!i || p.type !== set.puzzles[i - 1].type, 'same type twice in a row'));
    check([...set.samples, ...set.puzzles], `${v.file} ${band}`, !v.asFirstMade);
  }
  if (data.extra) check(data.extra, `${v.file} extra`, true);
}
function check(puzzles, where, clearly) {
    for (const p of puzzles) {
      const id = p.type + key(p.stem); assert(!seen.has(id), 'repeated puzzle'); seen.add(id);
      assert.equal(uniq(p.options).length, 5, `${p.type}: duplicate options`);
      total++;
      if (clearly) { // no two answers, and no two shapes or colors in a puzzle, may look alike
        p.options.forEach((o, i) => p.options.slice(i + 1).forEach(q => assert(clear(p, o, q), `${where} ${p.type}: answers look alike`)));
        if (!p.stem.design && p.type !== 'combine') for (const attr of ['shape', 'fill']) {
          const used = [...new Set([...p.stem.cells.filter(Boolean), ...p.options.flat()].map(c => c[attr]))];
          used.forEach((a, i) => used.slice(i + 1).forEach(b => assert(!alike(attr, a, b), `${where} ${p.type}: ${a} and ${b}`)));
        }
      }
      if (p.stem.design) { // the only piece whose edges join up with the picture
        const fit = p.options.map(o => joins(p.stem.design, p.stem.hole, o));
        assert(fit[p.correct] >= 0.9 && fit.every((f, i) => i === p.correct || f < 0.8), 'design piece is ambiguous');
        p.options.forEach((o, i) => p.options.slice(i + 1).forEach(q => assert(difference(p.stem.design, o, q) > 0.1, 'pieces look alike')));
        continue;
      }
      const want = SOLVE[['analogy', 'series'].includes(p.type) ? 'rows' : p.type](p.stem);
      const same = o => { try { assert.deepStrictEqual(o, want); return true; } catch { return false; } };
      assert.deepStrictEqual(p.options.flatMap((o, i) => (same(o) ? [i] : [])), [p.correct], `${where} ${p.type}`);
    }
}
console.log(`PASS: ${total} puzzles, each with exactly one correct answer and no repeats`);
