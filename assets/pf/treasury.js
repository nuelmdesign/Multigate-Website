/* Treasury page behaviour: connect widget scaling on phones, and the sideways "How a flow moves" cards.
   Runs after network.js has laid the sections out. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) [].forEach.call(document.querySelectorAll('.cx-dot'), function (d) { d.remove(); });
  var phone = matchMedia('(max-width: 767px)').matches;
  var root = phone ? document.getElementById('ar-m') : document;
  if (!root) return;
  var $$ = function (s, r) { return [].slice.call((r || root).querySelectorAll(s)); };
  var fitCx = function () { $$('.cx').forEach(function (x) { var w = x.parentNode.clientWidth; x.style.transform = w && w < 600 ? 'scale(' + (w / 600) + ')' : ''; }); };
  var fitW = function () { $$('[data-fit]').forEach(function (x) { var d = +x.getAttribute('data-fit'), w = x.parentNode.clientWidth; x.style.transform = w && w < d ? 'scale(' + (w / d) + ')' : ''; }); };
  fitW(); addEventListener('resize', fitW); setTimeout(fitW, 600);
  fitCx(); addEventListener('resize', fitCx); setTimeout(fitCx, 600);

  /* load reveals: fade-and-rise as sections enter; hero staggers in on load */
  if (!reduce && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('tr-js');
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .15, rootMargin: '0px 0px -6% 0px' });
    var reveal = function (el, d) { if (!el || el.classList.contains('tr-rv')) return; el.classList.add('tr-rv'); if (d) el.style.setProperty('--d', d + 'ms'); io.observe(el); };
    $$('.tr-hd > *').forEach(function (e, i) { reveal(e, i * 80); });
    $$('.tr-row').forEach(function (r) {
      reveal($$('.tr-ctt', r)[0], 0);
      $$('li', r).forEach(function (l, i) { reveal(l, 160 + i * 90); });
      var v = $$('.tr-cv', r)[0]; reveal(v, 120);
      $$('.cx-t', r).forEach(function (t, i) { t.style.setProperty('--i', i); });
    });
    reveal($$('.tr-qt blockquote')[0], 0); reveal($$('.tr-qa')[0], 200);
    $$('.tr-fc').forEach(function (c, i) { reveal(c, i * 90); });
    reveal($$('.tr-mv')[0], 0);
    /* hero (desktop): staggered entrance as soon as the page is ready */
    if (!phone) {
      var hero = [].slice.call(document.querySelectorAll('#header .nwh-l > *, #header .nwh-r.tr-hr'));
      hero.forEach(function (e, i) { e.classList.add('tr-rv'); e.style.setProperty('--d', (80 + i * 90) + 'ms'); });
      requestAnimationFrame(function () { requestAnimationFrame(function () { hero.forEach(function (e) { e.classList.add('in'); }); }); });
    }
  }

  /* cards: drag to scroll with a mouse, arrow keys when focused; touch and trackpads scroll natively */
  $$('.tr-fs').forEach(function (strip) {
    var dn = false, sx = 0, sl = 0;
    strip.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; dn = true; sx = e.clientX; sl = strip.scrollLeft; });
    addEventListener('pointermove', function (e) { if (!dn) return; var d = e.clientX - sx; if (Math.abs(d) > 4) strip.classList.add('drag'); strip.scrollLeft = sl - d; });
    addEventListener('pointerup', function () { dn = false; strip.classList.remove('drag'); });
    strip.addEventListener('keydown', function (e) { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; e.preventDefault(); strip.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * 421, behavior: reduce ? 'auto' : 'smooth' }); });
    strip.addEventListener('dragstart', function (e) { e.preventDefault(); });
  });
})();
