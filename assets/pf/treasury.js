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
  fitCx(); addEventListener('resize', fitCx); setTimeout(fitCx, 600);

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
