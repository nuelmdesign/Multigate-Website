/* Shared "life" layer for every page: widgets lift and follow the pointer, numbers count up as they arrive,
   and presses give feedback. It adds to each page's own motion without touching it: lift and drift use the CSS
   `translate` property (separate from `transform`), and count-ups skip any number another script is already animating. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var phone = matchMedia('(max-width: 767px)').matches;
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var css = document.createElement('style');
  css.textContent =
    '.lf-card{transition:translate .5s cubic-bezier(.2,.7,.2,1),filter .5s ease;translate:var(--lx,0px) calc(var(--ly,0px) + var(--lh,0px))}' +
    '@media (hover:hover) and (pointer:fine){.lf-card:hover{--lh:-5px;filter:drop-shadow(0 16px 20px rgba(88,92,95,.16))}}' +
    '.pf-btn:active,.pm-bookbtn:active,.pm-cta button:active{scale:.97}';
  document.head.appendChild(css);

  /* numbers that another script has already changed are left alone */
  var touched = new WeakSet(), mine = false;
  new MutationObserver(function (ms) {
    if (mine) return;
    ms.forEach(function (m) {
      var n = m.target.nodeType === 3 ? m.target.parentNode : m.target;
      for (var e = n; e && e !== document.body; e = e.parentNode) touched.add(e);
    });
  }).observe(document.body, { subtree: true, characterData: true, childList: true });

  function isCard(e) {
    var cs = getComputedStyle(e);
    var edge = cs.boxShadow !== 'none' || (parseFloat(cs.borderTopWidth) >= 1 && cs.borderTopStyle === 'solid' && parseFloat(cs.borderTopLeftRadius) >= 8);
    if (!edge || cs.position === 'fixed') return false;
    var r = e.getBoundingClientRect();
    if (r.width < 110 || r.width > 760 || r.height < 56 || r.height > 640) return false;
    var bg = cs.backgroundColor;
    if (bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') return false;
    return parseFloat(cs.borderTopLeftRadius) >= 4 || /rgb\(255, 255, 255\)/.test(bg);
  }
  function cards() {
    var out = [];
    $$('main *, section *, .pf-in *, #content *').forEach(function (e) {
      if (e._lf != null) return;
      if (e.closest('#pf-nav,#pf-mega,#pm-nav,#pm-sheet,footer,#footer,.pf-fl,.pm-cta,button,a.pf-btn')) return;
      if (/^(IMG|svg|SVG|VIDEO|CANVAS)$/.test(e.tagName)) return;
      e._lf = isCard(e) ? 1 : 0;
      if (e._lf) out.push(e);
    });
    $$('.bl-card').forEach(function (e) { if (!e._lf) { e._lf = 1; out.push(e); } });
    /* keep only the outermost card in a nest, so a dashboard lifts as one piece */
    out = out.filter(function (e) {
      for (var p = e.parentNode; p && p !== document.body; p = p.parentNode) if (p._lf === 1) return false;
      return true;
    });
    out.forEach(function (e) { e.classList.add('lf-card'); });
    return out;
  }
  /* cards that sit together on a tinted panel drift a few pixels toward the pointer, each at its own depth */
  function depth(list) {
    if (!fine || phone) return;
    var groups = new Map();
    list.forEach(function (c) {
      var p = c.parentNode; if (!p || p._lfd) return;
      if (!groups.has(p)) groups.set(p, []);
      groups.get(p).push(c);
    });
    groups.forEach(function (kids, p) {
      var host = p, bg;
      for (var h = p, i = 0; h && i < 3; h = h.parentNode, i++) {
        bg = getComputedStyle(h).backgroundColor;
        if (bg !== 'rgba(0, 0, 0, 0)' && !/rgb\(255, 255, 255\)/.test(bg)) { host = h; break; }
      }
      var r = host.getBoundingClientRect();
      if (host === p && kids.length < 2) return;
      if (r.width > 900 || r.height > 800 || host._lfd) return;
      host._lfd = 1;
      host.addEventListener('pointermove', function (e) {
        var b = host.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
        kids.forEach(function (k, i) {
          var d = 6 + (i % 3) * 4;
          k.style.setProperty('--lx', (x * d).toFixed(1) + 'px'); k.style.setProperty('--ly', (y * d).toFixed(1) + 'px');
        });
      });
      host.addEventListener('pointerleave', function () {
        kids.forEach(function (k) { k.style.removeProperty('--lx'); k.style.removeProperty('--ly'); });
      });
    });
  }

  /* count-ups */
  var NUM = /^([^\d\s]{0,2})(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?([%+kKMBx]{0,2})$/;
  function counters() {
    if (reduce) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var e = en.target;
        if (touched.has(e)) return;
        var m = e._m, end = parseFloat((m[2] + (m[3] || '')).replace(/,/g, '')), dec = m[3] ? m[3].length - 1 : 0;
        var comma = /,/.test(m[2]), t0 = performance.now(), dur = 1500;
        (function step(now) {
          var k = Math.min(1, (now - t0) / dur), v = end * (1 - Math.pow(1 - k, 4));
          mine = true;
          e.textContent = m[1] + (comma ? v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : v.toFixed(dec)) + m[4];
          mine = false;
          if (k < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    $$('p,span,b,strong,div,h3,h4').forEach(function (e) {
      if (e.children.length || e._cu || touched.has(e)) return;
      if (e.closest('#pf-nav,#pf-mega,#pm-nav,#pm-sheet,.pf-fl,footer,#footer,input,time')) return;
      var t = e.textContent.trim();
      if (t.length < 3 || /^(19|20)\d{2}$/.test(t)) return;
      var m = t.match(NUM); if (!m) return;
      e._cu = 1; e._m = m; io.observe(e);
    });
  }

  function run() { depth(cards()); counters(); }
  var go = function () { [900, 2800].forEach(function (t) { setTimeout(run, t); }); };
  if (document.readyState === 'complete') go(); else addEventListener('load', go);
  addEventListener('hashchange', function () { setTimeout(run, 700); });
})();
