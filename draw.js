// Inlined into every page by build.js: turns puzzle data into SVG.
/* ---------- drawing ---------- */
const poly = (n, turn = -90, r = 40) => 'M' + Array.from({ length: n }, (_, i) => { const a = (turn + 360 * i / n) * Math.PI / 180; return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const star = 'M' + Array.from({ length: 10 }, (_, i) => { const a = (-90 + 36 * i) * Math.PI / 180, r = i % 2 ? 20 : 43; return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const PATHS = {
  circle: 'M-38 0A38 38 0 1 1 38 0A38 38 0 1 1-38 0Z', square: 'M-34-34H34V34H-34Z', diamond: 'M0-42L42 0L0 42L-42 0Z',
  triangle: 'M0-38L42 34H-42Z', hexagon: poly(6, 0, 42), pentagon: poly(5, -90, 42), star,
  plus: 'M-14-40H14V-14H40V14H14V40H-14V14H-40V-14H-14Z', trapezoid: 'M-22-30H22L42 30H-42Z',
  arrow: 'M0-42L34-4H14V40H-14V-4H-34Z', flag: 'M-26-42L34-18L-14 4V42H-26Z', heart: 'M0 38C-60-4-34-44 0-18C34-44 60-4 0 38Z',
  semi: 'M-40 20A40 40 0 0 1 40 20Z', ell: 'M-30-40H-4V14H34V40H-30Z', drop: 'M0-44C10-20 30-8 30 14A30 30 0 0 1-30 14C-30-8-10-20 0-44Z',
};
const FILL = { white: '#fff', blue: 'var(--a)', yellow: 'var(--b)', half: 'url(#half)', duo: 'url(#duo)' };
const SPOTS = { 1: [[0, 0]], 2: [[-23, 0], [23, 0]], 3: [[0, -22], [-23, 22], [23, 22]], 4: [[-23, -23], [23, -23], [-23, 23], [23, 23]], 5: [[-28, -28], [28, -28], [0, 0], [-28, 28], [28, 28]] };
// Marks differ in shape and color: a white circle, a dark square, a cross.
const INNER = { none: '', ring: '<circle r="12" fill="#fff"/>', box: '<path d="M-10-10H10V10H-10Z" fill="var(--ink)"/>', cross: '<path d="M-10-10L10 10M10-10L-10 10" stroke-width="6"/>' };
const SIZES = [0, .48, .73, 1]; // small, medium, large
const LINES = ['M-36-36H36', 'M36-36V36', 'M-36 36H36', 'M-36-36V36', 'M0 0L-36-36', 'M0 0L36-36', 'M0 0L36 36', 'M0 0L-36 36', 'M0 0V-36', 'M0 0H36', 'M0 0V36', 'M0 0H-36', 'M-13 0A13 13 0 1 1 13 0A13 13 0 1 1-13 0Z'];
const svg = body => `<svg class="pic" viewBox="-50 -50 100 100" aria-hidden="true"><g stroke="var(--ink)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none">${body}</g></svg>`;

const flat = { white: '#fff', blue: 'var(--a)', yellow: 'var(--b)' };
function art(layers, view, o = {}) {
  const color = f => flat[o.swap && o.swap.includes(f) ? o.swap.find(s => s !== f) : f];
  const shapes = layers.map(l => { const f = `style="fill:${color(l.fill)}" stroke="#222" stroke-width="2"`;
    return l.t === 'rect' ? `<rect x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" ${f}/>` : l.t === 'ellipse' ? `<ellipse cx="${l.x}" cy="${l.y}" rx="${l.rx}" ry="${l.ry}" ${f}/>` : `<polygon points="${l.pts.join(' ')}" ${f}/>`; }).join('');
  const [x, y, w, h] = view, flip = `translate(${o.fx ? 2 * x + w : 0} ${o.fy ? 2 * y + h : 0}) scale(${o.fx ? -1 : 1} ${o.fy ? -1 : 1})`;
  return { shapes: `<g transform="${flip}">${shapes}</g>`, box: view.join(' ') };
}
function pic(c, p) {
  if (p && p.stem.design) { const a = art(p.stem.design, [c.x, c.y, 100, 70], c); return `<svg viewBox="${a.box}" style="display:block;width:100%;outline:2px solid #222" aria-hidden="true">${a.shapes}</svg>`; }
  if (Array.isArray(c) && typeof c[0] === 'number') return svg(`<g stroke-width="6">${c.map(i => `<path d="${LINES[i]}"/>`).join('')}</g>`);
  if (Array.isArray(c)) return `<div class="piece">${c.map(x => pic(x)).join('')}</div>`;
  const { shape, fill, size = 3, rot = 0, inner = 'none', count = 1 } = c;
  const scale = count > 1 ? (count === 5 ? .4 : .48) : SIZES[size];
  return svg(SPOTS[count].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(${scale})" stroke-width="${3 / scale}"><g transform="rotate(${rot})"><path d="${PATHS[shape]}" fill="${FILL[fill]}"/></g><g stroke-width="3" transform="scale(${1 / scale * [0, .8, 1, 1.1][size]})">${INNER[inner]}</g></g>`).join(''));
}

// Width of the missing picture on screen. Answers are drawn at exactly this size, so sizes can be compared.
const GAP = p => (p.stem.design ? 140 : p.type === 'pattern' ? 120 : p.stem.h === 2 ? 126 : 102);

function stem(p) {
  if (p.stem.design) {
    const { x, y } = p.stem.hole, a = art(p.stem.design, [0, 0, 300, 200]);
    return `<svg class="big-art" viewBox="${a.box}" role="img" aria-label="Picture with a missing piece">${a.shapes}<rect x="${x}" y="${y}" width="100" height="70" fill="#fff" stroke="#222" stroke-width="2" stroke-dasharray="3 3"/><text x="${x + 50}" y="${y + 45}" text-anchor="middle" font-size="28" font-weight="700" fill="#222">?</text></svg>`;
  }
  const { w, h, cells } = p.stem, wall = p.type === 'pattern';
  const px = wall ? 60 : h === 2 ? 130 : 106;
  let asked = false;
  const html = cells.map(c => {
    if (c) return `<div class="cell">${pic(c)}</div>`;
    if (!wall) return '<div class="cell ask">?</div>';
    if (asked) return '';
    asked = true;
    return '<div class="cell ask" style="grid-column:span 2;grid-row:span 2">?</div>';
  }).join('');
  return `<div class="stem ${wall ? 'wall' : ''}" style="grid-template-columns:repeat(${w},${px}px)">${html}</div>`;
}
