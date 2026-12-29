/* Pay-ins and Payouts: the two pinned sections. Scroll drives a continuous position f; the active state is round(f). */
(function () {
  'use strict';
  var PH = matchMedia('(max-width: 767px)').matches;
  if (PH) { if (document.getElementById('pp-prob')) phone(); return; }
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var secs = [].slice.call(document.querySelectorAll('.pp-ps'));
  var items = secs.map(function (el) {
    var cv = el.querySelector('.pp-cv');
    return { el: el, stick: el.firstElementChild, cv: cv, w: parseFloat(cv.style.width), h: parseFloat(cv.style.height), n: +el.getAttribute('data-n'), f: 0, t: 0, idx: -1, top: 0, D: 0, s: 1,
      kind: el.id === 'pp-prob' ? 'prob' : 'blk' };
  });
  var vh = 0, vw = 0;
  function layout() {
    vw = document.documentElement.clientWidth; vh = window.innerHeight;
    items.forEach(function (it) {
      var s = Math.min(1, vw / it.w, vh / it.h);
      it.s = s;
      it.cv.style.transform = 'translate(-50%,-50%) scale(' + s + ')';
      it.cv.style.transformOrigin = '50% 50%';
      it.D = it.n * vh * (it.kind === 'prob' ? 0.75 : 0.65);
      it.el.style.height = (vh + it.D) + 'px';
      it.stick.style.height = vh + 'px';
      it.top = it.el.getBoundingClientRect().top + window.scrollY;
    });
  }
  function target(it) {
    var p = Math.max(0, Math.min(1, (window.scrollY - it.top) / it.D));
    return Math.max(0, Math.min(it.n - 1, p * it.n - 0.5));
  }
  function apply(it) {
    var f = it.f, idx = Math.round(f);
    if (it.kind === 'prob') {
      var qs = it.el.querySelector('.qs');
      qs.style.transform = 'translateY(' + (-f * 250) + 'px)';
      [].forEach.call(qs.children, function (q, i) { q.style.opacity = (1 - Math.min(1, Math.abs(f - i)) * 0.6).toFixed(3); });
    }
    if (idx !== it.idx) {
      it.idx = idx;
      if (it.kind === 'prob') {
        [].forEach.call(it.el.querySelectorAll('.vis > .v'), function (v, i) { v.classList.toggle('on', i === idx); });
        [].forEach.call(it.el.querySelectorAll('.rt > div'), function (v, i) { v.classList.toggle('on', i === idx); });
      } else {
        [].forEach.call(it.el.querySelectorAll('.row'), function (v, i) { v.classList.toggle('on', i === idx); });
      }
    }
  }
  var raf = 0;
  function tick() {
    raf = 0;
    var busy = false;
    items.forEach(function (it) {
      it.t = target(it);
      var d = it.t - it.f;
      if (reduce || Math.abs(d) < 0.002) it.f = it.t; else { it.f += d * 0.14; busy = true; }
      apply(it);
    });
    if (busy) raf = requestAnimationFrame(tick);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }
  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', function () { layout(); kick(); });
  window.addEventListener('load', function () { layout(); kick(); });
  layout(); kick();
})();

/* Phone: one column. The pinned sections become plain stacked blocks; each visual is scaled to the screen width. */
function phone() {
  var W = document.documentElement.clientWidth;
  var hp = document.querySelector('.pp-hp');
  if (hp) { var z = (W - 40) / 620; hp.style.transform = 'scale(' + z + ')'; hp.style.margin = '0 20px ' + (520 * z - 520 + 40) + 'px'; }
  var prob = document.getElementById('pp-prob'), blk = document.getElementById('pp-blk');
  var qs = prob.querySelectorAll('.q p'), vs = prob.querySelectorAll('.vis > .v'), rs = prob.querySelectorAll('.rt > div');
  var k = (W - 40) / 450, host = document.createElement('div'); host.className = 'ppm';
  [].forEach.call(qs, function (q, i) {
    var it = document.createElement('div'); it.className = 'it';
    it.innerHTML = '<p class="qq">' + q.innerHTML + '</p><div class="vw" style="height:' + (500 * k) + 'px;padding-left:' + (37 * k) + 'px"></div><div class="rr">' + rs[i].innerHTML + '</div>';
    var v = vs[i].cloneNode(true); v.className = 'v'; v.style.transform = 'scale(' + (k * 0.92) + ')'; v.style.left = (37 * k) + 'px';
    it.querySelector('.vw').appendChild(v); host.appendChild(it);
  });
  prob.parentNode.insertBefore(host, prob);
  var d = document.createElement('div'); d.className = 'ppm d';
  var tb = blk.querySelector('.tb');
  d.innerHTML = '<div class="bh"><div class="pp-eb w">' + tb.querySelector('.pp-eb').innerHTML + '</div><h2>' + tb.querySelector('h2').innerHTML + '</h2><p class="d">' + tb.querySelector('p.d').innerHTML + '</p></div>' +
    [].map.call(blk.querySelectorAll('.row'), function (r) { return '<div class="rw"><span class="n">' + r.querySelector('.n').textContent + '</span><div><h3>' + r.querySelector('h3').innerHTML + '</h3><p>' + r.querySelector('.bd p').innerHTML + '</p></div></div>'; }).join('');
  blk.parentNode.insertBefore(d, blk);
}
