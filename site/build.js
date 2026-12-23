// node site/build.js: writes the website to docs/ from the practice pages in the project folder.
// To add a page, put practice-N.html, math-N.html or reading-N.html next to the others and run this again. Saved progress is kept.
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..'), out = path.join(root, 'docs'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const numbers = kind => fs.readdirSync(root).flatMap(f => { const m = f.match(/^([a-z]+)-(\d+)\.html$/); return m && m[1] === kind ? [+m[2]] : []; }).sort((a, b) => a - b);
// Shapes begin at page 2, the first teaching page. Page 1 is a timed test without explanations and comes last.
const SUBJECTS = {
  practice: { title: 'Logical Reasoning', start: 2, pages: numbers('practice') },
  math: { title: 'Math', start: 1, questions: 24, pages: numbers('math') },
  reading: { title: 'English', start: 1, questions: 20, pages: numbers('reading') },
};
const subjects = JSON.stringify(SUBJECTS), progress = read('site/progress.js');
const HEAD = `<meta name="robots" content="noindex"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-180.png"><link rel="manifest" href="manifest.json">
<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Practice">
<script>if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(e => console.info('No update check, probably offline:', e.message));</script>\n</head>`;
// Replaces text that must be there exactly once, so a changed template stops the build.
function swap(html, from, to, name) {
  if (html.split(from).length !== 2) throw Error(`${name}: expected exactly one ${from}`);
  return html.replace(from, () => to);
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
fs.writeFileSync(path.join(out, '.nojekyll'), '');
let home = swap(read('site/home.html'), '</head>', HEAD, 'home');
home = swap(home, '"__SUBJECTS__"', subjects, 'home');
home = swap(home, '/*PROGRESS*/', progress, 'home');
fs.writeFileSync(path.join(out, 'index.html'), swap(home, '/*CHEER*/', read('shared/cheer.js'), 'home'));
for (const [kind, { pages }] of Object.entries(SUBJECTS)) for (const n of pages) {
  const file = `${kind}-${n}.html`, script = `<script>\n'use strict';\nconst SUBJECTS = ${subjects};\n${progress}\n${read('site/nav.js')}</script>\n</body>`;
  fs.writeFileSync(path.join(out, file), swap(swap(read(file), '</head>', HEAD, file), '</body>', script, file));
}
// What the Home Screen icon and offline use need.
for (const size of [180, 192, 512]) fs.copyFileSync(path.join(__dirname, `icon-${size}.png`), path.join(out, `icon-${size}.png`));
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify({
  name: 'Practice Time', short_name: 'Practice', start_url: './', scope: './', display: 'standalone', background_color: '#b9ecf3', theme_color: '#b9ecf3',
  icons: [192, 512].map(n => ({ src: `icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })),
}, null, 1));
const files = fs.readdirSync(out).filter(f => f !== '.nojekyll').sort(), hash = crypto.createHash('sha256');
for (const f of files) hash.update(f).update(fs.readFileSync(path.join(out, f)));
const worker = swap(read('site/sw.js'), '__VERSION__', hash.digest('hex').slice(0, 12), 'sw');
fs.writeFileSync(path.join(out, 'sw.js'), swap(worker, '"__FILES__"', JSON.stringify(['./', ...files]), 'sw'));
console.log(`docs/: ${Object.values(SUBJECTS).map(s => `${s.title} ${s.pages.length}`).join(', ')}`);
