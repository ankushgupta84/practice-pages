// node school/build.js [--force]: writes reading-1..5.html and math-1..5.html next to the shape pages. Existing pages are kept unless --force is given.
'use strict';
const fs = require('fs'), path = require('path');
const { mathPage, random } = require('./math'), passages = require('./reading');
const CSS = [
  '--ink:#2f4858;--bg1:#dff3f5;--bg2:#f8eee0;--accent:#2f8499;--a:#3fa7b5;--b:#ffd8a8',
  '--ink:#45483a;--bg1:#edf3dd;--bg2:#fcefdd;--accent:#688844;--a:#7fa65c;--b:#ffd48f',
  '--ink:#3a4668;--bg1:#e3edfb;--bg2:#f8eaf3;--accent:#5679bd;--a:#6f97d8;--b:#ffd3dd',
  '--ink:#57404a;--bg1:#fbe7df;--bg2:#fdf4df;--accent:#b55f4f;--a:#c9705f;--b:#ffe0a0',
  '--ink:#4a3f63;--bg1:#eee6fa;--bg2:#fdf0e2;--accent:#7a61b5;--a:#8c78cc;--b:#ffe48f',
];
const SKILLS = {
  reading: { fact: 'Find the fact', infer: 'Figure it out', word: 'Word meaning', main: 'Main idea', craft: 'How it is written' },
  math: { num: 'Numbers and fractions', calc: 'Add, subtract, multiply, divide', story: 'Story problems', pattern: 'Patterns and missing numbers', measure: 'Shapes, time and measuring', data: 'Graphs, tables and chance' },
};
const BADGE = { reading: '📖', math: '✏️' };
const INTRO = { reading: 'Read each story. Pick the best answer. Then see the clues in the story.', math: 'Pick the right answer. Then watch how it works. You can use paper and a pencil.' };

function pages() {
  const seen = new Set(), all = [];
  for (let p = 0; p < 5; p++) {
    const r = random(77 + p);
    const questions = passages[p].flatMap((passage, k) => passage.qs.map(([skill, q, right, wrong, evidence, why]) => {
      const options = r.shuffle([right, ...wrong]);
      return { skill, q, passage: k, options: options.map(o => [o]), correct: options.indexOf(right), evidence, why };
    }));
    all.push({ id: `reading-${p + 1}`, kind: 'reading', questions, passages: passages[p].map(({ title, kind, text }) => ({ title, kind, text })) });
    all.push({ id: `math-${p + 1}`, kind: 'math', questions: mathPage(p, seen) });
  }
  return all.map(d => { const n = +d.id.slice(-1); return { ...d, skills: SKILLS[d.kind], theme: { title: `${d.kind === 'math' ? 'Math' : 'Reading'} Practice ${n}`, badge: BADGE[d.kind], intro: INTRO[d.kind], css: CSS[n - 1] } }; });
}
module.exports = { pages };

if (require.main === module) {
  const template = fs.readFileSync(path.join(__dirname, 'lesson.html'), 'utf8');
  const cheer = fs.readFileSync(path.join(__dirname, '..', 'shared', 'cheer.js'), 'utf8');
  for (const d of pages()) {
    const out = path.join(__dirname, '..', `${d.id}.html`);
    if (fs.existsSync(out) && !process.argv.includes('--force')) { console.log(`kept ${d.id}.html (already exists)`); continue; }
    fs.writeFileSync(out, template.replace('/*CHEER*/', () => cheer).replace('/*THEME*/', () => d.theme.css).replace('__TITLE__', () => d.theme.title).replace('"__DATA__"', () => JSON.stringify(d).replace(/</g, '\\u003c')));
    console.log(`wrote ${d.id}.html`);
  }
}
