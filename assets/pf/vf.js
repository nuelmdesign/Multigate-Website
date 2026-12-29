/* Vendor Financing: the page comes alive. Same language as Pay-ins and Payouts (word-rise headlines, panel wipes, staggered
   lists, count-ups, pointer depth), with the widgets made interactive: tabs, early payment, payment terms, request payment. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var EASE = 'cubic-bezier(.2,.7,.2,1)';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var G = function (id) { return $('[data-node-id="271:' + id + '"]'); };
  var root = $('.vf-all');
  if (!root) return;
  var S = function () { return Math.min(1, document.documentElement.clientWidth / 1440); };

  /* ---------- widget behaviour (works with or without reduced motion) ---------- */
  function widgets() {
    /* day filters: one active at a time */
    var tabs = $$('[data-node-id="271:1155"] > div');
    function paintTabs(on) {
      tabs.forEach(function (t, i) {
        t.style.transition = 'background .25s, border-color .25s, color .25s, translate .25s';
        t.style.cursor = 'pointer';
        t.style.background = i === on ? '#041431' : '';
        t.style.borderColor = i === on ? '#041431' : '';
        $$('p', t).forEach(function (p) { p.style.color = i === on ? '#fff' : ''; p.style.transition = 'color .25s'; });
      });
    }
    tabs.forEach(function (t, i) { t.addEventListener('click', function () { paintTabs(i); }); });

    /* early payment: the button turns into a Funded tag */
    $$('p', root).filter(function (p) { return p.textContent.trim() === 'Early Payment'; }).forEach(function (p) {
      var btn = p.parentElement; if (!btn) return;
      btn.style.cursor = 'pointer';
      btn.classList.add('vf-ep');
      btn.addEventListener('click', function () {
        if (btn._busy) return; btn._busy = true;
        var ic = $('img', btn);
        var tx = p.textContent;
        p.textContent = 'Requested';
        if (ic) ic.style.opacity = '0';
        btn.classList.add('sent');
        setTimeout(function () { p.textContent = 'Funded'; btn.classList.add('funded'); }, 1100);
        setTimeout(function () { p.textContent = tx; btn.classList.remove('sent', 'funded'); if (ic) ic.style.opacity = ''; btn._busy = false; }, 4200);
      });
    });

    /* request early payment pill */
    var rq = $$('p', root).filter(function (p) { return p.textContent.trim() === 'Request Early Payment'; })[0];
    if (rq) {
      var pill = rq.closest('.bg-black, [class*="rounded-"]'); var host = pill || rq.parentElement;
      var el = rq, chev = null;
      host.style.cursor = 'pointer'; host.classList.add('vf-rq');
      host.addEventListener('click', function () {
        if (host._busy) return; host._busy = true;
        var tx = el.textContent; el.textContent = 'Payment requested'; host.classList.add('sent');
        setTimeout(function () { el.textContent = tx; host.classList.remove('sent'); host._busy = false; }, 2600);
      });
    }

    /* payment terms select */
    var sel = G(1269);
    if (sel) {
      var val = $$('p', sel).filter(function (p) { return /days/.test(p.textContent); })[0];
      var wrap = sel.parentElement; wrap.style.position = 'relative'; sel.style.cursor = 'pointer';
      var menu = document.createElement('div'); menu.className = 'vf-menu';
      ['30 days', '60 days', '90 days'].forEach(function (t) {
        var o = document.createElement('button'); o.type = 'button'; o.textContent = t;
        o.addEventListener('click', function (e) { e.stopPropagation(); val.textContent = t; $$('button', menu).forEach(function (b) { b.classList.toggle('on', b === o); }); close(); });
        menu.appendChild(o);
      });
      $$('button', menu)[0].classList.add('on');
      wrap.appendChild(menu); menu.style.top = (sel.offsetTop + sel.offsetHeight + 6) + 'px';
      var ar = $('[data-name="arrow-down-s-line"]', sel);
      function close() { menu.classList.remove('open'); if (ar) ar.style.transform = ''; }
      sel.addEventListener('click', function () { var o = menu.classList.toggle('open'); if (ar) { ar.style.transition = 'transform .3s'; ar.style.transform = o ? 'rotate(180deg)' : ''; } });
      document.addEventListener('click', function (e) { if (!sel.contains(e.target) && !menu.contains(e.target)) close(); });
    }
  }


  /* ---------- phone: the same pieces, moved into one column ---------- */
  var isPhone = matchMedia('(max-width: 767px)').matches;
  function buildPhone() {
    var cv = G(709), host = cv && cv.parentElement; if (!cv) return;
    var m = document.createElement('div'); m.className = 'vfm';
    var scs = [];
    function sec(cls) { var d = document.createElement('div'); d.className = 'vfm-s ' + (cls || ''); m.appendChild(d); return d; }
    function txt(el, to) { if (!el) return; el.style.cssText += ';position:relative;left:auto;top:auto;transform:none;width:100%;max-width:none'; el.classList.add('vfm-t'); to.appendChild(el); }
    function sc(el, w, h, to) {
      if (!el) return; var wr = document.createElement('div'); wr.className = 'vfm-sc'; var inn = document.createElement('div'); inn.className = 'vfm-in';
      el.style.cssText += ';position:relative;left:0;top:0;transform:none'; inn.style.cssText = 'width:' + w + 'px;height:' + h + 'px'; inn.appendChild(el); wr.appendChild(inn); to.appendChild(wr); scs.push([wr, inn, w, h]);
    }
    var a = sec('vfm-hero'); txt(G(743), a); sc(G(760), 620, 520, a);
    var b = sec(); txt(G(1478), b); txt(G(1485), b); sc(G(1439), 600, 550, b);
    var d = sec('vfm-dark'), hd = G(1116); txt(hd, d); hd.style.height = 'auto';
    var d1 = document.createElement('div'); d1.className = 'vfm-g'; d.appendChild(d1); txt(G(1124), d1); sc(G(1151), 600, 550, d1);
    var d2 = document.createElement('div'); d2.className = 'vfm-g'; d.appendChild(d2); sc(G(1278), 600, 550, d2); txt(G(1379), d2);
    var d3 = document.createElement('div'); d3.className = 'vfm-g'; d.appendChild(d3); txt(G(1408), d3); sc(G(1248), 600, 550, d3);
    var e = sec('vfm-hw'); var blk = document.getElementById('pp-blk');
    if (blk) {
      var tb = $('.tb', blk), eh = document.createElement('div'); eh.className = 'ppm d lt';
      eh.innerHTML = '<div class="bh"><div class="pp-eb">' + $('.pp-eb', tb).innerHTML + '</div><h2>' + $('h2', tb).innerHTML + '</h2><p class="d">' + $('p.d', tb).innerHTML + '</p></div>' +
        $$('.row', blk).map(function (r) { return '<div class="rw"><span class="n">' + $('.n', r).textContent + '</span><div><h3>' + $('h3', r).innerHTML + '</h3><p>' + $('.bd p', r).innerHTML + '</p></div></div>'; }).join('');
      e.appendChild(eh);
    }
    var f = sec(); txt(G(1528), f);
    [[1535, 1594], [1598, 1623], [1627, 1646]].forEach(function (pr) { var g = document.createElement('div'); g.className = 'vfm-g'; f.appendChild(g); sc(G(pr[0]), 396, 280, g); txt(G(pr[1]), g); });
    cv.style.display = 'none'; host.appendChild(m);
    function fit() {
      var w = Math.min(document.documentElement.clientWidth - 40, 640);
      scs.forEach(function (x) { var k = w / x[2]; x[1].style.transform = 'scale(' + k + ')'; x[0].style.height = x[3] * k + 'px'; x[0].style.width = w + 'px'; });
    }
    fit(); addEventListener('resize', fit);
  }
  if (isPhone) buildPhone();

  /* depth marks used by the hover css */
  function mark() {
    ['1439', '1248', '1277', '1535', '1598', '1627'].forEach(function (id) { var e = G(id); if (e) e.setAttribute('data-vp', ''); });
    $$('[data-name="List Item"]', root).forEach(function (e) { e.classList.add('vf-li'); });
  }
  mark(); widgets();

  if (reduce) return;

  /* ---------- motion helpers ---------- */
  function anim(el, frames, o) {
    if (!el) return null;
    var a = el.animate(frames, Object.assign({ duration: 900, easing: EASE, fill: 'both' }, o || {}));
    a.onfinish = function () { try { a.cancel(); } catch (e) {} if (el._hide) { el.style.opacity = ''; el._hide = 0; } };
    return a;
  }
  var up = function (el, o) {
    o = o || {};
    return anim(el, [{ opacity: 0, translate: (o.x || 0) + 'px ' + (o.y == null ? 22 : o.y) + 'px' }, { opacity: 1, translate: '0 0' }], o);
  };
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
            w.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding:0 .04em .16em;margin:0 -.04em -.16em';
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
      var a = w.animate([{ transform: 'translateY(112%) rotate(4deg)' }, { transform: 'none' }], { duration: o.dur || 1000, delay: (o.delay || 0) + i * (o.each || 50), easing: EASE, fill: 'both' });
      a.onfinish = function () { try { a.cancel(); } catch (e) {} };
    });
  }
  function hide(els) { els.forEach(function (e) { if (e) { e.style.opacity = '0'; e._hide = 1; } }); }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); e.target._go && e.target._go(); } }); }, { rootMargin: '0px 0px -10% 0px' });
  function onView(el, fn) { if (!el) return; el._go = fn; io.observe(el); }
  function wipe(el, o) { o = o || {}; return anim(el, [{ clipPath: 'inset(' + (o.from || '100% 0 0 0') + ')' }, { clipPath: 'inset(0 0 0 0)' }], { duration: o.dur || 1100, delay: o.delay || 0, easing: 'cubic-bezier(.65,0,.35,1)' }); }

  /* count-up of money and numbers, keeping the original formatting */
  function countUp(el, o) {
    var t = el.textContent.trim(); var m = t.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/); if (!m) return;
    var dec = (m[2].split('.')[1] || '').length, end = parseFloat(m[2].replace(/,/g, '')), t0 = performance.now(), dur = (o && o.dur) || 1300, dl = (o && o.delay) || 0;
    el.textContent = m[1] + (0).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + m[3];
    (function tick(now) {
      var k = Math.max(0, Math.min(1, (now - t0 - dl) / dur)), e = 1 - Math.pow(1 - k, 4);
      el.textContent = m[1] + (end * e).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',').replace(/^(\d+)(\.\d+)?$/, function (x) { return x; }) + m[3];
      if (k < 1) requestAnimationFrame(tick); else el.textContent = t;
    })(t0);
  }
  /* text block: eyebrow, headline, copy, list, buttons arrive in sequence */
  function textBlock(rt, base) {
    base = base || 0;
    var eb = $('p.ff-jb', rt); var ebr = eb && eb.closest('[data-name="Eyebrow"]') || (eb && eb.parentElement);
    var hd = $('.ff-pt', rt);
    var cp = $$('p', rt).filter(function (p) { return !p.closest('.ff-pt') && !p.classList.contains('ff-jb') && !p.closest('[data-name="List Item"]') && !p.closest('.rl') && p.textContent.trim().length > 28; });
    var li = $$('[data-name="List Item"]', rt);
    var bt = $$('[class*="rounded-[200px]"]', rt);
    if (ebr) up(ebr, { y: 10, duration: 700, delay: base });
    if (hd) rise(hd, { delay: base + 80, each: 55, dur: 1050 });
    cp.forEach(function (p, i) { up(p, { delay: base + 380 + i * 120, duration: 900 }); });
    li.forEach(function (l, i) { up(l, { x: -14, y: 6, delay: base + 560 + i * 110, duration: 800 }); });
    bt.forEach(function (b, i) { up(b, { delay: base + 780 + i * 100, duration: 900, y: 14 }); });
  }
  function holdText(rt) {
    var eb = $('p.ff-jb', rt); var ebr = eb && (eb.closest('[data-name="Eyebrow"]') || eb.parentElement);
    var cp = $$('p', rt).filter(function (p) { return !p.closest('.ff-pt') && !p.classList.contains('ff-jb') && !p.closest('[data-name="List Item"]') && !p.closest('.rl') && p.textContent.trim().length > 28; });
    hide([ebr].concat(cp, $$('[data-name="List Item"]', rt), $$('[class*="rounded-[200px]"]', rt)));
    var hd = $('.ff-pt', rt); if (hd) words(hd);
  }

  /* ---------- hero, on load ---------- */
  var hc = G(743), hp = G(760);
  if (hc && hp) {
    var eb = $('p.ff-jb', hc), h1 = G(748), sub = G(750), btns = $$('[class*="rounded-[200px]"]', hc);
    var ebr = eb && eb.parentElement;
    var card = G(761);
    var rows = card ? $$('.border-b, [class*="border-t"]', card) : [];
    hide([ebr, sub].concat(btns, [card]));
    words(h1);
    setTimeout(function () {
      up(ebr, { y: 10, duration: 700 });
      rise(h1, { delay: 80, each: 70, dur: 1100 });
      up(sub, { delay: 460, duration: 900 });
      btns.forEach(function (b, i) { up(b, { delay: 640 + i * 110, duration: 900, y: 14 }); });
      wipe(hp, { from: '0 0 100% 0', dur: 1200, delay: 100 });
      card.style.opacity = '';
      anim(card, [{ opacity: 0, translate: '0 50px', scale: '.97' }, { opacity: 1, translate: '0 0', scale: '1' }], { duration: 1100, delay: 520 });
    }, 120);
  }

  /* ---------- scroll reveals ---------- */
  var heads = $$('.ff-pt', root).filter(function (h) { return !h.closest('[data-node-id="271:743"]') && !h.closest('[data-node-id="271:760"]') && true; });
  var done = [];
  heads.forEach(function (h) {
    var rt = h.parentElement, hasEb;
    while (rt && rt !== root) { if ($('p.ff-jb', rt)) break; rt = rt.parentElement; }
    if (!rt || rt === root || done.indexOf(rt) > -1) return;
    done.push(rt); holdText(rt);
    onView(h, function () { textBlock(rt); });
  });

  /* panels (the tinted boxes the widgets sit on) */
  var panels = $$('[class*="from-[#e8f0ff]"],[class*="from-[#e3ecfc]"],[class*="bg-[#f8f8f8]"][class*="overflow-clip"],[class*="bg-[#e8f0ff]"]', root).filter(function (p) { return !p.closest('[data-node-id="271:760"]') && p !== G(760); });
  panels.forEach(function (p, i) {
    var inner = p.firstElementChild; if (inner) inner.style.opacity = '0';
    p.style.opacity = '0'; p._hide = 1;
    onView(p, function () {
      p.style.opacity = '';
      var a = p.animate([{ clipPath: 'inset(100% 0 0 0)', opacity: 0 }, { clipPath: 'inset(86% 0 0 0)', opacity: 1, offset: .04 }, { clipPath: 'inset(0 0 0 0)', opacity: 1 }], { duration: 1150, delay: 40, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'both' });
      a.onfinish = function () { try { a.cancel(); } catch (e) {} p.style.clipPath = ''; p._hide = 0; };
      if (inner) { inner.style.opacity = ''; var b = anim(inner, [{ opacity: 0, translate: '0 44px', scale: '.965' }, { opacity: 1, translate: '0 0', scale: '1' }], { duration: 1100, delay: 380 }); b.onfinish = function () { try { b.cancel(); } catch (e) {} }; }
    });
  });

  /* blue rule in "why it matters" and the thin dividers draw across */
  $$('img', root).filter(function (i) { return /line2(10|11)|line16/.test(i.src) || /line2(10|11)/.test(i.getAttribute('src') || ''); }).forEach(function (im) {
    var w = im.parentElement; w.style.clipPath = 'inset(0 100% 0 0)';
    onView(w, function () { var a = anim(w, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], { duration: 1200, easing: 'cubic-bezier(.65,0,.35,1)' }); a.onfinish = function () { try { a.cancel(); } catch (e) {} w.style.clipPath = ''; }; });
  });
  $$('[class*="bg-[#1362f5]"][class*="h-"], [class*="h-[2px]"], [class*="h-[3px]"]', root).forEach(function (l) {
    if (l.offsetHeight > 4 || l.offsetWidth < 100) return;
    l.style.transformOrigin = '0 50%'; l.style.scale = '0 1';
    onView(l, function () { l.style.transition = 'scale 1.3s cubic-bezier(.65,0,.35,1)'; requestAnimationFrame(function () { l.style.scale = '1 1'; }); });
  });

  /* how it works: the heading block arrives with the pinned section */
  var tbx = $('#pp-blk .tb');
  if (tbx) {
    var teb = $('.pp-eb', tbx), th = $('h2', tbx), tp = $('p.d', tbx), rws = $('#pp-blk .rows');
    hide([teb, tp, rws]); words(th);
    onView($('#pp-blk .stick'), function () {
      up(teb, { y: 10, duration: 700 }); rise(th, { delay: 80, each: 60, dur: 1050 }); up(tp, { delay: 420, duration: 900 });
      rws.style.opacity = ''; anim(rws, [{ opacity: 0, translate: '0 30px' }, { opacity: 1, translate: '0 0' }], { duration: 1000, delay: 560 });
    });
  }

  /* flow cards and captions */
  [[1535, 1594], [1598, 1623], [1627, 1646]].forEach(function (pr, i) {
    var cap = G(pr[1]); if (cap) { cap.style.opacity = '0'; onView(cap, function () { cap.style.opacity = ''; anim(cap, [{ opacity: 0, translate: '0 22px' }, { opacity: 1, translate: '0 0' }], { duration: 900, delay: 500 + i * 120 }); }); }
  });

  /* numbers count up when their widget arrives */
  $$('p', root).filter(function (p) {
    return !p.children.length && /^\$[\d,]+\.\d\d$/.test(p.textContent.trim()) && !p.closest('[data-node-id="271:760"]') && !p.closest('[data-node-id="271:1123"]') && !p.closest('[data-node-id="271:1277"]');
  }).forEach(function (p) { var t = p.textContent; onView(p, function () { countUp(p, { delay: 500 }); }); });

  /* the vendor-paid / funded states pulse when the widget lands */
  var fund = G(1460); if (fund) onView(fund, function () { anim(fund, [{ scale: '1' }, { scale: '1.12' }, { scale: '1' }], { duration: 700, delay: 1400, fill: 'none' }); });

  /* ---------- parallax: panel contents drift against the scroll ---------- */
  var par = [];
  function reg(el, k, h) { if (el) { el.classList.add('vf-par'); par.push({ el: el, k: k, h: h }); } }
  reg(G(761), -0.05);
  panels.forEach(function (p, i) { var tbl = p === G(1151); reg(p.firstElementChild, tbl ? 0 : (i % 2 ? 0.05 : -0.06), tbl ? 52 : 0); });
  var tk = 0;
  function loop() {
    tk = 0; var vh = innerHeight, s = S();
    par.forEach(function (o) {
      var r = o.el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var d = (r.top + r.height / 2 - vh / 2) / s;
      o.el.style.setProperty('--py', (d * o.k).toFixed(1) + 'px');
      if (o.h) { var pr = Math.max(0, Math.min(1, ((vh - r.top) / (vh + r.height) - .2) / .5)); o.el.style.setProperty('--dx', (pr * o.h).toFixed(1) + 'px'); }
    });
  }
  addEventListener('scroll', function () { if (!tk) tk = requestAnimationFrame(loop); }, { passive: true });
  addEventListener('resize', loop); setTimeout(loop, 300);

  /* pointer depth on the hero invoice and the big widgets */
  if (fine) {
    [G(761), G(1440), G(1250)].forEach(function (el) {
      if (!el) return;
      var host = el.parentElement;
      host.addEventListener('pointermove', function (e) {
        var r = host.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.setProperty('--dx', (x * 14).toFixed(1) + 'px'); el.style.setProperty('--dy', (y * 10).toFixed(1) + 'px');
      });
      host.addEventListener('pointerleave', function () { el.style.setProperty('--dx', '0px'); el.style.setProperty('--dy', '0px'); });
      el.classList.add('vf-par');
    });
  }
})();
