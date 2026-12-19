/* Inner-page hero is capped at 608px: the section is trimmed to that height, the headline block stays centred in what is left
   and everything anchored to the bottom of the hero (curve, glow) moves up with the new bottom edge. Runs after pf.js has fitted the sections. */
(function () {
  'use strict';
  var W = 1440;
  function fill() {
    var sec = document.getElementById('header');
    if (!sec || !sec.classList.contains('pf-sec') || sec.offsetParent === null) return;
    var inner = sec.firstElementChild, h = parseFloat(sec.style.getPropertyValue('--h'));
    if (!inner || !h) return;
    var s = Math.min(1, document.documentElement.clientWidth / W);
    var T = 608, ec = T - h;            /* inner-page hero is a fixed 608px tall (design px) */
    sec.style.height = (T * s) + 'px';
    sec.style.overflow = 'hidden';
    Array.prototype.forEach.call(inner.children, function (el) {
      if (getComputedStyle(el).position !== 'absolute') return;
      if (el._hf === undefined) {
        var t = parseFloat(el.style.top || getComputedStyle(el).top);
        el._hf = isNaN(t) ? null : t;
      }
      if (el._hf === null) return;
      var shift = el._hf >= 560 ? ec : (el._hf >= 120 ? ec / 2 + 22 : 0);
      el.style.top = (el._hf + shift) + 'px';
    });
  }
  var raf = 0;
  function q() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; fill(); }); }
  addEventListener('resize', function () { setTimeout(q, 40); });
  addEventListener('load', q);
  [0, 150, 500, 1200].forEach(function (t) { setTimeout(q, t); });
  q();
})();
