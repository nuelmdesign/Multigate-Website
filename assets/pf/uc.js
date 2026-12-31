/* Use-case pages: hero choreography, scroll reveals, and the small interactive widgets. Same motion language as Pay in and payouts. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE = 'cubic-bezier(.2,.7,.2,1)';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* phone: the hero tile keeps its proportions and scales to the screen */
  if (matchMedia('(max-width: 767px)').matches) {
    var tile = $('.pp-hp');
    if (tile) { var z = (document.documentElement.clientWidth - 40) / 620; tile.style.transform = 'scale(' + z + ')'; tile.style.margin = '0 20px ' + (520 * z - 520 + 40) + 'px'; }
  }
  /* ---------- widgets (work with reduced motion too) ---------- */
  function seg(host, fn) {
    var bs = $$('b', host);
    bs.forEach(function (b, i) { b.addEventListener('click', function () { bs.forEach(function (x) { x.classList.toggle('on', x === b); }); fn && fn(i, b); }); });
  }
  var pool = $('[data-uc="pool"]');
  if (pool) {
    var tot = $('#uc-tot'), bars = $$('.bar i');
    var by = [[72, 46, 58], [38, 22, 31]], txt = ['USD 4,820,310.45', 'Lagos USD 2,310,000'];
    seg(pool, function (i) {
      bars.forEach(function (b, k) { b.style.width = by[i][k] + '%'; });
      tot.textContent = i ? 'Across 3 entities' : txt[0];
    });
  }
  var ap = $('[data-uc="approve"]');
  if (ap) {
    var row = $('#uc-ap'), dot = $('i', row);
    ap.addEventListener('click', function () {
      if (ap.dataset.done) { ap.dataset.done = ''; dot.className = ''; ap.textContent = 'Approve'; ap.className = 'chip b'; return; }
      ap.dataset.done = '1'; dot.className = 'd'; ap.textContent = 'Approved'; ap.className = 'chip';
    });
  }
  $$('[data-uc="fund"]').forEach(function (c) {
    c.addEventListener('click', function () {
      var on = c.dataset.on === '1'; c.dataset.on = on ? '' : '1';
      c.textContent = on ? 'Fund' : 'Funded'; c.className = on ? 'chip b' : 'chip';
      if (!reduce) c.animate([{ transform: 'scale(.88)' }, { transform: 'none' }], { duration: 380, easing: EASE });
    });
  });
  var cs = $('[data-uc="curs"]'), rs = $('[data-uc="rl"]');
  if (cs && rs) {
    var cur = $('[data-uc="cur"]'), rail = $('[data-uc="rail"]'), ok = $('#uc-ok'), fx = $('#uc-fx');
    var rates = ['1 USD = 1,500 NGN', '1 USD = 15 GHS', '1 USD = 129 KES'], names = ['NGN', 'GHS', 'KES'], rl = ['SWIFT', 'RTGS', 'ACH'];
    var flash = function () { if (reduce) return; ok.animate([{ transform: 'scale(.9)', opacity: .4 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: EASE }); };
    seg(cs, function (i) { cur.textContent = '"' + names[i] + '"'; fx.textContent = rates[i]; flash(); });
    seg(rs, function (i) { rail.textContent = '"' + rl[i] + '"'; flash(); });
  }
  var bt = $('[data-uc="bt"]');
  if (bt) {
    var list = $('[data-uc="list"]');
    var sets = [list.innerHTML, '<div class="row"><div><b>Treasury platform</b><span>SaaS</span></div><span class="chip">Live</span></div><div class="row"><div><b>Cross-border payments</b><span>Through the Multigate network</span></div><span class="chip">Live</span></div><div class="row"><div><b>Trade finance messaging</b><span>Automated</span></div><span class="chip b">Available</span></div>'];
    seg(bt, function (i) {
      list.innerHTML = sets[i];
      if (!reduce) $$('.row', list).forEach(function (r, k) { r.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: k * 70, easing: EASE, fill: 'both' }); });
    });
  }

  /* ---------- motion ---------- */
  if (reduce) return;
  var done = function (a, el) { a.onfinish = function () { try { a.cancel(); } catch (e) {} if (el) { el.style.opacity = ''; } }; };
  function anim(el, frames, o) { if (!el) return; var a = el.animate(frames, Object.assign({ duration: 900, easing: EASE, fill: 'both' }, o || {})); done(a, el); return a; }
  var up = function (el, o) { o = o || {}; return anim(el, [{ opacity: 0, transform: 'translateY(' + (o.y == null ? 22 : o.y) + 'px)' }, { opacity: 1, transform: 'none' }], o); };
  function words(el) {
    if (!el || el._w) return el && el._w;
    var out = [];
    (function walk(n) {
      [].slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'), i = document.createElement('span');
            w.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding:0 .04em .14em;margin:0 -.04em -.14em';
            i.style.cssText = 'display:inline-block;will-change:transform'; i.textContent = t; w.appendChild(i); frag.appendChild(w); out.push(i);
          });
          c.parentNode.replaceChild(frag, c);
        } else if (c.nodeType === 1) walk(c);
      });
    })(el);
    el._w = out; return out;
  }
  function rise(el, o) {
    o = o || {}; var ws = words(el); if (!ws) return;
    ws.forEach(function (w, i) {
      var a = w.animate([{ transform: 'translateY(112%) rotate(4deg)' }, { transform: 'none' }], { duration: o.dur || 1000, delay: (o.delay || 0) + i * (o.each || 55), easing: EASE, fill: 'both' });
      a.onfinish = function () { try { a.cancel(); } catch (e) {} };
    });
  }
  var hide = function (els) { els.forEach(function (e) { if (e) e.style.opacity = '0'; }); };
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); e.target._go && e.target._go(); } }); }, { rootMargin: '0px 0px -12% 0px' });
  function onView(el, fn) { if (!el) return; el._go = fn; io.observe(el); }

  /* hero on load */
  var hc = $('.pp-hc'), hp = $('.pp-hp'), ph = $('.uc-ph');
  if (hc) {
    var eb = $('.eb', hc), h1 = $('h1', hc), cards = hp ? $$('.uh', hp) : [], pimg = ph ? $('img', ph) : null, art = $('.uc-hbg .art');
    hide([eb]); words(h1); cards.forEach(function (c) { c.style.opacity = '0'; });
    requestAnimationFrame(function () {
      up(eb, { y: 10, duration: 700 }); rise(h1, { delay: 120, each: 70, dur: 1100 });
      if (art) anim(art, [{ opacity: 0, transform: 'translateY(-16px)' }, { opacity: 1, transform: 'none' }], { duration: 1600, delay: 100 });
      if (ph) anim(ph, [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }], { duration: 1200, delay: 250 });
      if (pimg) anim(pimg, [{ transform: 'scale(1.08)' }, { transform: 'none' }], { duration: 1800, delay: 250 });
      cards.forEach(function (c, i) { anim(c, [{ opacity: 0, transform: 'translateY(26px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 950, delay: 900 + i * 170 }); });
    });
    if (hp && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      hp.addEventListener('pointermove', function (e) {
        var r = hp.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        cards.forEach(function (c, i) { c.style.translate = (x * (i ? -14 : 8)) + 'px ' + (y * (i ? -12 : 7)) + 'px'; });
      });
      hp.addEventListener('pointerleave', function () { cards.forEach(function (c) { c.style.translate = ''; }); });
      cards.forEach(function (c) { c.style.transition = 'translate .6s ' + EASE; });
    }
  }

  /* intro */
  var ui = $('.uc-in');
  if (ui) { var uh = $('h2', ui), up1 = $('p', ui), ub = $('.pp-btn', ui); hide([up1, ub]); words(uh); onView(ui, function () { rise(uh, { each: 55 }); up(up1, { delay: 420 }); up(ub, { delay: 600 }); }); }

  /* section headings and grids */
  $$('.uc-bn .t, .uc-ft .t, .uc-ex .t').forEach(function (t) {
    var h = $('h2', t), e = $('.pp-eb', t); hide([e]); words(h);
    onView(t, function () { if (e) up(e, { y: 10, duration: 700 }); rise(h, { delay: 80, each: 60 }); });
  });
  ['.uc-bn .g', '.uc-ft .g', '.uc-pr', '.uc-ex .g'].forEach(function (sel) {
    var host = $(sel); if (!host) return;
    var items = $$('[data-r]', host); if (!items.length) return;
    hide(items);
    onView(host, function () { items.forEach(function (c, i) { up(c, { delay: i * 110, duration: 950, y: 30 }); }); });
  });
})();
