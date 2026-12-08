/* Keeps every call-to-action the same on-screen size even when it sits inside a card that the page scales (e.g. the stacked product cards).
   It reads the scale the ancestors apply and cancels it with an equal and opposite zoom on the button. Unscaled buttons are left alone. */
(function () {
  'use strict';
  var SEL = '[class*="bg-[#1261f2]"][class*="rounded-["], [class*="bg-[#1362f5]"][class*="rounded-["]';
  var btns = [].slice.call(document.querySelectorAll(SEL)).filter(function (b) { return !b.closest('#pf-nav, #pm-nav'); });
  if (!btns.length) return;
  function scaleOf(el) {
    var k = 1;
    for (var n = el.parentElement; n && n !== document.body; n = n.parentElement) {
      var cs = getComputedStyle(n);
      if (cs.transform && cs.transform !== 'none') { var m = new DOMMatrix(cs.transform); k *= Math.sqrt(m.a * m.a + m.b * m.b); }
      if (cs.scale && cs.scale !== 'none') k *= parseFloat(cs.scale.split(' ')[0]) || 1;
    }
    return k;
  }
  var raf = 0, quiet = 0;
  function run() {
    raf = 0;
    btns.forEach(function (b) {
      var k = scaleOf(b), z = Math.abs(k - 1) > .02 && k > 0.05 ? 1 / k : 1;
      var cur = parseFloat(b.dataset.ctaz || '1');
      if (Math.abs(cur - z) > .004) { b.style.zoom = z === 1 ? '' : z.toFixed(4); b.dataset.ctaz = z; }
    });
  }
  function queue() { if (!raf) raf = requestAnimationFrame(run); }
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  setInterval(queue, 250); queue();
})();
