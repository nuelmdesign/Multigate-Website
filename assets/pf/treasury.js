/* Treasury page behaviour: pinned capabilities, pinned step by step, benefit-card row, use-case tabs.
   Runs after network.js has laid the sections out. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) [].forEach.call(document.querySelectorAll('.cx-dot'), function (d) { d.remove(); });
  var phone = matchMedia('(max-width: 767px)').matches;
  var root = phone ? document.getElementById('ar-m') : document;
  if (!root) return;
  var $ = function (s, r) { return (r || root).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || root).querySelectorAll(s)); };
  var fitCx = function () { $$('.cx').forEach(function (x) { var w = x.parentNode.clientWidth; x.style.transform = w && w < 620 ? 'scale(' + (w / 620) + ')' : ''; }); };
  fitCx(); addEventListener('resize', fitCx); setTimeout(fitCx, 600);
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var pins = [];

  /* ---------- benefit cards and use-case arrows ---------- */
  var strip = $('.tr-bs');
  if (strip) {
    var bar = strip.parentNode.querySelector('.tr-bn'), prev = $('[data-d="-1"]', bar), next = $('[data-d="1"]', bar);
    var step = function () { var c = strip.children[0]; return c ? c.getBoundingClientRect().width + 20 : 400; };
    var edge = function () { prev.disabled = strip.scrollLeft < 4; next.disabled = strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 4; };
    [prev, next].forEach(function (b) { b.addEventListener('click', function () { strip.scrollBy({ left: +b.getAttribute('data-d') * step() * (phone ? 1 : 1.5), behavior: reduce ? 'auto' : 'smooth' }); }); });
    strip.addEventListener('scroll', edge, { passive: true }); edge(); setTimeout(edge, 400);
    /* drag to scroll with a mouse */
    var dn = false, sx = 0, sl = 0, moved = false;
    strip.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; dn = true; moved = false; sx = e.clientX; sl = strip.scrollLeft; });
    addEventListener('pointermove', function (e) { if (!dn) return; var d = e.clientX - sx; if (Math.abs(d) > 4) { moved = true; strip.style.scrollSnapType = 'none'; strip.style.cursor = 'grabbing'; } strip.scrollLeft = sl - d; });
    addEventListener('pointerup', function () { if (!dn) return; dn = false; strip.style.cursor = ''; strip.style.scrollSnapType = ''; });
  }
  var tabs = $$('.tr-tabs button');
  if (tabs.length) {
    var imgs = $$('.tr-uv img'), pans = $$('.tr-upi'), cur = 0, ub = $('.tr-ur .tr-bn');
    var go = function (i) {
      cur = (i + tabs.length) % tabs.length;
      tabs.forEach(function (t, k) { t.classList.toggle('on', k === cur); t.setAttribute('aria-selected', String(k === cur)); });
      imgs.forEach(function (m, k) { m.classList.toggle('on', k === cur); });
      pans.forEach(function (p, k) { p.classList.toggle('on', k === cur); });
    };
    tabs.forEach(function (t, k) { t.addEventListener('click', function () { go(k); }); });
    $$('.tr-ar', ub).forEach(function (b) { b.addEventListener('click', function () { go(cur + +b.getAttribute('data-d')); }); });
  }

  /* ---------- reconciliation widget ---------- */
  (function () {
    var tiles = $$('.rc-t'); if (!tiles.length || reduce) return;
    var D = [['Access Bank', '$12,450.00', 'INV-2041'], ['UBA', '$9,350.00', 'INV-2042'], ['Standard Chartered', '$6,820.00', 'INV-2043'], ['Optimus Bank', '$3,450.00', 'PAY-1187'], ['GTBank', '$8,720.00', 'INV-2045']];
    var card = $('.rc-card'), src = $('#rcSrc'), amt = $('#rcAmt'), ref = $('#rcRef'), st = $('#rcSt'), lg = $('.rc-card .rc-v .rc-lg img'), k = 0, t1, t2;
    function show(i) {
      k = i; card.classList.add('rc-fade'); st.textContent = 'MATCHING'; st.classList.add('pend');
      tiles.forEach(function (t, n) { t.classList.toggle('on', n === i); });
      clearTimeout(t1); clearTimeout(t2);
      t1 = setTimeout(function () { lg.src = tiles[i].querySelector('img').src; src.textContent = D[i][0]; amt.textContent = D[i][1]; ref.textContent = D[i][2]; card.classList.remove('rc-fade'); }, 300);
      t2 = setTimeout(function () { st.textContent = 'RECONCILED'; st.classList.remove('pend'); }, 1300);
    }
    var iv = setInterval(function () { if (document.hidden) return; show((k + 1) % tiles.length); }, 3600);
    tiles.forEach(function (t, n) { t.style.cursor = 'pointer'; t.addEventListener('click', function () { show(n); clearInterval(iv); }); });
  })();

  /* ---------- pinned sections ---------- */
  var cap = null, stp = $('.tr-stp');
  if (phone || reduce) { if (cap) cap.classList.add('tr-flat'); if (stp) { $$('.tr-si').forEach(function (s) { s.classList.add('on'); }); } return; }
  var vh = innerHeight, S = 1;
  function mkPin(inner, travel, n, paint) {
    var sec = inner.closest('.pf-sec'); if (!sec) return;
    var wrap = document.createElement('div'); wrap.className = 'pf-pin'; wrap.style.cssText = 'position:relative;z-index:4;background:#fff';
    sec.parentNode.insertBefore(wrap, sec); wrap.appendChild(sec); sec.style.position = 'sticky';
    var p = { sec: sec, wrap: wrap, travel: travel, n: n, top: 0, idx: -1, paint: paint };
    p.go = function (i) { scrollTo({ top: wrap.getBoundingClientRect().top + scrollY - p.top + ((i + .5) / n) * travel, behavior: 'smooth' }); };
    pins.push(p); return p;
  }
  var pc = cap && mkPin(cap, 1600, 4, function (i) {
    $$('.tr-cp', cap).forEach(function (c, k) { c.classList.toggle('on', k === i); });
    $$('.tr-dots i', cap).forEach(function (d, k) { d.classList.toggle('on', k === i); });
  });
  var ps = stp && mkPin(stp, 900, 3, function (i) {
    $$('.tr-si', stp).forEach(function (c, k) { c.classList.toggle('on', k === i); });
    var f = $('.tr-fill', stp); if (f) f.style.height = ((i + 1) / 3 * 100) + '%';
  });
  if (pc) $$('.tr-dots i', cap).forEach(function (d, k) { d.addEventListener('click', function () { pc.go(k); }); });
  if (ps) $$('.tr-si', stp).forEach(function (s, k) { s.setAttribute('role', 'button'); s.tabIndex = 0; s.addEventListener('click', function () { ps.go(k); }); s.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ps.go(k); } }); });
  function layout() {
    vh = innerHeight;
    pins.forEach(function (p) {
      var hs = p.sec.offsetHeight; if (!hs) return;
      p.top = Math.max(0, (vh - hs) / 2); p.sec.style.top = p.top + 'px';
      p.wrap.style.height = (hs + p.travel) + 'px';
    });
    tick();
  }
  function tick() {
    pins.forEach(function (p) {
      var pr = clamp((p.top - p.wrap.getBoundingClientRect().top) / p.travel, 0, .9999);
      var i = Math.floor(pr * p.n);
      if (i !== p.idx) { p.idx = i; p.paint(i); }
    });
  }
  var raf = false;
  addEventListener('scroll', function () { if (!raf) { raf = true; requestAnimationFrame(function () { raf = false; tick(); }); } }, { passive: true });
  addEventListener('resize', function () { setTimeout(layout, 90); });
  [150, 700, 1600].forEach(function (t) { setTimeout(layout, t); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(layout, 60); });
})();
