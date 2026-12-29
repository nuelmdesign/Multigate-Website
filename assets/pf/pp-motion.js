/* Pay-ins and Payouts: the page comes alive. Load choreography in the hero, scroll reveals with word-by-word headlines,
   a count-up on the balance, bars that grow, widgets that lift and follow the pointer, and rows and steps that respond to hover. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phone = matchMedia('(max-width: 767px)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var EASE = 'cubic-bezier(.2,.7,.2,1)';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var done = function (a, el) { a.onfinish = function () { try { a.cancel(); } catch (e) {} if (el) { el.style.opacity = ''; el.style.transform = ''; el.style.clipPath = ''; } }; };
  function anim(el, frames, o) {
    if (!el) return null;
    var a = el.animate(frames, Object.assign({ duration: 900, easing: EASE, fill: 'both' }, o || {})); done(a, el); return a;
  }
  var up = function (el, o) { o = o || {}; return anim(el, [{ opacity: 0, transform: 'translateY(' + (o.y == null ? 22 : o.y) + 'px)' }, { opacity: 1, transform: 'none' }], o); };

  /* headline words rise out of a mask */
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
  /* hold things back until their moment, so there is no flash before the reveal */
  function hide(els) { els.forEach(function (e) { if (e) e.style.opacity = '0'; }); }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); e.target._go && e.target._go(); } }); }, { rootMargin: '0px 0px -12% 0px' });
  function onView(el, fn) { if (!el) return; el._go = fn; io.observe(el); }

  if (reduce) return;

  /* ---------- hero, on load ---------- */
  var hc = $('.pp-hc'), hp = $('.pp-hp');
  if (hc && hp) {
    var eb = $('.eb', hc), h1 = $('h1', hc), sub = $('.sub', hc), btn = $('.pp-btn', hc);
    hide([eb, sub, btn]);
    words(h1);
    var main = $('.main', hp), bcs = $$('.bc', hp), bars = $$('.bars b', hp), labels = $$('.lb, .lg, .tt, .ln', hp);
    var bcOp = bcs.map(function (b) { return b.style.opacity || '1'; });
    hide([main].concat(bcs));
    var T = 120;
    setTimeout(function () {
      up(eb, { y: 10, duration: 700 });
      rise(h1, { delay: 80, each: 60, dur: 1100 });
      up(sub, { delay: 420, duration: 900 });
      up(btn, { delay: 600, duration: 900, y: 14 });
      /* panel wipes in from the bottom while the card inside settles */
      anim(hp, [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 1100, delay: 100, easing: 'cubic-bezier(.65,0,.35,1)' });
      main.style.opacity = '';
      anim(main, [{ opacity: 0, transform: 'translateY(40px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 1000, delay: 500 });
      labels.forEach(function (l, i) { up(l, { y: 8, delay: 760 + i * 50, duration: 700 }); });
      bars.forEach(function (b, i) {
        anim(b, [{ transform: 'scaleY(0)', transformOrigin: '50% 100%' }, { transform: 'scaleY(1)', transformOrigin: '50% 100%' }], { duration: 900, delay: 800 + i * 40 + (b.className === 'dk' ? 70 : 0) });
      });
      bcs.forEach(function (b, i) {
        b.style.opacity = '';
        var a = anim(b, [{ opacity: 0, transform: 'translateX(36px)' }, { opacity: +bcOp[i], transform: 'none' }], { duration: 900, delay: 900 + i * 110 });
        a.onfinish = function () { try { a.cancel(); } catch (e) {} b.style.opacity = bcOp[i]; b.style.transform = ''; };
      });
      var bal = $('.tt .b', hp);
      if (bal) {
        var m = bal.textContent.match(/^(\D*)([\d,]+\.\d+)$/);
        if (m) {
          var end = parseFloat(m[2].replace(/,/g, '')), t0 = performance.now() + 900, dur = 1400;
          bal.textContent = m[1] + '0.00';
          (function tickN(now) {
            var k = Math.max(0, Math.min(1, (now - t0) / dur)), e = 1 - Math.pow(1 - k, 4);
            bal.textContent = m[1] + (end * e).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            if (k < 1) requestAnimationFrame(tickN);
          })(performance.now());
        }
      }
    }, T);
  }

  /* ---------- scroll reveals ---------- */
  var ib = $('#intro');
  if (ib) {
    var ie = $('.pp-eb', ib), ih = $('h2, h1', ib) || $$('p', ib)[1], ips = $$('p', ib);
    var head = ips.filter(function (p) { return p.parentNode.contains(ie) === false && p.textContent.length < 120 && p.textContent.length > 20; })[0];
    var body = ips.filter(function (p) { return p.textContent.length >= 120; })[0];
    var sec = ib.firstElementChild;
    hide([ie, body]); if (head) words(head);
    onView(sec, function () { up(ie, { y: 10, duration: 700 }); rise(head, { each: 50 }); up(body, { delay: 500 }); });
  }
  var blk = $('#pp-blk');
  if (blk) {
    var tb = $('.tb', blk);
    // the dark section is pinned: the title block gets its reveal the first time the section reaches the screen
    if (tb) { hide([$('.pp-eb', tb), $('p.d', tb)]); words($('h2', tb)); onView(blk, function () { up($('.pp-eb', tb), { y: 10 }); rise($('h2', tb), { each: 60 }); up($('p.d', tb), { delay: 450 }); }); }
  }
  var fl = $('#flow');
  if (fl) {
    var fin = fl.firstElementChild, fe = $('.pp-eb', fin), fh = $('h2', fin), fb = $('.bt', fin), fr = $('.st > img', fin), fits = $$('.it', fin);
    hide([fe, fb, fr].concat(fits)); words(fh);
    onView(fin, function () {
      up(fe, { y: 10, duration: 700 }); rise(fh, { each: 55 }); up(fb, { delay: 450, y: 14 });
      anim(fr, [{ opacity: 0, transform: 'scaleX(0)', transformOrigin: '0 50%' }, { opacity: 1, transform: 'scaleX(1)', transformOrigin: '0 50%' }], { duration: 1400, delay: 500, easing: 'cubic-bezier(.65,0,.35,1)' });
      fits.forEach(function (it, i) { up(it, { delay: 700 + i * 140, y: 28, duration: 900 }); });
    });
  }
  var ft = $('#footer');
  if (ft) {
    var big = $('.big', ft), fsb = $('.sb', ft), fbk = $('.bk', ft), fcs = $$('.fc, .tg, .lg', ft), rb = $('.rb', ft);
    hide([fsb, fbk, rb].concat(fcs)); words(big);
    onView(ft.firstElementChild, function () {
      rise(big, { each: 80, dur: 1200 }); up(fsb, { delay: 500 }); up(fbk, { delay: 700, y: 14 });
      anim(rb, [{ opacity: 0, transform: 'translateY(30px) scale(1.04)' }, { opacity: 1, transform: 'none' }], { duration: 1600, delay: 300 });
      fcs.forEach(function (c, i) { up(c, { delay: 900 + i * 70, y: 16, duration: 800 }); });
    });
  }
  /* each problem-section visual gets a small entrance every time it becomes the active one */
  var vis = $$('.pp-prob .vis > .v');
  if (vis.length) {
    var mo = new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        var v = m.target;
        if (v.classList.contains('on') && !m.oldValue.match(/\bon\b/)) {
          $$('.w-flags span, .w-seg b, .w-pay .lst > *, .w-pay .cs > div, .w-fx .row, .w-bal > *', v).slice(0, 14).forEach(function (n, i) {
            n.animate([{ opacity: .0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: 140 + i * 45, easing: EASE, fill: 'backwards' });
          });
        }
      });
    });
    vis.forEach(function (v) { mo.observe(v, { attributes: true, attributeFilter: ['class'], attributeOldValue: true }); });
  }

  /* ---------- pointer: widgets follow the cursor a little and lift ---------- */
  if (fine && !phone) {
    if (hp) {
      var layers = [[$('.main', hp), 6], [$('.bc.big', hp), 14]].concat($$('.bc:not(.big)', hp).map(function (b) { return [b, 9]; }));
      var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
      var loop = function () {
        cx += (tx - cx) * .1; cy += (ty - cy) * .1;
        layers.forEach(function (l) { if (l[0]) l[0].style.translate = (cx * l[1]).toFixed(2) + 'px ' + (cy * l[1]).toFixed(2) + 'px'; });
        raf = (Math.abs(tx - cx) + Math.abs(ty - cy) > .001) ? requestAnimationFrame(loop) : 0;
      };
      hp.addEventListener('pointermove', function (e) { var r = hp.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2; if (!raf) raf = requestAnimationFrame(loop); });
      hp.addEventListener('pointerleave', function () { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
    }
    /* problem-section widgets: a soft depth shift toward the cursor */
    $$('.pp-prob .vis .v').forEach(function (v) {
      var parts = $$('.w-flags, .w-api, .w-bal, .w-pay, .w-fx', v);
      v.addEventListener('pointermove', function (e) {
        var r = v.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width - .5), y = ((e.clientY - r.top) / r.height - .5);
        parts.forEach(function (p, i) { p.style.translate = (x * (8 + i * 4)).toFixed(1) + 'px ' + (y * (6 + i * 3)).toFixed(1) + 'px'; });
      });
      v.addEventListener('pointerleave', function () { parts.forEach(function (p) { p.style.translate = ''; }); });
    });
  }
})();
