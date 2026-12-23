// node shared/test-adapt.js: plays the built pages with pretend children and checks how the next question is chosen.
'use strict';
const fs = require('fs'), path = require('path'), assert = require('assert');
const A = new Function(`${fs.readFileSync(path.join(__dirname, 'adapt.js'), 'utf8')}; return { newProfile, learn, pickNext, learnStory, pickStory, withPath };`)();
const data = f => JSON.parse(fs.readFileSync(path.join(__dirname, '..', f), 'utf8').match(/^const DATA = (.*);$/m)[1]);
let seed = 7; const chance = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
// Chance of a right answer at levels 1, 2 and 3.
const KIDS = { struggling: [.75, .45, .2], middle: [.93, .75, .5], strong: [.99, .95, .85] };

const pages = { shapes: [], math: [] };
const last = kind => Math.max(...fs.readdirSync(path.join(__dirname, '..')).map(f => +(f.match(`^${kind}-(\\d+)\\.html$`) || [])[1] || 0));
for (let n = 2; n <= last('practice'); n++) { const d = data(`practice-${n}.html`), own = d.bands['1-2'].puzzles; pages.shapes.push({ count: own.length, bank: [...own, ...d.extra].map((p, i) => ({ skill: p.type, level: p.d, retired: d.retired && i < own.length })) }); }
for (let n = 1; n <= last('math'); n++) { const d = data(`math-${n}.html`); pages.math.push({ count: d.count, bank: d.questions }); }

let sessions = 0;
for (const [subject, start] of [['shapes', 1], ['math', 2]]) for (const [kid, odds] of Object.entries(KIDS)) {
  let right = 0, total = 0, plain = 0, bad = 0, ends = 0, off = 0; const levels = [0, 0, 0, 0];
  for (let run = 0; run < 150; run++) {
    const profile = A.newProfile([...new Set(pages[subject][0].bank.map(q => q.skill))], start);
    let row = 0;
    for (const { bank, count } of pages[subject]) {
      const seq = [], results = []; sessions++;
      while (seq.length < count) {
        const before = { ...profile.level }, ease = profile.ease, id = A.pickNext(profile, bank, seq, count), q = bank[id], left = count - seq.length;
        assert(!seq.includes(id), 'question given twice'); assert(!q.retired, 'retired question given');
        const want = Math.max(1, before[q.skill] - (left <= 2 ? 1 : 0)); if (q.level !== want) off++;
        if (ease && left > 2) assert.equal(q.skill, ease, 'after two misses the same skill comes next');
        if (!ease && seq.length) assert.notEqual(q.skill, bank[seq.at(-1)].skill, 'same skill twice in a row');
        const ok = chance() < odds[q.level - 1];
        seq.push(id); results.push(ok); levels[q.level]++; total++; right += ok; plain += odds[1];
        if (left <= 2) ends += ok;
        row = ok ? 0 : row + 1; if (row === 4) bad++;
        const was = { ...profile.level }; A.learn(profile, q.skill, ok);
        if (!ok) assert(Object.keys(was).every(k => profile.level[k] <= was[k]), 'a miss made something harder');
        if (ok) assert(Object.keys(was).every(k => profile.level[k] >= was[k]), 'a right answer made something easier');
        if (row && row % 2 === 0) assert.equal(profile.ease, q.skill, 'two misses in a row must ease off');
      }
      assert.equal(new Set(seq.map(i => bank[i].skill)).size, Object.keys(profile.level).length, 'a skill was left out');
    }
  }
  const n = 150 * pages[subject].length;
  console.log(`${subject} ${kid}: ${Math.round(100 * right / total)}% right (all at level 2: ${Math.round(100 * plain / total)}%), last two ${Math.round(100 * ends / n / 2)}%, levels ${levels.slice(1).map(v => Math.round(100 * v / total) + '%').join('/')}, runs of four misses ${(bad / n).toFixed(2)} a page, other level than wanted ${(100 * off / total).toFixed(1)}%`);
}
// A weak skill must come up more often on the next page.
{
  const p = A.newProfile(['num', 'calc', 'story', 'pattern', 'measure', 'data'], 2), { bank, count } = pages.math[1], seq = []; p.recent.data = [0, 0, 1, 0]; p.recent.calc = [1, 1, 1, 1];
  while (seq.length < count) { const id = A.pickNext(p, bank, seq, count); seq.push(id); }
  const n = k => seq.filter(i => bank[i].skill === k).length; assert(n('data') > n('calc') + 1); console.log(`weak skill: ${n('data')} questions, strong skill: ${n('calc')}`);
}
// Stories: every way the scores can fall.
for (let n = 1; n <= last('reading'); n++) {
  const d = data(`reading-${n}.html`), stories = d.passages.map(p => ({ skill: 'story', level: p.level }));
  d.passages.forEach((_, k) => assert.equal(d.questions.filter(q => q.passage === k).length, 5));
  for (let code = 0; code < 6 ** 4; code++) for (const start of [1, 2, 3]) {
    const p = A.newProfile(['story'], start), seq = []; let c = code; sessions++;
    for (let k = 0; k < 4; k++) {
      const id = A.pickStory(p, stories, seq, 4); assert(!seq.includes(id)); if (!k) assert.equal(id, 0);
      if (k === 3) assert(stories[id].level <= stories[seq.at(-1)].level, 'ends on a harder story');
      if (k && stories[id].level > p.level.story) assert.fail('harder story than his level');
      seq.push(id); const score = c % 6; c = Math.floor(c / 6), A.learnStory(p, score);
    }
  }
}
// Sessions saved before pages adapted keep their place and their questions.
const old = (phase, i, n, count, block) => A.withPath({ phase, i, answers: Array(n).fill(0) }, count, block).path;
assert.deepEqual(old('play', 6, 6, 24), [0, 1, 2, 3, 4, 5, 6]); assert.deepEqual(old('play', 6, 7, 24).length, 7); assert.equal(old('play', 2, 9, 24).length, 9);
assert.equal(old('play', 6, 6, 20, 5).length, 10); assert.equal(old('play', 5, 5, 20, 5).length, 10); assert.equal(old('stats', 39, 40, 40).length, 40); assert.equal(old('again', 23, 24, 24).length, 24);
assert.deepEqual(A.withPath({ path: [3], phase: 'play', i: 0, answers: [] }, 24).path, [3]);
console.log(`PASS ${sessions} sessions`);
