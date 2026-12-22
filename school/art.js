// SVG pictures for the math pages. Parts with class "a" appear one after another when a step is played.
'use strict';
const W = 480;
const svg = (h, body) => `<svg class="art" viewBox="0 0 ${W} ${h}">${body}</svg>`;
const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 24}" text-anchor="${o.anchor || 'middle'}" class="${o.cls || ''}" ${o.fill ? `style="fill:${o.fill}"` : ''}>${s}</text>`;
const rect = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 8}" class="${o.cls || ''}" style="fill:${o.fill || '#fff'};stroke:${o.stroke || 'var(--ink)'};stroke-width:${o.sw ?? 2}"/>`;
const dot = (x, y, r, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" class="${o.cls || ''}" style="fill:${o.fill || 'var(--a)'};stroke:${o.stroke || 'none'};stroke-width:3"/>`;
const line = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${o.cls || ''}" style="stroke:${o.stroke || 'var(--ink)'};stroke-width:${o.sw || 3};stroke-linecap:round"/>`;
const C = i => `var(--c${i % 5})`;
const HOT = 'var(--accent)', NO = '#c8402c', YES = '#26744f';

// Big number sentences, one under the other.
const lines = (...rows) => svg(rows.length * 62 + 20, rows.map((r, i) => t(W / 2, 56 + i * 62, r, { size: 38, cls: 'a' })).join(''));

// n boxes with m dots in each; the last `gone` dots are crossed out.
function groups(n, m, { gone = 0, label = '', per = Math.min(n, n > 5 ? Math.ceil(n / 2) : n) } = {}) {
  const w = Math.min(130, (W - 10) / per - 10), cols = Math.ceil(Math.sqrt(m)), rows = Math.ceil(m / cols), g = w / (cols + .6), h = g * (rows + .6), all = Math.ceil(n / per), x0 = (W - per * (w + 10) + 10) / 2;
  let out = '', k = 0;
  for (let i = 0; i < n; i++) {
    const x = x0 + (i % per) * (w + 10), y = 6 + Math.floor(i / per) * (h + 12);
    let dots = rect(x, y, w, h, { stroke: C(i), rx: 14, sw: 3 });
    for (let j = 0; j < m; j++, k++) {
      const cx = x + g * (.8 + j % cols), cy = y + g * (.8 + Math.floor(j / cols)), r = g * .34, off = k >= n * m - gone;
      dots += dot(cx, cy, r, { fill: off ? '#d9d9d9' : C(i) }) + (off ? line(cx - r, cy - r, cx + r, cy + r, { stroke: NO }) : '');
    }
    out += `<g class="a">${dots}</g>`;
  }
  const H = 6 + all * (h + 12);
  return svg(H + (label ? 44 : 0), out + (label ? t(W / 2, H + 30, label, { size: 28, cls: 'a' }) : ''));
}

// Column sum. `shown` counts how many answer digits are visible, from the right.
function column(op, nums, answer, shown, marks = {}) {
  const x = p => 300 - p * 56, digit = (n, p) => String(n).split('').reverse()[p];
  let out = '';
  nums.forEach((n, r) => { for (let p = 0; p < String(n).length; p++) { const c = r === 0 && marks.crossed?.[p]; out += t(x(p), 92 + r * 56, digit(n, p), { size: 44, fill: c === undefined || c === false ? '' : '#b5b5b5' }); if (c !== undefined && c !== false) out += line(x(p) - 16, 96, x(p) + 16, 62, { stroke: NO }) + t(x(p), 42, c, { size: 30, fill: NO, cls: 'a' }); } });
  if (marks.carry) Object.entries(marks.carry).forEach(([p, v]) => { out += t(x(+p), 42, v, { size: 28, fill: NO, cls: 'a' }); });
  const y = 92 + (nums.length - 1) * 56;
  out += t(x(3) - 4, y, op, { size: 44 }) + line(x(3) - 24, y + 18, 330, y + 18, { sw: 4 });
  for (let p = 0; p < Math.min(shown, String(answer).length); p++) out += t(x(p), y + 68, digit(answer, p), { size: 44, fill: YES, cls: p === shown - 1 ? 'a' : '' });
  return svg(y + 86, out);
}

// Numbers in a row with an arrow and a label from each to the next. '?' marks the gap.
function chain(nums, hops) {
  const n = nums.length, s = (W - 60) / (n - 1), x = i => 30 + i * s;
  let out = nums.map((v, i) => rect(x(i) - 28, 76, 56, 50, { rx: 14, stroke: v === '?' ? HOT : C(i), sw: 3, fill: v === '?' ? 'none' : `color-mix(in srgb,${C(i)} 14%,#fff)` }) + t(x(i), 109, v, { size: 24, fill: v === '?' ? HOT : '' })).join('');
  (hops || []).forEach((h, i) => { if (h) out += `<g class="a"><path d="M${x(i)} 70Q${x(i) + s / 2} 24 ${x(i + 1)} 70" style="fill:none;stroke:${HOT};stroke-width:3"/>${t(x(i) + s / 2, 34, h, { size: 21, fill: HOT })}</g>`; });
  return svg(136, out);
}

// Number line from lo to hi in ten small steps, with a marked point and an optional hop to one end.
function roundLine(lo, hi, at, hop) {
  const x = v => 40 + (v - lo) / (hi - lo) * 400;
  let out = line(40, 100, 440, 100, { sw: 4 });
  for (let i = 0; i <= 10; i++) out += line(40 + i * 40, i % 5 ? 92 : 84, 40 + i * 40, i % 5 ? 108 : 116);
  out += t(40, 146, lo) + t(440, 146, hi) + `<g class="a">${dot(x(at), 100, 10, { fill: HOT })}${t(x(at), 178, at, { fill: HOT })}</g>`;
  if (hop !== undefined) out += `<path class="a" d="M${x(at)} 84Q${(x(at) + x(hop)) / 2} 20 ${x(hop)} 80" style="fill:none;stroke:${YES};stroke-width:5"/>`;
  return svg(190, out);
}

const bar = (n, on, x, y, w, h, cls) => Array.from({ length: n }, (_, i) => rect(x + i * w / n, y, w / n, h, { rx: 0, fill: i < on ? 'var(--a)' : '#fff', cls: i < on ? cls : '' })).join('');
const fractionBar = (n, on, count) => svg(count ? 170 : 110, bar(n, on, 40, 20, 400, 74) + (count ? Array.from({ length: n }, (_, i) => t(40 + (i + .5) * 400 / n, 128, i + 1, { size: 22, cls: 'a' })).join('') : ''));
const fractionBars = (ds, hot) => svg(ds.length * 58 + 10, ds.map((d, i) => `<g class="a">${t(40, 40 + i * 58, `1/${d}`, { fill: d === hot ? YES : '' })}${bar(d, 1, 90, 10 + i * 58, 370, 42)}</g>`).join(''));

// Place value blocks: big squares are hundreds, sticks are tens, small squares are ones.
function blocks(h, tens, o) {
  let out = '', x = 10;
  for (let i = 0; i < h; i++) { out += `<g class="a">${rect(x, 20, 62, 62, { rx: 3, fill: C(0) })}${[1, 2, 3, 4].map(k => line(x + k * 12.4, 20, x + k * 12.4, 82, { stroke: '#fff8', sw: 1 }) + line(x, 20 + k * 12.4, x + 62, 20 + k * 12.4, { stroke: '#fff8', sw: 1 })).join('')}</g>`; x += 68; if ((i + 1) % 5 === 0) x += 0; }
  const hx = x; x += 6;
  for (let i = 0; i < tens; i++) { out += rect(x, 20, 9, 62, { rx: 2, fill: C(1), cls: 'a' }); x += 13; }
  x = 14; for (let i = 0; i < o; i++) { out += rect(x, 104, 15, 15, { rx: 2, fill: C(3), cls: 'a' }); x += 22; }
  return svg(170, out + t(10, 156, `${h} hundreds, ${tens} tens, ${o} ones`, { anchor: 'start', size: 22, cls: 'a' }));
}
const places = (n, hot) => svg(140, ['hundreds', 'tens', 'ones'].map((p, i) => rect(45 + i * 134, 10, 122, 112, { stroke: i === hot ? HOT : '#0003', sw: i === hot ? 5 : 2, cls: i === hot ? 'a' : '' }) + t(106 + i * 134, 38, p, { size: 19, fill: C([0, 1, 3][i]) }) + t(106 + i * 134, 98, String(n)[i], { size: 50, fill: i === hot ? HOT : '' })).join(''));
const placeRows = (ns, best) => svg(ns.length * 52 + 12, ns.map((n, r) => `<g class="a">${n === best ? rect(130, 6 + r * 52, 220, 46, { stroke: YES, sw: 4 }) : ''}${String(n).split('').map((d, i) => t(180 + i * 60, 40 + r * 52, d, { size: 34, fill: n === best ? YES : '' })).join('')}</g>`).join(''));

function shape(points, { labels = [], count = false } = {}) {
  const cx = points.reduce((a, p) => a + p[0], 0) / points.length, cy = points.reduce((a, p) => a + p[1], 0) / points.length;
  let out = `<polygon points="${points.join(' ')}" style="fill:color-mix(in srgb,var(--b) 55%,#fff);stroke:var(--ink);stroke-width:4;stroke-linejoin:round"/>`;
  points.forEach((p, i) => {
    const q = points[(i + 1) % points.length], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, d = Math.hypot(mx - cx, my - cy) || 1, x = mx + (mx - cx) / d * 30, y = my + (my - cy) / d * 24 + 8;
    if (count) out += `<g class="a">${line(...p, ...q, { stroke: HOT, sw: 7 })}${t(x, y, i + 1, { fill: HOT })}</g>`;
    else if (labels[i]) out += t(x, y, labels[i], { size: 22 });
  });
  return svg(240, out);
}
const polygon = (n, turn = -Math.PI / 2, r = 84) => Array.from({ length: n }, (_, i) => [240 + r * Math.cos(turn + i * 2 * Math.PI / n), 118 + r * Math.sin(turn + i * 2 * Math.PI / n)].map(v => +v.toFixed(1)));
function box(w, h, unit, walk) {
  const k = Math.min(260 / w, 130 / h), a = w * k, b = h * k, x = (W - a) / 2, y = 44, side = (s, i) => (walk ? `<g class="a">${s}</g>` : s);
  const c = walk ? HOT : 'var(--ink)';
  return svg(y + b + 46, rect(x, y, a, b, { rx: 0, fill: 'color-mix(in srgb,var(--b) 55%,#fff)' }) + [
    [x, y, x + a, y, W / 2, y - 14, w], [x + a, y, x + a, y + b, x + a + 44, y + b / 2 + 8, h], [x + a, y + b, x, y + b, W / 2, y + b + 32, w], [x, y + b, x, y, x - 44, y + b / 2 + 8, h],
  ].map(([x1, y1, x2, y2, tx, ty, v], i) => side(line(x1, y1, x2, y2, { stroke: c, sw: walk ? 7 : 3 }) + (walk || i < 2 ? t(tx, ty, `${v} ${unit}`, { size: 21, fill: walk ? HOT : '' }) : ''))).join(''));
}
function grid(w, h, count) {
  const k = Math.min(400 / w, 200 / h, 46), x = (W - w * k) / 2;
  let out = '';
  for (let r = 0; r < h; r++) { let row = ''; for (let c = 0; c < w; c++) row += rect(x + c * k, 8 + r * k, k, k, { rx: 0, fill: count ? 'color-mix(in srgb,var(--a) 60%,#fff)' : 'color-mix(in srgb,var(--b) 55%,#fff)' }); out += count ? `<g class="a">${row}${t(x + w * k + 30, 8 + r * k + k * .68, (r + 1) * w, { size: 20, fill: HOT })}</g>` : row; }
  return svg(h * k + 18, out);
}
function clock(h, m, { hot = '', half = W / 2, scale = 1 } = {}) {
  const c = half, y = 112, R = 100 * scale, hand = (deg, len, sw, color, cls) => line(c, y, +(c + len * Math.sin(deg * Math.PI / 180)).toFixed(1), +(y - len * Math.cos(deg * Math.PI / 180)).toFixed(1), { sw, stroke: color, cls });
  let out = dot(c, y, R, { fill: '#fff', stroke: 'var(--ink)' });
  for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; out += t(+(c + R * .82 * Math.sin(a)).toFixed(1), +(y - R * .82 * Math.cos(a) + 7).toFixed(1), i, { size: 19 }); }
  for (let i = 0; i < 60; i += 5) if (hot === 'minute' && i && i <= m) { const a = i * Math.PI / 30; out += t(+(c + R * 1.17 * Math.sin(a)).toFixed(1), +(y - R * 1.17 * Math.cos(a) + 6).toFixed(1), i, { size: 15, fill: HOT, cls: 'a' }); }
  return svg(hot === 'minute' && m >= 25 ? 248 : 232, `<g transform="translate(0 4)">${out}${hand(h * 30 + m / 2, R * .5, 9, hot === 'hour' ? HOT : 'var(--ink)', hot === 'hour' ? 'a' : '')}${hand(m * 6, R * .7, 5, hot === 'minute' ? HOT : 'var(--ink)', '')}${dot(c, y, 6, { fill: 'var(--ink)' })}</g>`);
}
function ruler(from, to, count) {
  const x = v => 30 + v * 42;
  let out = rect(x(from), 34, x(to) - x(from), 26, { rx: 12, fill: HOT }) + rect(12, 84, 456, 64, { rx: 6, fill: 'color-mix(in srgb,var(--b) 50%,#fff)' });
  for (let i = 0; i <= 10; i++) out += line(x(i), 84, x(i), 106) + t(x(i), 134, i, { size: 20 });
  for (const e of [from, to]) out += `<line x1="${x(e)}" y1="62" x2="${x(e)}" y2="84" style="stroke:var(--ink);stroke-width:2;stroke-dasharray:3 4"/>`;
  if (count) for (let i = from; i < to; i++) out += `<g class="a"><path d="M${x(i)} 30Q${x(i) + 21} 4 ${x(i + 1)} 30" style="fill:none;stroke:${HOT};stroke-width:3"/>${t(x(i) + 21, 54, i - from + 1, { size: 18, fill: '#fff' })}</g>`;
  return svg(156, out);
}
function graph(title, names, vals, { hot = [], step = 2 } = {}) {
  const top = Math.ceil(Math.max(...vals) / step) * step, y = v => 210 - v / top * 160, s = 380 / names.length;
  let out = t(W / 2, 26, title, { size: 21 });
  for (let v = 0; v <= top; v += step) out += line(70, y(v), 460, y(v), { stroke: '#0002', sw: 1.5 }) + t(58, y(v) + 7, v, { size: 18, anchor: 'end' });
  names.forEach((n, i) => { const x = 78 + i * s, on = hot.includes(i); out += rect(x + 10, y(vals[i]), s - 20, 210 - y(vals[i]), { rx: 4, sw: 0, fill: hot.length && !on ? '#cfd4da' : C(i) }) + t(x + s / 2, 236, n, { size: 18 }) + (on ? t(x + s / 2, y(vals[i]) + 25, vals[i], { size: 22, fill: '#fff', cls: 'a' }) : ''); });
  return svg(248, out);
}
const STAR = (x, y, cls, fill = 'var(--b)') => `<polygon class="${cls}" points="${Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 6 : 14, a = i * Math.PI / 5; return `${(x + r * Math.sin(a)).toFixed(1)},${(y - r * Math.cos(a)).toFixed(1)}`; }).join(' ')}" style="fill:${fill};stroke:var(--ink);stroke-width:1.5"/>`;
const pictograph = (title, names, icons, each, hot = -1) => svg(names.length * 42 + 86, t(W / 2, 26, title, { size: 21 }) + names.map((n, r) => line(20, 44 + r * 42, 460, 44 + r * 42, { stroke: '#0002', sw: 1.5 }) + t(24, 72 + r * 42, n, { size: 20, anchor: 'start', fill: r === hot ? HOT : '' }) + Array.from({ length: icons[r] }, (_, i) => STAR(160 + i * 40, 65 + r * 42, r === hot ? 'a' : '', C(r))).join('')).join('') + STAR(150, names.length * 42 + 66, '') + t(172, names.length * 42 + 73, `= ${each} books`, { size: 20, anchor: 'start' }));
const table = (head, rows, hot = []) => { const cw = W / head.length - 6; return svg((rows.length + 1) * 44 + 8, [head, ...rows].map((r, i) => r.map((c, j) => { const on = hot.some(([a, b]) => a === i - 1 && b === j); return rect(8 + j * cw, 4 + i * 44, cw, 44, { rx: 0, stroke: on ? HOT : '#0004', sw: on ? 5 : 1.5, cls: on ? 'a' : '', fill: i ? '#fff' : 'color-mix(in srgb,var(--b) 55%,#fff)' }) + t(8 + (j + .5) * cw, 34 + i * 44, c, { size: 20, fill: on ? HOT : '' }); }).join('')).join('')); };
const COLORS = { red: '#c93c38', blue: '#3467b8', green: '#2a7a45', yellow: '#f0c33c' };
// order lists every marble; `count` numbers each colour in turn.
function bag(order, count) {
  const seen = {};
  return svg(196, `<path d="M130 20Q240 40 350 20Q430 190 350 186H130Q50 190 130 20Z" style="fill:#fff;stroke:var(--ink);stroke-width:4"/>` + order.map((c, i) => { const x = 140 + i % 6 * 40, y = 66 + Math.floor(i / 6) * 40; seen[c] = (seen[c] || 0) + 1; return `<g class="${count ? 'a' : ''}">${dot(x, y, 16, { fill: COLORS[c] })}${count ? t(x, y + 6, seen[c], { size: 17, fill: c === 'yellow' ? '#333' : '#fff' }) : ''}</g>`; }).join(''));
}
// Two bars for "how many more".
const compare = (a, an, b, bn, mark) => { const k = 330 / Math.max(a, b), x = 110, diff = Math.abs(a - b), lo = Math.min(a, b), low = a > b ? 78 : 14; return svg(150, [[a, an, 14], [b, bn, 78]].map(([v, n, y]) => t(100, y + 32, n, { size: 20, anchor: 'end' }) + rect(x, y, v * k, 46, { fill: C(y > 14 ? 2 : 0) }) + t(x + v * k / 2, y + 32, v, { fill: '#fff' })).join('') + (mark ? `<g class="a">${rect(x + lo * k, low, diff * k, 46, { fill: 'none', stroke: NO, sw: 4 })}${t(x + (lo + diff / 2) * k, low + 32, mark, { fill: NO })}</g>` : '')); };
module.exports = { lines, groups, column, chain, roundLine, fractionBar, fractionBars, blocks, places, placeRows, shape, polygon, box, grid, clock, ruler, graph, pictograph, table, bag, compare };
