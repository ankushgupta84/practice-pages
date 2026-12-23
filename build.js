// node build.js [--force]: writes the practice pages. Existing pages are kept unless --force is given.
'use strict';
const fs = require('fs'), path = require('path');
const { buildVersion, buildExtra } = require('./generator');
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const draw = read('draw.js').split('\n').slice(1).join('\n');
const geometry = read('design.js').match(/\/\*SHARED\*\/\n([\s\S]*?)\/\*END\*\//)[1];
const cheer = read('shared/cheer.js'), adapt = read('shared/adapt.js');
const force = process.argv.includes('--force'), book = { made: new Set(), shown: new Set() };
// Each batch is built completely before the next, so adding a batch never changes the pages before it.
const batches = require('./versions').reduce((all, v) => { (all[v.batch || 0] ||= []).push(v); return all; }, []);
for (const batch of batches) for (const v of batch.map(v => ({ ...v, bands: buildVersion(v.seed, v.pool, book, !v.asFirstMade, !!v.batch) }))) {
  const data = { id: v.id, theme: v.theme, bands: v.bands };
  // Teaching pages choose from extra puzzles too. Page 2's own puzzles stay for its saved answers, but are not given out again.
  if (v.template) Object.assign(data, { extra: buildExtra(v.seed + 5000, v.pool, book, !!v.batch), retired: !!v.asFirstMade });
  const out = path.join(__dirname, v.file);
  if (fs.existsSync(out) && !force) { console.log(`kept ${v.file} (already exists)`); continue; }
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  const html = read(v.template || 'template.html').replace('/*CHEER*/', () => cheer).replace('/*ADAPT*/', () => adapt).replace('/*DRAW*/', () => draw).replace('/*GEOMETRY*/', () => geometry).replace('/*THEME*/', () => v.theme.css).replace('__TITLE__', () => v.theme.title).replace('"__DATA__"', () => json);
  fs.writeFileSync(out, html);
  console.log(`wrote ${v.file}`);
}
