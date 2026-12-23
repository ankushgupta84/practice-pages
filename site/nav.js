/* ---------- added to each page on the website: opens where he left off, a way home, the next page, and iPad sizing ---------- */
{
  const [kind, num] = [DATA.id.split('-')[0], +DATA.id.split('-')[1]];
  localStorage.setItem(LAST + kind, num);

  // Scaled with a transform: iPad browsers measure `zoom`ed elements differently, which would misplace the animations.
  document.head.append(Object.assign(document.createElement('style'), { textContent: `
    html{-webkit-text-size-adjust:100%;touch-action:manipulation}body{min-height:100dvh;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;overflow-x:hidden}
    main{zoom:1;position:absolute;top:0;left:calc((100vw - 980px*var(--zoom))/2);width:980px;max-width:none;margin:0;transform:scale(var(--zoom));transform-origin:0 0;min-height:calc(100dvh/var(--zoom));${typeof air === 'undefined' ? '' : 'height:calc(100dvh/var(--zoom))'}}
    main.scene{width:calc(100vw/var(--zoom));left:0}
    .home{font-size:26px;line-height:1;background:#fff;border:0;border-radius:999px;padding:6px 16px;color:var(--ink)}.home.corner{position:absolute;left:24px;top:14px;font-size:30px;padding:10px 20px}
    .top .home+.pill{background:var(--accent);color:#fff}.top .home+.pill~.pill{background:#ffffffd0;color:inherit}
    @media(hover:none){.go:hover:not(:disabled),.soft:hover,.options button:not(:disabled):hover,.opt:not(:disabled):hover{transform:none}}` }));

  const home = corner => `<button class="home ${corner}" data-nav="index.html" aria-label="Home">🏠</button>`;
  function nextButton() {
    const n = nextPage(kind, num);
    const again = SCREENS.stats && toFix().length; // fixing his misses comes first, so that button stays the bright one
    return n === null ? '<button class="go" data-nav="index.html">All pages done! 🎉</button>' : `<button class="${again ? 'soft' : 'go'}" data-nav="${kind}-${n}.html">Next page →</button>`;
  }
  for (const [phase, screen] of Object.entries(SCREENS)) SCREENS[phase] = () => {
    let html = screen().replace(/\bClick\b/g, 'Tap').replace(/\bclick\b/g, 'tap');
    html = html.includes('<div class="top">') ? html.replace('<div class="top">', m => m + home('')) : home('corner') + html;
    if (phase !== 'stats' && phase !== 'finish') return html;
    markFinished(DATA.id);
    const at = html.lastIndexOf('<div class="row">') + '<div class="row">'.length;
    return html.slice(0, at) + nextButton() + html.slice(at);
  };
  app.addEventListener('click', e => { const b = e.target.closest('[data-nav]'); if (b) location.href = b.dataset.nav; });
  // The last answer finishes the page, even if he goes home before the last arrow.
  const noteLast = () => { if (s.phase === 'play' && s.answers.filter(v => v != null).length === TOTAL()) markFinished(DATA.id); };
  app.addEventListener('click', noteLast);
  if (resume) ACTIONS.resume();
  noteLast();
  draw();
}
