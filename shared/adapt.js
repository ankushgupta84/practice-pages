/* ---------- choosing what comes next ---------- */
// A profile holds a level from 1 to 3 for each skill, and lasts from page to page.
// recent: last six first tries. run: rights (+) or misses (-) in a row at this level. ease: the skill to go easier on next.
const newProfile = (skills, level) => ({ level: Object.fromEntries(skills.map(k => [k, level])), recent: {}, run: {}, missed: [], ease: null });

function step(p, skill, by) { p.level[skill] = Math.min(3, Math.max(1, p.level[skill] + by)); p.run[skill] = 0; }

// Two misses in a row, or two on the same skill, make it easier. Three rights in a row on a skill make that skill harder.
function learn(p, skill, right) {
  const run = p.run[skill] || 0;
  p.recent[skill] = [...(p.recent[skill] || []), right ? 1 : 0].slice(-6);
  p.ease = null;
  if (right) {
    p.run[skill] = Math.max(run, 0) + 1; p.missed = [];
    if (p.run[skill] >= 3) step(p, skill, 1);
    return;
  }
  p.run[skill] = Math.min(run, 0) - 1; p.missed.push(skill);
  const down = new Set(p.run[skill] <= -2 ? [skill] : []);
  if (p.missed.length === 2) { p.missed.forEach(k => down.add(k)); p.missed = []; }
  if (down.size) p.ease = skill;
  for (const k of down) step(p, k, -1);
}

// The first unused item of this skill at the wanted level, or else at the closest level, easier first.
function find(bank, path, skill, want) {
  for (const l of [want, want - 1, want + 1, want - 2, want + 2]) { const id = bank.findIndex((x, i) => x.skill === skill && x.level === l && !x.retired && !path.includes(i)); if (id >= 0) return id; }
  return -1;
}
// The next question: skills take turns, the ones he misses come more often, and the last two are easy ones he is good at.
function pickNext(p, bank, path, count) {
  const skills = Object.keys(p.level), last = path.length ? bank[path.at(-1)].skill : null, ending = count - path.length <= 2;
  const miss = k => { const r = p.recent[k] || []; return r.length ? r.filter(v => !v).length / r.length : 0; };
  const turn = k => (1 + miss(k)) / (2 * path.filter(i => bank[i].skill === k).length + 1);
  const order = skills.sort((a, b) => (a === last) - (b === last) || (ending ? miss(a) - miss(b) : turn(b) - turn(a)));
  if (p.ease && !ending) order.unshift(p.ease);
  for (const k of order) { const id = find(bank, path, k, Math.max(1, p.level[k] - (ending ? 1 : 0))); if (id >= 0) return id; }
  throw Error('no questions left');
}

// Stories change level between stories: all five right is a step up, two or fewer a step down. The last story is never a step up.
function learnStory(p, right) { if (right === 5) step(p, 'story', 1); else if (right <= 2) step(p, 'story', -1); }
function pickStory(p, stories, path, count) {
  if (!path.length) return 0; // the mystery opens every page
  const id = find(stories, path, 'story', path.length === count - 1 ? Math.min(p.level.story, stories[path.at(-1)].level) : p.level.story);
  if (id < 0) throw Error('no stories left');
  return id;
}

// A session saved before pages adapted has no path: its questions came in the built order.
function withPath(saved, count, block = 1) {
  if (!saved.path) saved.path = [...Array(saved.phase === 'play' ? Math.ceil(Math.max(saved.i + 1, saved.answers.length) / block) * block : count).keys()];
  return saved;
}
const LEVELS = 'practice-level-'; // must not start with "hicap-": those keys hold saved sessions
const loadProfile = kind => JSON.parse(localStorage.getItem(LEVELS + kind));
const saveProfile = (kind, p) => localStorage.setItem(LEVELS + kind, JSON.stringify(p));
