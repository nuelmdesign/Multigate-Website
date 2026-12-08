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

  /* Nav shape (desktop, 1441px and wider): at the top it runs edge to edge with a slim side margin; once the page scrolls it
     condenses into a centred glass bar that floats over whatever passes beneath. Below 1441px the scaled design layout is kept. */
  var st = document.createElement('style');
  st.textContent =
    '#pf-nav .pf-navin > div > div:last-child{gap:8px !important}' +
    '#pf-nav .pf-navin *:has(> .pf-menu){position:static !important}' +
    '#pf-nav .pf-navin .pf-menu{position:absolute !important;left:50% !important;top:50% !important;transform:translate(-50%,-50%) !important}' +
    '@media (min-width:1441px){' +
    '#pf-nav:not(.menu) .pf-navin > div{width:100% !important;max-width:none !important;padding-left:32px !important;padding-right:32px !important;margin:0 auto !important;border-radius:0;border-bottom:1px solid transparent !important;' +
    'transition:width .5s cubic-bezier(.2,.7,.2,1),margin .5s cubic-bezier(.2,.7,.2,1),padding .5s cubic-bezier(.2,.7,.2,1),border-radius .5s,background-color .4s,box-shadow .4s}' +
    '#pf-nav:not(.menu).cmp .pf-navin > div{width:1120px !important;max-width:calc(100% - 64px) !important;margin:14px auto 0 !important;padding:8px 8px 8px 28px !important;border-radius:999px;border:0 !important;' +
    'background:rgba(255,255,255,.62) !important;-webkit-backdrop-filter:saturate(1.8) blur(22px);backdrop-filter:saturate(1.8) blur(22px);box-shadow:0 8px 30px rgba(4,20,49,.10)}' +
    '#pf-nav.dark:not(.menu).cmp .pf-navin > div{background:rgba(5,22,54,.55) !important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.10),0 8px 30px rgba(0,0,0,.28)}' +
    '#pf-nav:not(.menu).cmp .pf-navin > div > div:last-child{width:auto !important;padding-left:0 !important}' +
    '}';
  document.head.appendChild(st);
  function run() {
    raf = 0;
    var desk = document.getElementById('pf-nav'), ph = document.getElementById('pm-nav');
    var navEl = desk && desk.offsetHeight ? desk : ph;
    if (!navEl) return;
    var h = navEl.getBoundingClientRect().height, y = Math.max(4, Math.min(h / 2, 40));
    var w = document.documentElement.clientWidth, score = 0;
    [.12, .5, .88].forEach(function (f) { score += probe(Math.round(w * f), y, navEl); });
    var dark = score >= 2;
    if (desk) desk.classList.toggle('cmp', scrollY > 40);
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
