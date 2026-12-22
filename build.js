// node build.js [--force]: writes the practice pages. Existing pages are kept unless --force is given.
'use strict';
const fs = require('fs'), path = require('path');
const { buildVersion } = require('./generator');
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const draw = read('draw.js').split('\n').slice(1).join('\n');
const geometry = read('design.js').match(/\/\*SHARED\*\/\n([\s\S]*?)\/\*END\*\//)[1];
const cheer = read('shared/cheer.js');
const force = process.argv.includes('--force'), seen = new Set();
for (const v of require('./versions')) {
  const data = { id: v.id, theme: v.theme, bands: buildVersion(v.seed, v.pool, seen, !v.asFirstMade) };
  const out = path.join(__dirname, v.file);
  if (fs.existsSync(out) && !force) { console.log(`kept ${v.file} (already exists)`); continue; }
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  const html = read(v.template || 'template.html').replace('/*CHEER*/', () => cheer).replace('/*DRAW*/', () => draw).replace('/*GEOMETRY*/', () => geometry).replace('/*THEME*/', () => v.theme.css).replace('__TITLE__', () => v.theme.title).replace('"__DATA__"', () => json);
  fs.writeFileSync(out, html);
  console.log(`wrote ${v.file}`);
}
