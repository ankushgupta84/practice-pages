# HiCap practice

Offline practice pages. The shape pages prepare for the Naglieri screener; the reading and math pages prepare for the Iowa Assessments that follow it.

## Website

`node site/build.js` writes the website to `docs/`, which GitHub Pages serves. Never edit `docs/` by hand.

- `site/home.html`: the master page. Pick Logical Reasoning, Math or English, and it opens where the child left off. A star marks a finished page.
- `site/nav.js`: added to every page; resumes at once, adds the home and next-page buttons, and fits iPad browsers.
- `site/progress.js`: decides which page comes next.
- `site/sw.js`: keeps a copy on the device, so it works offline after the first online visit. A new version arrives in the background and shows from the next page opened.
- **On an iPad:** Share, then Add to Home Screen. The icon opens full screen and keeps its own progress, separate from the browser tab.
- **Add a page:** put `math-6.html` (or `practice-8.html`, `reading-6.html`) beside the others and rebuild. Saved progress stays. On a published page, keep the order of the questions and the place of each right answer: saved answers are matched by position.
- Shapes start at page 2. Page 1, a timed test without explanations, comes last.

## Shape pages

Seven pages modelled on the Naglieri nonverbal screeners. All puzzles are original and none repeats.

- **Teaching** (`practice-2.html` to `practice-7.html`, from `teach.html`): marks each answer at once, locks it, and animates why it works, twice after a miss. The clock counts up and never ends the session. The last screen shows the results and replays missed puzzles.
- **Test style** (`practice-1.html`, from `template.html`): no feedback until the end, 30-minute limit.

| Grade picked | Modelled on | Puzzles | Minutes |
|---|---|---|---|
| 1–2 | Naglieri-NV | 40 | 30 |
| 3–5 | Naglieri-NV (real limit: 35) | 40 | 30 |
| 6–7 | NNAT3 | 48 | 30 |

## Colors and cheers

`shared/cheer.js` goes into every teaching page: palettes that change every few questions, and original characters (duck, frog, octopus, toaster) that pop up between questions every 10 with a gag and a joke, and dance together at the end and when all misses are fixed. Jokes are in `JOKES`, by subject. The words praise the score only when at least 7 of the last 10 were right. The clock stops meanwhile, and sound can be turned off.

## Reading and math pages

`reading-1..5.html` (4 passages, 20 questions) and `math-1..5.html` (24 questions, 6 skills) teach third-grade work. Same rules as the teaching pages. Reading highlights the words that prove the answer; math draws the steps and says what went wrong.

- `node school/build.js` writes missing pages; `--force` rebuilds all ten.
- `node school/test.js` checks every question and recomputes every number sentence.
- The English pages are short stories only, four a page, with five questions each. Each page opens with one part of a mystery starring Wally Wafflepants and his goat Pickles; each part also works alone. Names are silly and invented on purpose.
- Passages: `school/reading.js`. Math: `school/math.js`, pictures in `school/art.js`. Screen: `school/lesson.html`.

## Develop the shape pages
- `node build.js` writes missing pages and keeps existing ones; `--force` rebuilds all.
- `node test.js` re-solves every puzzle and fails on a repeat or an ambiguous answer.
- `clarify.js` replaces answers that look too much alike: nearly equal sizes, look-alike shapes or colors, slightly moved stripes. Pages marked `asFirstMade` in `versions.js` (1 and 2) keep their first answers. Answers are drawn at the same size as the missing picture.
- Turns in the explanations go the way the puzzle goes, with a curved arrow; a half turn goes clockwise.
- Puzzles: `generator.js`, `design.js`. Themes and seeds: `versions.js`. Drawing: `draw.js`. Screens: `template.html`, `teach.html`.

## Caveats
- Reading and math topics and difficulty are estimates of third-grade level, not copied from the Iowa. The pages are untimed; the district allows 30-35 minutes a test.
- The district lists "NNAT3 or Naglieri-NV"; the split by grade comes from a 2025-26 parent guide.
- The mix of puzzle types and the difficulty are estimates. The score is not a percentile.
- The timer, progress track, stickers and blinking arrow are additions, not part of the published test screens.
- Progress is saved in the browser, separately for each page. It does not move between devices or browsers, and private tabs or clearing site data erase it.
