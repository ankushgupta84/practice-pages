/* ---------- shared by the shape, reading and math teaching pages: changing colors, and a cheer every 10 questions ---------- */
// accent, a, b, background from, background to. In shape puzzles a and b carry meaning, so they always contrast.
const PALETTES = [
  ['#1b7a91', '#1fa9bd', '#ffc64f', '#b9ecf3', '#ffe2b8'], ['#bf4229', '#f4734d', '#ffd84a', '#ffcdbb', '#fff0a8'], ['#6846bd', '#8c6ae6', '#ffd23f', '#d9caff', '#ffd9ea'],
  ['#2860bd', '#3d86ee', '#ffb74a', '#bfdaff', '#fbd8f0'], ['#28763f', '#3aae5f', '#ffda45', '#bff0ca', '#fff0a8'], ['#b02d79', '#e4559f', '#8ee5d5', '#ffc6e2', '#cff6ee'],
];
const usePalette = n => PALETTES[n % PALETTES.length].forEach((v, i) => document.documentElement.style.setProperty(['--accent', '--a', '--b', '--bg1', '--bg2'][i], v));

const small = (x, y, k, color, dark, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -k : k} ${k})">${thumb(0, 0, color, dark)}</g>`;
const thumb = (x, y, color, dark) => `<g transform="translate(${x} ${y})"><g class="thumb" fill="${color}" stroke="${dark}" stroke-width="4" stroke-linejoin="round"><path d="M-10 2C-12-14-4-24-6-38C-6-48 10-48 11-36C12-26 9-18 8-10H24C34-10 34 2 26 4C33 7 31 17 24 17C29 21 26 30 19 29C20 36 14 38 8 38H-8C-18 38-22 30-22 20C-22 10-16 6-10 2Z"/><path d="M12 4H24M11 17H23M9 29H18" fill="none" stroke-width="3" stroke-linecap="round"/></g></g>`;
const HEROES = {
  duck: { call: 'Quack, quack, quaaaack!', art: `
    <path d="M118 268C60 268 40 226 52 190C62 160 90 150 130 152C186 154 214 178 206 216C200 252 172 268 118 268Z" fill="#35b8a6" stroke="#176b60" stroke-width="5"/>
    <path d="M56 196C36 190 26 176 24 160C44 160 62 168 72 182Z" fill="#35b8a6" stroke="#176b60" stroke-width="5" stroke-linejoin="round"/>
    <path d="M86 236C108 254 156 256 180 234C178 212 160 196 132 196C104 196 88 212 86 236Z" fill="#c9f5e4"/>
    <path d="M100 266L92 288H122L114 266M150 266L144 288H174L164 264" fill="#ff9d2e" stroke="#b05f08" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="132" cy="106" rx="60" ry="58" fill="#35b8a6" stroke="#176b60" stroke-width="5"/>
    <path d="M92 152C116 168 152 168 176 150L180 166C152 184 112 184 88 168Z" fill="#ff5d8f" stroke="#a82455" stroke-width="4" stroke-linejoin="round"/><path d="M100 170L88 206L112 200L118 176Z" fill="#ff5d8f" stroke="#a82455" stroke-width="4" stroke-linejoin="round"/>
    <g class="hat"><path d="M70 72C80 34 184 34 194 72Z" fill="#ffd23f" stroke="#b58600" stroke-width="5" stroke-linejoin="round"/><path d="M54 76C90 62 174 62 212 76C204 90 62 90 54 76Z" fill="#ffd23f" stroke="#b58600" stroke-width="5" stroke-linejoin="round"/></g>
    <g class="eyes"><circle cx="112" cy="104" r="12" fill="#fff"/><circle cx="154" cy="104" r="12" fill="#fff"/><circle cx="115" cy="105" r="7" fill="#20323a"/><circle cx="151" cy="105" r="7" fill="#20323a"/><circle cx="117" cy="102" r="2.5" fill="#fff"/><circle cx="153" cy="102" r="2.5" fill="#fff"/></g>
    <circle cx="90" cy="126" r="9" fill="#ff8fa8" opacity=".6"/><circle cx="176" cy="126" r="9" fill="#ff8fa8" opacity=".6"/>
    <g class="jaw"><path d="M106 129C112 166 154 166 160 129Z" fill="#e0791a" stroke="#b05f08" stroke-width="4" stroke-linejoin="round"/></g><path d="M100 128C112 112 154 112 166 128C152 138 114 138 100 128Z" fill="#ff9d2e" stroke="#b05f08" stroke-width="4" stroke-linejoin="round"/>
    <g class="arm"><path d="M190 214C206 210 216 200 222 186" fill="none" stroke="#176b60" stroke-width="30" stroke-linecap="round"/><path d="M190 214C206 210 216 200 222 186" fill="none" stroke="#35b8a6" stroke-width="21" stroke-linecap="round"/>${thumb(228, 150, '#35b8a6', '#176b60')}</g>` },
  frog: { call: 'Ribbit, ribbit... BURP! Excuse me!', art: `
    <ellipse cx="130" cy="214" rx="72" ry="58" fill="#8bd450" stroke="#3f7d1c" stroke-width="5"/><ellipse cx="130" cy="222" rx="46" ry="42" fill="#eefbc6"/>
    <path d="M72 236C40 232 30 262 44 284H96C104 262 94 240 72 236ZM188 236C220 232 230 262 216 284H164C156 262 166 240 188 236Z" fill="#8bd450" stroke="#3f7d1c" stroke-width="5" stroke-linejoin="round"/>
    <path d="M64 214C52 224 50 238 56 250" fill="none" stroke="#3f7d1c" stroke-width="26" stroke-linecap="round"/><path d="M64 214C52 224 50 238 56 250" fill="none" stroke="#8bd450" stroke-width="17" stroke-linecap="round"/>
    <circle cx="88" cy="66" r="27" fill="#8bd450" stroke="#3f7d1c" stroke-width="5"/><circle cx="172" cy="66" r="27" fill="#8bd450" stroke="#3f7d1c" stroke-width="5"/>
    <ellipse cx="130" cy="112" rx="82" ry="54" fill="#8bd450" stroke="#3f7d1c" stroke-width="5"/><path d="M66 76C80 62 180 62 194 76L188 92H72Z" fill="#8bd450"/>
    <g class="eyes"><circle cx="88" cy="66" r="17" fill="#fff"/><circle cx="172" cy="66" r="17" fill="#fff"/><circle cx="92" cy="67" r="9" fill="#26330f"/><circle cx="168" cy="67" r="9" fill="#26330f"/><circle cx="95" cy="63" r="3" fill="#fff"/><circle cx="171" cy="63" r="3" fill="#fff"/></g>
    <circle cx="70" cy="120" r="11" fill="#ff8fa8" opacity=".6"/><circle cx="190" cy="120" r="11" fill="#ff8fa8" opacity=".6"/>
    <g class="jaw"><path d="M92 122C104 156 156 156 168 122Z" fill="#a83250" stroke="#3f7d1c" stroke-width="4" stroke-linejoin="round"/><path d="M112 142C120 134 140 134 148 142C140 149 120 149 112 142Z" fill="#ff7f9c"/></g><path class="tongue" pathLength="1" d="M132 144C150 190 40 200 22 120C14 80 20 40 34 14" fill="none" stroke="#ff7f9c" stroke-width="13" stroke-linecap="round"/><path d="M84 120C104 128 156 128 176 120" fill="none" stroke="#3f7d1c" stroke-width="5" stroke-linecap="round"/>
    <path d="M130 176L98 160V194ZM130 176L162 160V194Z" fill="#7b5be0" stroke="#40289a" stroke-width="4" stroke-linejoin="round"/><circle cx="130" cy="177" r="9" fill="#ffd23f" stroke="#40289a" stroke-width="4"/>
    <g class="arm"><path d="M196 208C214 204 222 194 226 184" fill="none" stroke="#3f7d1c" stroke-width="26" stroke-linecap="round"/><path d="M196 208C214 204 222 194 226 184" fill="none" stroke="#8bd450" stroke-width="17" stroke-linecap="round"/>${thumb(230, 150, '#8bd450', '#3f7d1c')}</g>` },
  octopus: { call: 'Eight thumbs up! I ran out of arms!', art: `
    ${[[24, 92], [14, 156], [30, 218], [82, 262]].flatMap(([x, y]) => [[x, y, true], [270 - x, y, false]]).map(([x, y, left], i) => `<g class="limb" style="animation-delay:${-i * .13}s"><path d="M${left ? 112 : 158} 176Q${left ? 74 : 196} ${y + 44} ${x} ${y + 12}" fill="none" stroke="#6a2f9c" stroke-width="22" stroke-linecap="round"/><path d="M${left ? 112 : 158} 176Q${left ? 74 : 196} ${y + 44} ${x} ${y + 12}" fill="none" stroke="#b57be8" stroke-width="14" stroke-linecap="round"/>${small(x, y - 6, .52, '#b57be8', '#6a2f9c', left)}</g>`).join('')}
    <path d="M70 120C70 26 200 26 200 120C200 160 192 196 135 198C78 196 70 160 70 120Z" fill="#b57be8" stroke="#6a2f9c" stroke-width="5"/><circle cx="98" cy="66" r="7" fill="#d9b3fa"/><circle cx="118" cy="56" r="4" fill="#d9b3fa"/>
    <g class="eyes"><circle cx="110" cy="108" r="19" fill="#fff"/><circle cx="160" cy="108" r="19" fill="#fff"/><circle cx="116" cy="112" r="9" fill="#2a163a"/><circle cx="154" cy="104" r="9" fill="#2a163a"/></g><circle cx="160" cy="108" r="24" fill="none" stroke="#e0a100" stroke-width="5"/><path d="M182 118Q196 140 188 164" fill="none" stroke="#e0a100" stroke-width="3"/>
    <g class="jaw"><path d="M116 156C122 182 150 182 156 156Z" fill="#7a2348"/></g><path class="tash" d="M136 146C122 130 104 142 100 152C94 162 82 158 84 148C74 164 92 176 108 166C120 162 130 156 136 152C142 156 152 162 164 166C180 176 198 164 188 148C190 158 178 162 172 152C168 142 150 130 136 146Z" fill="#4a2b16"/>` },
  toaster: { call: 'DING! Toast-ally awesome!', art: `
    <g class="toast"><path d="M86 132V72C62 62 70 30 100 34C116 24 154 24 170 34C200 30 208 62 184 72V132Z" fill="#f3bd6d" stroke="#8a5418" stroke-width="5" stroke-linejoin="round"/><path d="M92 62H130L126 78H100ZM140 62H178L170 78H144ZM128 65H142" fill="#1f2a37" stroke="#1f2a37" stroke-width="4" stroke-linejoin="round"/><path d="M118 94Q135 108 152 94" fill="none" stroke="#8a5418" stroke-width="5" stroke-linecap="round"/></g>
    <path d="M88 256V280M176 256V280" stroke="#46525e" stroke-width="12"/><path d="M58 292C56 274 78 270 98 274V292ZM166 292V274C186 270 208 274 206 292Z" fill="#e8396b" stroke="#8e1539" stroke-width="4" stroke-linejoin="round"/>
    <rect x="46" y="122" width="178" height="140" rx="34" fill="#4aa8f0" stroke="#1c578c" stroke-width="5"/><rect x="74" y="122" width="122" height="13" rx="6" fill="#1c578c"/><path d="M62 160V220" stroke="#a9dbff" stroke-width="8" stroke-linecap="round"/>
    <g class="eyes"><circle cx="110" cy="178" r="17" fill="#fff"/><circle cx="160" cy="178" r="13" fill="#fff"/><circle cx="114" cy="180" r="9" fill="#1f2a37"/><circle cx="157" cy="180" r="7" fill="#1f2a37"/></g>
    <g class="jaw"><path d="M104 208C112 246 158 246 166 208Z" fill="#8e1539" stroke="#1c578c" stroke-width="4" stroke-linejoin="round"/><path d="M118 210H134V221H118ZM138 210H152V221H138Z" fill="#fff"/></g>
    <g class="arm"><path d="M218 214C234 210 238 200 238 190" fill="none" stroke="#1c578c" stroke-width="18" stroke-linecap="round"/><path d="M218 214C234 210 238 200 238 190" fill="none" stroke="#4aa8f0" stroke-width="10" stroke-linecap="round"/>${thumb(240, 156, '#4aa8f0', '#1c578c')}</g>` },
};
const CAST = Object.keys(HEROES);
const TICKLES = ['Boing!', 'Hee hee! That tickles!', 'Whoooaaa!', 'Oops, I lost a sock!', 'Do it again!', 'Wibble wobble!', 'My tummy went bloop!'];
const YES = ['Yes, you got it!', 'Yes! Super duper pooper scooper!', 'Yes! Pickles and pancakes, you did it!', 'Yes! Bingo bongo!', 'Yes! Your brain is on fire!', 'Yes! High five with a noodle!', 'Yes! Wowza bowza!', 'Yes! Holy guacamole!'];
const pageNumber = () => +DATA.id.split('-')[1];
const cheerWord = id => YES[(id * 3 + pageNumber()) % YES.length];
const JOKES = {
  practice: [["Why can't you send a circle to the corner?", "It doesn't have one!"], ['What do you call a hexagon that ran away?', 'A hexa-GONE!'], ['How do you make a pattern laugh?', 'Tickle, skip, tickle, skip, tickle, skip!'], ["What is a duck's favorite shape?", 'A quack-tangle!'], ['How did the square win the race?', 'It cut every corner!'], ['Why was the puzzle piece dancing?', 'It finally fit in!'], ['Why did the arrow get a sore finger?', 'It was pointing all day!'], ['What did the star say after its bath?', 'Now I can really shine!']],
  math: [['Why did the number 10 need a nap?', 'It was tired of carrying the 1!'], ["What is a duck's favorite kind of math?", 'Quack-tions!'], ['What did the 2 say to the 4?', "You're twice the number I am!"], ['Why does everyone invite the plus sign?', 'It always adds to the fun!'], ['What do you call a triangle in a mud puddle?', 'A dirty-angle!'], ['Why did the clock get in trouble?', "It couldn't keep its hands still!"], ['Why is the ruler so bossy?', 'It thinks it rules!'], ['What did the zero say to the eight?', 'Nice belt!']],
  reading: [['Why is a book never cold?', 'It always wears a jacket!'], ["What is a frog's favorite thing to do with a book?", 'Read it! Read it! Read it!'], ['What did the comma say to the period?', 'You always stop the fun!'], ['Which letter is always surprised?', 'O!'], ['Why does the question mark bend over?', 'It is looking for the answer!'], ['Why was the sentence so sleepy?', "It was full of z's!"], ['Which letter do pirates love?', 'You think it is R, but it is the C!'], ['Why did the word go to the doctor?', 'It had a bad spell!']],
};
const CHEER_CSS = `
#cheer{position:fixed;inset:0;z-index:9;display:grid;place-items:center;overflow:hidden;background:radial-gradient(circle at 50% 42%,#fffdf2,var(--bg1) 48%,var(--bg2));animation:cheer-fade .3s both}
#cheer .stage{zoom:var(--zoom);display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;position:relative}
#cheer .bubble{background:#fff;border:5px solid var(--accent);border-radius:34px;padding:16px 38px;font-size:36px;font-weight:700;line-height:1.25;position:relative;animation:cheer-pop .5s .55s cubic-bezier(.3,1.6,.5,1) both}
#cheer .bubble small{display:block;font-size:22px}#cheer .bubble:after{content:"";position:absolute;left:50%;bottom:-19px;width:26px;height:26px;margin-left:-15px;background:#fff;border:solid var(--accent);border-width:0 5px 5px 0;transform:rotate(45deg)}
#cheer .row2{display:flex;align-items:center;justify-content:center;gap:34px}#cheer .poke{display:block;padding:0}#cheer .hero{display:block;width:340px;height:372px;overflow:visible;animation:cheer-in .8s cubic-bezier(.3,1.5,.5,1) both}#cheer .hero.frog{animation-name:cheer-hop}#cheer .hero.octopus{animation-name:cheer-spin}#cheer .all .hero{width:215px;height:236px}#cheer .all{gap:16px;padding-top:60px;padding-bottom:20px}
#cheer .joke{width:300px;background:#fff;border:5px dashed var(--a);border-radius:28px;padding:18px 20px;font-size:23px;font-weight:700;line-height:1.3;display:flex;flex-direction:column;gap:14px;align-items:center;animation:cheer-pop .5s 1.5s cubic-bezier(.3,1.6,.5,1) both}#cheer .joke button{background:var(--accent);color:#fff;border-radius:999px;padding:9px 22px;font-size:20px}#cheer .joke b{color:var(--accent);font-size:26px;animation:cheer-pop .5s cubic-bezier(.3,1.8,.5,1) both}
#cheer .hat{transform-box:fill-box;transform-origin:center;animation:cheer-hat 2.6s 1.9s ease-in-out infinite}#cheer .tongue{stroke-dasharray:1.2;stroke-dashoffset:1.2;animation:cheer-tongue 3s 1.8s infinite}
#cheer .toast{animation:cheer-toast 2.4s .7s cubic-bezier(.3,.6,.5,1) infinite both;transform-box:fill-box;transform-origin:center}#cheer .limb{transform-box:fill-box;transform-origin:center;animation:cheer-limb .7s ease-in-out infinite alternate}#cheer .tash{transform-box:fill-box;transform-origin:center;animation:cheer-tash .35s 1s infinite alternate}
#cheer .all .body{animation:cheer-dance .56s ease-in-out infinite alternate}#cheer .all .poke:nth-child(even) .body{animation-delay:-.56s}
#cheer .chick{position:absolute;bottom:0;left:-120px;width:92px;height:100px;overflow:visible}#cheer .food{position:absolute;top:-70px;font-size:44px}
@keyframes cheer-spin{from{transform:scale(0) rotate(-900deg)}}@keyframes cheer-hat{0%,50%,100%{transform:none}22%{transform:translateY(-95px) rotate(400deg)}42%{transform:translateY(0) rotate(720deg)}43%{transform:rotate(0)}47%{transform:scale(1.15,.7)}}@keyframes cheer-tongue{0%,30%,100%{stroke-dashoffset:1.2}12%,20%{stroke-dashoffset:.2}}
@keyframes cheer-toast{0%,8%{transform:translateY(66px)}35%{transform:translateY(-62px) rotate(180deg)}62%{transform:translateY(0) rotate(360deg)}100%{transform:rotate(360deg)}}@keyframes cheer-limb{from{transform:rotate(-7deg)}to{transform:rotate(9deg) translateY(-6px)}}@keyframes cheer-tash{to{transform:scaleX(1.12) rotate(4deg)}}@keyframes cheer-dance{from{transform:rotate(-11deg) translateY(0)}50%{transform:translateY(-22px)}to{transform:rotate(11deg)}}
#cheer .body{animation:cheer-bob 1.1s 1s ease-in-out infinite;transform-origin:50% 100%;transform-box:fill-box}
#cheer .jaw{transform-box:fill-box;transform-origin:50% 0;animation:cheer-talk .15s .65s 7 alternate both}#cheer .arm{transform-box:fill-box;transform-origin:0 100%;animation:cheer-arm .6s 1s cubic-bezier(.3,1.7,.5,1) both}
#cheer .thumb{transform-box:fill-box;transform-origin:50% 100%;animation:cheer-wag .5s 1.7s 6 alternate ease-in-out}#cheer .eyes{transform-box:fill-box;transform-origin:center;animation:cheer-blink 2.6s 1.4s infinite}
#cheer .bit{position:absolute;top:-30px;border-radius:4px}#cheer .sound{position:absolute;right:26px;top:20px;font-size:22px;zoom:var(--zoom)}
@keyframes cheer-fade{from{opacity:0}}@keyframes cheer-pop{from{opacity:0;transform:scale(.3)}}@keyframes cheer-in{from{transform:translateY(110%) rotate(-12deg)}}@keyframes cheer-hop{0%{transform:translate(-230%,0)}30%{transform:translate(-120%,-45%)}55%{transform:translate(-60%,0)}78%{transform:translate(-20%,-30%)}100%{transform:none}}
@keyframes cheer-bob{50%{transform:scale(1.03,.96)}}@keyframes cheer-talk{from{transform:scaleY(.15)}}@keyframes cheer-arm{from{transform:rotate(75deg) scale(.4)}}@keyframes cheer-wag{to{transform:rotate(-13deg)}}@keyframes cheer-blink{0%,92%,100%{transform:none}96%{transform:scaleY(.1)}}`;
document.head.append(Object.assign(document.createElement('style'), { textContent: CHEER_CSS }));

/* Sounds are made in the browser, so there are no files to load. */
const SOUND = 'practice-sound'; // must not start with "hicap-": those keys hold saved sessions
let audio = null, cheering = false;
const soundOn = () => localStorage.getItem(SOUND) !== 'off';
// who: a character, 'all' for the finish, or 'boing' for a tickle.
function playSounds(who) {
  if (!soundOn()) return;
  audio = audio || new AudioContext();
  audio.resume();
  const t0 = audio.currentTime + (who === 'boing' ? .01 : .65);
  const note = (at, len, type, from, to, loud, filter) => {
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = type; o.frequency.setValueAtTime(from, at); o.frequency.exponentialRampToValueAtTime(to, at + len);
    g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(loud, at + .02); g.gain.exponentialRampToValueAtTime(.0001, at + len);
    if (filter) { const f = audio.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = filter; f.Q.value = 2.5; o.connect(f).connect(g); } else o.connect(g);
    g.connect(audio.destination); o.start(at); o.stop(at + len + .02);
  };
  const tune = (at, notes, step) => notes.forEach((f, i) => f && note(at + i * step, step * .95, 'triangle', f, f, .16));
  if (who === 'boing') { note(t0, .12, 'sine', 180, 720, .3); note(t0 + .12, .3, 'sine', 720, 240, .3); return; }
  if (who === 'duck') [0, .28, .56].forEach((d, i) => { const len = i === 2 ? .5 : .19; note(t0 + d, len, 'sawtooth', 340, 180, .5, 1150); note(t0 + d, len, 'square', 335, 178, .18, 2100); });
  if (who === 'frog') { [0, .35].forEach(d => { for (let k = 0; k < 7; k++) note(t0 + d + k * .035, .04, 'sawtooth', 150 + k * 16, 170 + k * 16, .5, 700); }); for (let k = 0; k < 14; k++) note(t0 + .85 + k * .045, .05, 'sawtooth', 95 - k * 2 + k % 3 * 14, 80 - k * 2, .6, 420); }
  if (who === 'octopus') for (let k = 0; k < 8; k++) note(t0 + k * .11, .12, 'sine', 260 + k * 60, 420 + k * 75, .28);
  if (who === 'toaster') { note(t0, .1, 'square', 120, 90, .2); [1568, 2093].forEach(f => note(t0 + .12, .9, 'sine', f, f, .16)); }
  if (who === 'all') tune(t0, [392, 523, 0, 523, 587, 659, 0, 392, 440, 698, 0, 659, 587, 494, 523, 0, 784, 1047], .15);
  else tune(t0 + 1.6, [523, 659, 784, 1047], .13);
}

function cheer(who, line, detail, button, joke) {
  document.getElementById('cheer')?.remove();
  cheering = true; app.inert = true;
  const el = document.createElement('div'), label = () => (soundOn() ? '🔊 Sound on' : '🔇 Sound off'), all = who === 'all';
  const hero = w => `<button class="poke" aria-label="Tickle the ${w}"><svg class="hero ${w}" viewBox="0 0 270 295" aria-hidden="true"><g class="body">${HEROES[w].art}</g></svg></button>`;
  el.id = 'cheer'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', line);
  el.innerHTML = `<button class="soft sound">${label()}</button><div class="stage"><div class="bubble"><span>${all ? 'Everybody do the wiggle dance!' : HEROES[who].call}</span><br>${line}<small>${detail}</small></div>
    <div class="row2 ${all ? 'all' : ''}">${all ? CAST.map(hero).join('') : hero(who)}${joke ? `<div class="joke">${joke[0]}<button>Tell me!</button></div>` : ''}</div><button class="go">${button}</button></div>`;
  document.body.append(el);
  for (let i = 0; i < 70; i++) {
    const b = document.createElement('i'), size = 8 + i % 4 * 4;
    b.className = 'bit';
    b.style.cssText = `left:${(i * 37) % 100}%;width:${size}px;height:${size * (i % 2 ? 1 : 1.8)}px;background:${PALETTES[i % 6][i % 3 ? 1 : 2]}`;
    el.prepend(b);
    b.animate([{ transform: 'translateY(0) rotate(0)' }, { transform: `translate(${(i % 7 - 3) * 25}px,${innerHeight + 80}px) rotate(${360 + i * 25}deg)` }], { duration: 2600 + i % 9 * 260, delay: 400 + i % 11 * 130, easing: 'cubic-bezier(.3,.2,.7,1)', fill: 'both' });
  }
  ['🍌', '🧦', '🥒', '🍕', '🧀', '🥕', '🍩', '🧦', '🍉'].forEach((food, i) => { // it rains snacks and lost socks
    const f = Object.assign(document.createElement('i'), { className: 'food', textContent: food });
    f.style.left = `${4 + i * 11}%`; el.prepend(f);
    f.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${innerHeight + 140}px) rotate(${(i % 2 ? 1 : -1) * 500}deg)` }], { duration: 3200 + i % 4 * 500, delay: 700 + i * 5 % 9 * 260, easing: 'ease-in', fill: 'both' });
  });
  if (who === 'duck') for (let i = 0; i < 4; i++) { // her ducklings march past
    el.insertAdjacentHTML('beforeend', `<svg class="chick" viewBox="0 0 270 295" aria-hidden="true">${HEROES.duck.art}</svg>`);
    el.lastChild.animate(Array.from({ length: 41 }, (_, k) => ({ transform: `translate(${(innerWidth + 240) * k / 40}px,${k % 2 ? -16 : 0}px) rotate(${k % 2 ? 9 : -9}deg)` })), { duration: 7000, delay: 1800 + i * 480, fill: 'both' });
  }
  let pokes = 0;
  el.querySelectorAll('.poke').forEach(b => { b.onclick = () => {
    el.querySelector('.bubble span').textContent = TICKLES[pokes++ % TICKLES.length];
    b.animate([[{ transform: 'none' }, { transform: 'scale(1.25,.6)' }, { transform: 'translateY(-60px) scale(.85,1.2)' }, { transform: 'none' }], [{ transform: 'none' }, { transform: 'rotate(360deg)' }], [0, -18, 16, -12, 8, 0].map(d => ({ transform: `rotate(${d}deg)` }))][pokes % 3], { duration: 650, easing: 'ease-in-out' });
    playSounds('boing');
  }; });
  const tell = el.querySelector('.joke button');
  if (tell) tell.onclick = () => { tell.replaceWith(Object.assign(document.createElement('b'), { textContent: joke[1] })); playSounds('boing'); go.focus(); };
  const [sound, go] = [el.querySelector('.sound'), el.querySelector('.go')];
  sound.onclick = () => { localStorage.setItem(SOUND, soundOn() ? 'off' : 'on'); sound.textContent = label(); if (!soundOn() && audio) audio.suspend(); };
  go.onclick = () => { el.remove(); cheering = false; app.inert = false; draw(); };
  go.focus();
  playSounds(who);
}

// Called after the next arrow. `from` is the question he just left, or null in the practice-again round.
function maybeCheer(from, total) {
  if (from === null) { if (s.phase === 'stats' && !toFix().length) cheer('all', 'You fixed them all!', 'Every one you missed is right now.', 'See my results'); return; }
  const n = from + 1, end = n === total;
  s.cheered = s.cheered || []; // sessions saved before cheers were added have no list
  if ((n % 10 && !end) || s.cheered.includes(n)) return;
  s.cheered.push(n); save();
  const first = Math.max(0, n - 10), right = s.answers.slice(first, n).filter((_, k) => isRight(first + k)).length, good = right >= 7;
  const line = end ? 'You finished!' : good ? "Hey, you're doing great!" : 'Nice hard work! My brain is sweaty too!';
  const detail = good ? `You got ${right} of the last ${n - first} right. Thumbs up!` : 'Tricky ones help you learn. Thumbs up for trying!';
  if (end) { cheer('all', line, detail, 'See my results'); return; }
  const page = pageNumber(), turn = n / 10, jokes = JOKES[DATA.id.split('-')[0]];
  cheer(CAST[(page * 3 + turn) % 4], line, detail, 'Keep going', jokes[(page * 3 + turn) % jokes.length]);
}
