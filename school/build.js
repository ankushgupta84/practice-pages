// node school/build.js [--force]: writes the reading and math pages next to the shape pages. Existing pages are kept unless --force is given.
'use strict';
const fs = require('fs'), path = require('path');
const { mathPage, mathExtras, random } = require('./math'), passages = require('./reading'), more = require('./more-stories'), later = [...require('./stories-6-10'), ...require('./stories-11-15')];
const CSS = [
  '--ink:#2f4858;--bg1:#dff3f5;--bg2:#f8eee0;--accent:#2f8499;--a:#3fa7b5;--b:#ffd8a8',
  '--ink:#45483a;--bg1:#edf3dd;--bg2:#fcefdd;--accent:#688844;--a:#7fa65c;--b:#ffd48f',
  '--ink:#3a4668;--bg1:#e3edfb;--bg2:#f8eaf3;--accent:#5679bd;--a:#6f97d8;--b:#ffd3dd',
  '--ink:#57404a;--bg1:#fbe7df;--bg2:#fdf4df;--accent:#b55f4f;--a:#c9705f;--b:#ffe0a0',
  '--ink:#4a3f63;--bg1:#eee6fa;--bg2:#fdf0e2;--accent:#7a61b5;--a:#8c78cc;--b:#ffe48f',
];
const SKILLS = {
  reading: { fact: 'Find the fact', infer: 'Figure it out', word: 'Word meaning', main: 'Main idea', craft: 'Think about the story' },
  math: { num: 'Numbers and fractions', calc: 'Add, subtract, multiply, divide', story: 'Story problems', pattern: 'Patterns and missing numbers', measure: 'Shapes, time and measuring', data: 'Graphs, tables and chance' },
};
const BADGE = { reading: '📖', math: '✏️' };
const INTRO = { reading: 'Read each story. Pick the best answer. Then see the clues in the story.', math: 'Pick the right answer. Then watch how it works. You can use paper and a pencil.' };

// Pages 1 to 5 come from reading.js and more-stories.js; each later page keeps its nine stories together.
const STORIES = [...passages.map((main, p) => ({ main, easy: more.EASY[p], hard: more.HARD[p] })), ...later];
const FIRST = passages.length; // these pages are built first, so that adding later ones never changes them
const numberOf = d => +d.id.split('-')[1];

function pages() {
  const seen = new Set(), all = [];
  const add = (from, to) => {
    const fresh = [];
    for (let p = from; p < to; p++) {
      const r = random(77 + p);
      // The page's own four stories, then the easier and harder ones it can choose instead.
      const bank = [...STORIES[p].main.map(s => ({ kind: 'story', ...s, level: 2 })), ...STORIES[p].easy.map(s => ({ ...s, kind: 'story', level: 1 })), ...STORIES[p].hard.map(s => ({ ...s, kind: 'story', level: 3 }))];
      const questions = bank.flatMap((passage, k) => passage.qs.map(([skill, q, right, wrong, evidence, why]) => {
        const options = r.shuffle([right, ...wrong]);
        return { skill, q, passage: k, options: options.map(o => [o]), correct: options.indexOf(right), evidence, why };
      }));
      fresh.push({ id: `reading-${p + 1}`, kind: 'reading', count: 20, questions, passages: bank.map(({ title, kind, level, text }) => ({ title, kind, level, text })) });
      fresh.push({ id: `math-${p + 1}`, kind: 'math', count: 24, questions: mathPage(p, seen) });
    }
    for (const d of fresh) if (d.kind === 'math') d.questions.push(...mathExtras(numberOf(d) - 1, seen)); // after every page's own questions, so those stay the same
    all.push(...fresh);
  };
  add(0, FIRST); add(FIRST, STORIES.length);
  return all.map(d => { const n = numberOf(d); return { ...d, skills: SKILLS[d.kind], theme: { title: `${d.kind === 'math' ? 'Math' : 'Reading'} Practice ${n}`, badge: BADGE[d.kind], intro: INTRO[d.kind], css: CSS[(n - 1) % CSS.length] } }; });
}
module.exports = { pages };

if (require.main === module) {
  const template = fs.readFileSync(path.join(__dirname, 'lesson.html'), 'utf8');
  const adapt = fs.readFileSync(path.join(__dirname, '..', 'shared', 'adapt.js'), 'utf8');
  const cheer = fs.readFileSync(path.join(__dirname, '..', 'shared', 'cheer.js'), 'utf8');
  for (const d of pages()) {
    const out = path.join(__dirname, '..', `${d.id}.html`);
    if (fs.existsSync(out) && !process.argv.includes('--force')) { console.log(`kept ${d.id}.html (already exists)`); continue; }
    fs.writeFileSync(out, template.replace('/*ADAPT*/', () => adapt).replace('/*CHEER*/', () => cheer).replace('/*THEME*/', () => d.theme.css).replace('__TITLE__', () => d.theme.title).replace('"__DATA__"', () => JSON.stringify(d).replace(/</g, '\\u003c')));
    console.log(`wrote ${d.id}.html`);
  }
}
