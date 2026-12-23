// node school/test.js: checks every question; recomputes each number sentence shown to the child.
'use strict';
const assert = require('assert');
const { pages } = require('./build');
const num = v => Number(String(v).replace(/[^0-9.]/g, '')), strip = v => v.replace(/<[^>]*>/g, ' ');
const value = e => Function(`return ${e.replace(/\$/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')}`)();
let sentences = 0, stories = 0, solved = 0, longest = 0, total = 0;
const seen = new Set(), spots = [0, 0, 0, 0];
// Solves the question from its wording alone, without the code that made it.
function solve(q) {
  const n = (q.q.match(/\d+/g) || []).map(Number); let m;
  if ((m = q.q.match(/^([\d +−×÷]+) = \?$/))) return value(m[1]);
  if ((m = q.q.match(/(\d+) ([+×]) ▢ = (\d+)/))) return m[2] === '+' ? m[3] - m[1] : m[3] / m[1];
  if (/right after/.test(q.q)) return n[0] + 1;
  if (/double/.test(q.q)) return 2 * n[0];
  if (/Each (duck|tricycle|cow|sea star|bug)/.test(q.q)) return n[0] * n[1];
  if (/go down/.test(q.q)) { const v = strip(q.fig).match(/\d+/g).map(Number); assert.equal(v[0] - v[1], v[2] - v[3]); return v[3] - v[0] + v[1]; }
  if (/fewest points/.test(q.q)) { const v = strip(q.fig).match(/([A-Z][a-z]+)\s+(\d+)/g).map(t => t.split(/\s+/)); assert.equal(v.sort((a, b) => a[1] - b[1])[0][0], q.options[q.correct][0]); return null; }
  if (/Which one is true/.test(q.q)) { const ok = q.options.filter(([o]) => { const [a, s, b] = o.split(' '); return s === '<' ? +a < +b : s === '>' ? +a > +b : +a === +b; }); assert.equal(ok.length, 1); return num(ok[0][0]); }
  if (/same answer as/.test(q.q)) { const ok = q.options.filter(([o]) => value(o) === n[0] * n[1]); assert.equal(ok.length, 1); return num(ok[0][0]); }
  if (/fewer than/.test(q.q)) return n[0] - n[1];
  if (/missing from the pattern/.test(q.q)) { const v = strip(q.fig).match(/\d+/g).map(Number); assert.equal(v[3] - v[2], v[1] - v[0]); assert.equal(v[2] - v[1], 2 * (v[1] - v[0])); return 2 * v[1] - v[0]; }
  if (/^One (foot|hour|week|quarter|yard)/.test(q.q)) return n[0] * n[1];
  if (/together\?/.test(q.q) && q.fig) return null; // a graph; checked by eye
  if (/halfway/.test(q.q)) return (n[0] + n[1]) / 2;
  if (/times as many/.test(q.q)) return n[0] * n[1] + n[0];
  if (/The rule is/.test(q.q)) { const v = strip(q.fig).match(/\d+/g).map(Number); v.slice(1).forEach((b, i) => assert.equal(b, 2 * v[i] + n[1])); return 2 * n[2] + n[1]; }
  if (/square feet does/.test(q.q)) return n[0] * n[1];
  if (/does that cost/.test(q.q)) { const [, a, b] = q.q.match(/ (\S+)s and 1 (\S+)\./), price = t => +strip(q.fig).match(new RegExp(`${t}\\s+\\$(\\d+)`))[1]; return n[0] * price(a) + price(b); }
  if (/10 more than/.test(q.q)) return n[1] + 10;
  if (/100 more than/.test(q.q)) return n[1] + 100;
  if (/is even/.test(q.q)) { const even = q.options.filter(o => +o[0] % 2 === 0); assert.equal(even.length, 1); return +even[0][0]; }
  if (/same amount/.test(q.q)) { const same = q.options.map(o => o[0].split('/')).filter(([a, b]) => a * n[1] === +b); assert.equal(same.length, 1); return +same[0].join(''); }
  if (/same as/.test(q.q)) return n[0] + n[1] + n[2];
  if (/in all\?/.test(q.q) && n.length === 2) return n[0] + n[1];
  if (/pop!/.test(q.q)) return n[0] - n[1];
  if (/hungry goats/.test(q.q)) return n[0] * n[1];
  if (/dimes/.test(q.q)) return n[0] * 10 + n[1];
  if (/bakes/.test(q.q)) return (n[0] + n[1]) / n[2];
  if (/at the start/.test(q.q)) return n[2] - n[1] + n[0];
  if (/penguins/.test(q.q)) return Math.ceil(n[0] / n[1]);
  if (/jumps get bigger/.test(q.q)) { const v = strip(q.fig).match(/\d+/g).map(Number), j = v.slice(1).map((b, i) => b - v[i]); assert(j[1] - j[0] === 1 && j[2] - j[1] === 1); return v[3] + j[2] + 1; }
  if (/Which rule/.test(q.q)) { // exactly one of the rules may fit every row
    const v = strip(q.fig).match(/\d+/g).map(Number), rows = [0, 2, 4].map(i => [v[i], v[i + 1]]);
    const fits = q.options.filter(([o]) => rows.every(([a, b]) => (o.startsWith('Add') ? a + num(o) : a * num(o)) === b)); assert.equal(fits.length, 1); return num(fits[0][0]);
  }
  if (/Both sides/.test(q.q)) return n[0] * n[1] - n[2];
  if (/all the way around a/.test(q.q)) return n[0] / 2 - n[1];
  if (/How long is it\?/.test(q.q)) { const t = n[2] * 60 + n[3] - n[0] * 60 - n[1]; return +`${Math.floor(t / 60)}${t % 60}`; }
  if (/hundreds, \d tens/.test(q.q)) return n[0] * 100 + n[1] * 10 + n[2];
  if (/how much is the/.test(q.q)) return n[1] * 10 ** (2 - String(n[0]).indexOf(n[1]));
  if (/nearest ten\b/.test(q.q)) return Math.round(n[0] / 10) * 10;
  if (/nearest hundred/.test(q.q)) return Math.round(n[0] / 100) * 100;
  if (/gives away/.test(q.q)) return n[0] * n[1] - n[2];
  if (/A train/.test(q.q)) return n[0] + n[1] - n[2];
  if (/same number/.test(q.q)) return n[0] / n[1];
  if (/This month/.test(q.q)) return n[0] - n[1];
  if (/years old/.test(q.q)) return n[1] * n[2];
  if (/\$20 bill/.test(q.q)) return 20 - n[0] * n[1];
  if (/minutes\. What time/.test(q.q)) { const e = n[0] * 60 + n[1] + n[2]; return +`${Math.floor(e / 60)}${String(e % 60).padStart(2, '0')}`; }
  if (/next\?/.test(q.q)) { const v = strip(q.fig).match(/\d+/g).map(Number), [a, b, c, d] = v; assert.equal(v.length, 4); return b - a === d - c ? d + b - a : d * b / a; }
  if (/perimeter/.test(q.q)) { const [w, h] = strip(q.fig).match(/\d+/g).map(Number); return 2 * (w + h); }
  if (/square units/.test(q.q)) return q.fig.match(/<rect/g).length;
  if (/shaded/.test(q.q)) return +`${q.fig.match(/fill:var\(--a\)/g).length}${q.fig.match(/<rect/g).length}`;
  if (/(greatest|least)\?/.test(q.q)) return Math[/greatest/.test(q.q) ? 'max' : 'min'](...q.options.map(o => +o[0]));
  if (/(biggest|smallest)\?/.test(q.q)) { const ds = q.options.map(o => +o[0].slice(2)); return +`1${Math[/biggest/.test(q.q) ? 'min' : 'max'](...ds)}`; }
  return null; // read from a picture; checked by eye
}
for (const d of pages()) for (const q of d.questions) {
  const where = `${d.id}: ${q.q}`, texts = q.options.map(o => o[0]);
  total++; spots[q.correct]++;
  assert.equal(new Set(texts).size, 4, `options repeat, ${where}`);
  assert(d.skills[q.skill], where);
  const key = q.q + texts[q.correct] + (q.fig || '') + (q.passage ?? ''); assert(!seen.has(key), `repeat, ${where}`); seen.add(key);
  if (d.kind === 'reading') {
    stories++;
    const p = d.passages[q.passage].text;
    for (const e of q.evidence) assert.equal(p.reduce((n, t) => n + t.split(e).length - 1, 0), 1, `evidence "${e}", ${where}`);
    if (texts.every((t, i) => i === q.correct || t.length < texts[q.correct].length)) longest++;
    continue;
  }
  q.options.forEach(([v, note], i) => assert.equal(!note, i === q.correct, `note on ${v}, ${where}`));
  const answer = solve(q);
  if (answer !== null) { solved++; assert.equal(num(texts[q.correct]), answer, where); }
  // Every "a + b = c" in the reasons and pictures must be true.
  for (const text of [q.why, ...q.steps.flat(), ...q.steps.flatMap(([, art]) => [...art.matchAll(/<text[^>]*>([^<]*)/g)].map(m => m[1]))])
    for (const [, left, right] of text.startsWith('<') ? [] : text.matchAll(/((?:\$?\d+ [+−×÷] )+\$?\d+) = \$?(\d+)/g)) { sentences++; assert.equal(value(left), +right, `${left} = ${right}, ${where}`); }
}
console.log(`PASS ${total} questions, ${solved} math questions solved a second way, ${sentences} number sentences true; answer places A-D ${spots.join('/')}; right reading answer is longest in ${longest} of ${stories}`);
