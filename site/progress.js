/* ---------- shared by the master page and every page on the website: what he has done, kept in this browser ---------- */
// SUBJECTS comes from the build: { practice: { title, start, pages: [1, 2, ...] }, ... }
const DONE = 'practice-done', LAST = 'practice-last-'; // must not start with "hicap-": those keys hold saved sessions
const KEY = id => (id === 'practice-1' ? 'hicap-' : id.startsWith('practice') ? 'hicap-teach-' : 'hicap-school-') + id;
const saved_ = id => JSON.parse(localStorage.getItem(KEY(id)));
const FINISHED = ['stats', 'look', 'finish', 'parent', 'replay', 'again']; // 'again': he finished, and is practicing the ones he missed
const doneList = () => JSON.parse(localStorage.getItem(DONE)) || [];
// Once finished, a page stays finished: practicing its misses or starting it over never takes the star away.
const isDone = id => doneList().includes(id) || FINISHED.includes(saved_(id)?.phase) || allAnswered(id);
// He may go home right after the last answer, without the last arrow. Shape pages vary in length, so nav.js notes those.
const allAnswered = id => { const total = SUBJECTS[id.split('-')[0]].questions; return !!total && (saved_(id)?.answers || []).filter(v => v != null).length >= total; };
const markFinished = id => { if (!doneList().includes(id)) localStorage.setItem(DONE, JSON.stringify([...doneList(), id])); };
const halfway = id => { const p = saved_(id); return !!p && (p.phase === 'again' || (!FINISHED.includes(p.phase) && !allAnswered(id))); };

// The next page not yet done, looking after `n` first and then from the beginning. Null when all are done.
function nextPage(kind, n) {
  const { pages } = SUBJECTS[kind], open = pages.filter(p => !isDone(`${kind}-${p}`));
  return open.find(p => p > n) ?? open[0] ?? null;
}
// Where he left off: the last page he opened, or the one after it once that is finished.
function currentPage(kind) {
  const last = Number(localStorage.getItem(LAST + kind)), { start, pages } = SUBJECTS[kind];
  if (!last) return start;
  const id = `${kind}-${last}`;
  return halfway(id) || !isDone(id) ? last : nextPage(kind, last);
}
