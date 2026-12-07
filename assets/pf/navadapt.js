/* Transparent navigation that adapts to whatever sits behind it.
   It samples the page under the nav bar and switches the nav between its light-background and dark-background looks:
   the desktop nav through the existing .dark class, the phone nav through .pm-dark. Loaded last on every page so it has the final say. */
(function () {
  'use strict';
  var DARK_SEL = '.bl-fz, .ar-hz, [data-nav="dark"]';
  var raf = 0;
  function lum(c) {
    var m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null;
    var p = m[1].split(',').map(parseFloat);
    if (p.length > 3 && p[3] < .5) return null;
    return (0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2]) / 255;
  }
  /* 1 = dark behind this point, 0 = light, from the topmost opaque surface under the nav */
  function probe(x, y, navEl) {
    var els = document.elementsFromPoint(x, y);
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (navEl.contains(e) || e === navEl || e.id === 'pf-mega' || e.className === 'pf-bd') continue;
      if (e.id === 'pm-sheet' || e.closest && e.closest('#pm-sheet')) continue;
      if (e.matches && e.matches(DARK_SEL)) return 1;
      if (e.tagName === 'VIDEO') return 1;
      var cs = getComputedStyle(e);
      if (cs.display === 'none') continue;
      var l = lum(cs.backgroundColor);
      if (l != null) return l < .45 ? 1 : 0;
    }
    return 0;
  }
  function run() {
    raf = 0;
    var desk = document.getElementById('pf-nav'), ph = document.getElementById('pm-nav');
    var navEl = desk && desk.offsetHeight ? desk : ph;
    if (!navEl) return;
    var h = navEl.getBoundingClientRect().height, y = Math.max(4, Math.min(h / 2, 40));
    var w = document.documentElement.clientWidth, score = 0;
    [.12, .5, .88].forEach(function (f) { score += probe(Math.round(w * f), y, navEl); });
    var dark = score >= 2;
    if (desk && desk.offsetHeight) desk.classList.toggle('dark', dark && !desk.classList.contains('menu'));
    if (ph) {
      var sheet = document.getElementById('pm-sheet');
      ph.classList.toggle('pm-dark', dark && !(sheet && sheet.classList.contains('open')));
    }
  }
  function queue() { if (!raf) raf = requestAnimationFrame(run); }
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  addEventListener('hashchange', function () { setTimeout(queue, 60); });
  /* the page scripts finish laying out over the first moments; re-check while they do */
  [0, 120, 400, 900, 1800].forEach(function (t) { setTimeout(queue, t); });
  setInterval(queue, 400);
})();
