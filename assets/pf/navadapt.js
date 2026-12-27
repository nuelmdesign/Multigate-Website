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

  /* Nav shape (desktop): the bar sits on the same 1240px column as the page content. Logo on the left; the menu is pushed right so it sits
     beside the sign-in and booking buttons. At the top it is transparent (white type over dark heroes, dark type over light pages);
     after scrolling it hides on the way down and returns on the way up as a plain solid bar, white or navy to suit what is beneath. */
  var st = document.createElement('style');
  st.textContent =
    '#pf-nav .pf-navin > div{padding-left:100px !important;padding-right:100px !important}' +
    '@media (min-width:1441px){#pf-nav .pf-navin > div{width:1440px !important;max-width:1440px !important;margin:0 auto !important}}' +
    '#pf-nav .pf-navin > div > div:first-child{display:contents !important}' +
    '#pf-nav .pf-navin > div > div:last-child{gap:8px !important;width:auto !important;flex:none !important;padding-left:0 !important}' +
    '#pf-nav .pf-navin .pf-menu{position:static !important;left:auto !important;top:auto !important;transform:none !important;margin-left:auto !important;margin-right:28px !important}' +
    '#pf-nav:not(.menu).stuck{background:rgba(250,250,250,.55) !important;border-bottom-color:transparent !important;-webkit-backdrop-filter:saturate(1.4) blur(14px) !important;backdrop-filter:saturate(1.4) blur(14px) !important}' +
    '#pf-nav.dark:not(.menu).stuck{background:rgba(4,20,49,.6) !important;border-bottom-color:transparent !important;-webkit-backdrop-filter:saturate(1.4) blur(14px) !important;backdrop-filter:saturate(1.4) blur(14px) !important}' +
    '#pf-nav.mopen:not(.menu),#pf-nav.nethov:not(.menu){background:#fff !important;-webkit-backdrop-filter:none !important;backdrop-filter:none !important;border-bottom-color:#eff0f2 !important}' +
    '#pf-nav [data-link]:hover p,#pf-nav [data-link]:hover div{color:#1362f5 !important}' +
    /* no chevrons on the menu items: the dropdown opens on hover */
    '#pf-nav .pf-menu [class*="w-[10px]"]{display:none !important}' +
    '#pf-nav .pf-menu > *{gap:0 !important}' +
    '#pf-nav .pf-menu *{font-size:13.5px !important}' +
    '.pf-menu:hover .pf-mi,.pf-menu .pf-mi{opacity:1 !important}' +
    '#pf-nav [role="button"][aria-expanded="true"]{background:transparent !important}' +
    '#pf-nav [role="button"][aria-expanded="true"],#pf-nav [role="button"][aria-expanded="true"] p,#pf-nav [role="button"][aria-expanded="true"] div{color:#1362f5 !important}' +
    '#pf-nav .pf-menu::after{content:"";flex:none;width:1px;height:24px;margin-left:24px;background:currentColor;opacity:.18}' +
    /* buttons: fully rounded; Sign In is a plain text link, Book a Review is the single filled button */
    '#pf-nav .pf-navin [class*="rounded-[200px]"]{border-radius:999px !important;height:32px !important}' +
    '#pf-nav .pf-navin [class*="rounded-[200px]"]:first-child,#pf-nav.dark .pf-navin [class*="rounded-[200px]"]:first-child{background:transparent !important;box-shadow:none !important;padding-left:14px !important;padding-right:14px !important}' +
    '#pf-nav .pf-navin > div > div:first-child > a img{height:22px !important;width:auto !important}' +
    /* page dims behind an open menu so the white panel stands out */
    '#pf-scrim{position:fixed;inset:0;z-index:70;background:rgba(14,16,22,.22);opacity:0;pointer-events:none;transition:opacity .28s ease}' +
    '#pf-scrim.on{opacity:1}' +
    /* hover: no sweeping fill. Sign In takes the brand colour; Book a Review softens to grey */
    '#pf-nav .pf-navin [class*="rounded-[200px]"]::before{display:none !important}' +
    '#pf-nav .pf-navin [class*="rounded-[200px]"]{transition:background-color .25s,color .25s !important}' +
    '#pf-nav#pf-nav .pf-navin [class*="rounded-[200px]"]:first-child:hover,#pf-nav#pf-nav .pf-navin [class*="rounded-[200px]"]:first-child.hov,#pf-nav#pf-nav .pf-navin [class*="rounded-[200px]"]:first-child:hover *,#pf-nav#pf-nav .pf-navin [class*="rounded-[200px]"]:first-child.hov *{color:#1362f5 !important}' +
    '#pf-nav#pf-nav.dark .pf-navin [class*="rounded-[200px]"]:first-child:hover,#pf-nav#pf-nav.dark .pf-navin [class*="rounded-[200px]"]:first-child.hov,#pf-nav#pf-nav.dark .pf-navin [class*="rounded-[200px]"]:first-child:hover *,#pf-nav#pf-nav.dark .pf-navin [class*="rounded-[200px]"]:first-child.hov *{color:#7aa8ff !important}' +
    '#pf-nav#pf-nav .pf-navin [class*="rounded-[200px]"]:last-child:hover,#pf-nav#pf-nav .pf-navin [class*="rounded-[200px]"]:last-child.hov{background:#3a3d45 !important}' +
    '#pf-nav#pf-nav .pf-navin [class*="rounded-[200px]"]:last-child:hover *,#pf-nav#pf-nav .pf-navin [class*="rounded-[200px]"]:last-child.hov *{color:#fff !important}' +
    '#pf-nav#pf-nav.dark .pf-navin [class*="rounded-[200px]"]:last-child:hover,#pf-nav#pf-nav.dark .pf-navin [class*="rounded-[200px]"]:last-child.hov{background:#e4e6ea !important}' +
    '#pf-nav#pf-nav.dark .pf-navin [class*="rounded-[200px]"]:last-child:hover *,#pf-nav#pf-nav.dark .pf-navin [class*="rounded-[200px]"]:last-child.hov *{color:#041431 !important}' +
    /* on light backgrounds the Book a Review button is brand blue */
    '#pf-nav#pf-nav:not(.dark) .pf-navin [class*="rounded-[200px]"]:last-child{background:#1362f5 !important}' +
    '#pf-nav#pf-nav:not(.dark) .pf-navin [class*="rounded-[200px]"]:last-child *{color:#fff !important}' +
    '#pf-nav#pf-nav:not(.dark) .pf-navin [class*="rounded-[200px]"]:last-child:hover,#pf-nav#pf-nav:not(.dark) .pf-navin [class*="rounded-[200px]"]:last-child.hov{background:#0e54d6 !important}';
  document.head.appendChild(st);
  /* top-level "Network" link, placed before Company (clone of the Company item without its chevron) */
  function addNetwork() { return;
    var nv = document.querySelector('#pf-nav .pf-navin');
    if (!nv || nv.querySelector('[data-net]')) return;
    var its = [].slice.call(nv.querySelectorAll('[class*="rounded-[8px]"]')).filter(function (e) { return e.offsetParent !== null || e.style.display === 'flex'; });
    var co = its.filter(function (e) { return /^\s*Company/.test(e.textContent); })[0];
    if (!co) return;
    var c = co.cloneNode(true); c.setAttribute('data-net', '1'); c.removeAttribute('aria-expanded');
    [].slice.call(c.querySelectorAll('[class*="w-[10px]"]')).forEach(function (x) { x.remove(); });
    var t = c.querySelector('p'); if (t) t.textContent = 'Network';
    c.style.cursor = 'pointer'; c.setAttribute('role', 'link'); c.tabIndex = 0;
    var go = function () { location.href = 'network.html'; };
    c.addEventListener('click', go); c.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    co.parentNode.insertBefore(c, co);
  }
  function run() {
    raf = 0; addNetwork();
    var desk = document.getElementById('pf-nav'), ph = document.getElementById('pm-nav');
    var navEl = desk && desk.offsetHeight ? desk : ph;
    if (!navEl) return;
    var h = navEl.getBoundingClientRect().height, y = Math.max(4, Math.min(h / 2, 40));
    var w = document.documentElement.clientWidth, score = 0;
    [.12, .5, .88].forEach(function (f) { score += probe(Math.round(w * f), y, navEl); });
    var dark = score >= 2;
    if (desk) desk.classList.toggle('stuck', scrollY > 24 || desk.classList.contains('mopen'));
    var sc = document.getElementById('pf-scrim');
    if (!sc) { sc = document.createElement('div'); sc.id = 'pf-scrim'; sc.setAttribute('aria-hidden', 'true'); document.body.appendChild(sc); }
    sc.classList.toggle('on', !!desk && desk.classList.contains('mopen') && !desk.classList.contains('menu'));
    /* with a dropdown open the bar turns solid white, so the logo and text go dark */
    if (desk && desk.offsetHeight) desk.classList.toggle('dark', dark && !desk.classList.contains('menu') && !desk.classList.contains('mopen') && !desk.classList.contains('nethov'));
    if (ph) {
      var sheet = document.getElementById('pm-sheet');
      ph.classList.toggle('pm-dark', dark && !(sheet && sheet.classList.contains('open')));
    }
  }
  /* hover opens the dropdown (mouse only; touch still taps) and it closes shortly after the pointer leaves the bar and the panel */
  var hoverGap = 0;
  function bindHover() {
    var nv = document.getElementById('pf-nav'), pn = document.getElementById('pf-mega');
    if (!nv) return;
    [].slice.call(nv.querySelectorAll('[role="button"][aria-expanded]')).forEach(function (it) {
      if (it._hov) return; it._hov = 1;
      it.addEventListener('pointerenter', function (e) {
        if (e.pointerType !== 'mouse') return;
        clearTimeout(hoverGap);
        if (it.getAttribute('aria-expanded') !== 'true') { it.click(); run(); }
      });
    });
    /* moving onto Sign In, Book a Review or the logo closes any open dropdown straight away */
    [].slice.call(nv.querySelectorAll('[class*="rounded-[200px]"], a')).forEach(function (el) {
      if (el._hc) return; el._hc = 1;
      el.addEventListener('pointerenter', function (e) {
        if (e.pointerType !== 'mouse') return;
        clearTimeout(hoverGap);
        if (window.__pfCloseMenu) window.__pfCloseMenu();
        run();
      });
    });
    if (!nv._mo) { nv._mo = 1; new MutationObserver(function () { queue(); }).observe(nv, { attributes: true, attributeFilter: ['class'] }); }
    [nv, pn].forEach(function (el) {
      if (!el || el._hl) return; el._hl = 1;
      el.addEventListener('pointerenter', function (e) { clearTimeout(hoverGap); if (el === nv && e.pointerType === 'mouse') { nv.classList.add('nethov'); run(); } });
      if (el === nv) el.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { nv.classList.remove('nethov'); run(); } });
      el.addEventListener('pointerleave', function (e) {
        if (e.pointerType !== 'mouse') return;
        clearTimeout(hoverGap);
        hoverGap = setTimeout(function () { if (window.__pfCloseMenu) window.__pfCloseMenu(); run(); }, 220);
      });
    });
  }
  [0, 300, 1000].forEach(function (t) { setTimeout(bindHover, t); });
  function queue() { if (!raf) raf = requestAnimationFrame(run); }
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  addEventListener('hashchange', function () { setTimeout(queue, 60); });
  /* the page scripts finish laying out over the first moments; re-check while they do */
  [0, 120, 400, 900, 1800].forEach(function (t) { setTimeout(queue, t); });
  setInterval(queue, 400);
})();
