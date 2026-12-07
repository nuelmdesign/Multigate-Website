/* Interactive dot map: dots swell and glow under the pointer; Multigate's licensed markets are pins that open a small card. */
(function () {
  var D = window.AB_MAP; if (!D) return;
  var W = 1440, H = 468;
  var PINS = [
    { n: 'Canada', x: 212, y: 86, side: 'r' },
    { n: 'Ghana', x: 566, y: 256, side: 'l' },
    { n: 'Nigeria', x: 610, y: 250, side: 't' },
    { n: 'Uganda', x: 716, y: 276, side: 't' },
    { n: 'Kenya', x: 744, y: 284, side: 'r' },
    { n: 'Mozambique', x: 730, y: 340, side: 'l' },
    { n: 'Mauritius', x: 830, y: 346, side: 'r' }
  ];
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var N = D.length / 2;

  function mount(host) {
    if (!host || host._abMap) return; host._abMap = 1;
    host.innerHTML = '';
    var cv = document.createElement('canvas'); cv.className = 'ab2-cv'; cv.setAttribute('aria-hidden', 'true'); host.appendChild(cv);
    var ctx = cv.getContext('2d');
    var pinEls = PINS.map(function (p) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'ab2-pin s-' + p.side;
      b.style.left = (p.x / W * 100) + '%'; b.style.top = (p.y / H * 100) + '%';
      b.setAttribute('aria-expanded', 'false');
      b.innerHTML = '<span class="ab2-pd"></span><span class="ab2-pc"><b>' + p.n + '</b><a href="licences.html">View licences</a></span>';
      host.appendChild(b); return b;
    });
    /* which dots belong to a licensed market */
    var lic = new Uint8Array(N);
    for (var i = 0; i < N; i++) for (var k = 0; k < PINS.length; k++) { var dx = D[2 * i] - PINS[k].x, dy = D[2 * i + 1] - PINS[k].y; if (dx * dx + dy * dy < 15 * 15) { lic[i] = 1; break; } }

    var w = 0, dpr = 1, mx = -999, my = -999, near = 0, tgt = 0, raf = 0, t0 = performance.now();
    function size() {
      var r = host.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    }
    function draw(now) {
      var s = w / W * dpr, R = 110;
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
      var pulse = reduce ? 0 : (Math.sin((now - t0) / 700) + 1) / 2;
      for (var i = 0; i < N; i++) {
        var x = D[2 * i], y = D[2 * i + 1], dx = x - mx, dy = y - my, d = Math.sqrt(dx * dx + dy * dy);
        var f = d < R ? Math.pow(1 - d / R, 1.6) * near : 0;
        var l = lic[i], rx = 3.5 * (1 + f * .9 + l * .15 * pulse), ry = 2.5 * (1 + f * .9 + l * .15 * pulse);
        var a = l || f > .02;
        ctx.fillStyle = a ? 'rgb(' + Math.round(4 + (19 - 4) * Math.max(f, l)) + ',' + Math.round(20 + (98 - 20) * Math.max(f, l)) + ',' + Math.round(49 + (245 - 49) * Math.max(f, l)) + ')' : '#041431';
        ctx.beginPath(); ctx.ellipse(x * s, y * s, rx * s, ry * s, 0, 0, 6.2832); ctx.fill();
      }
    }
    function loop(now) {
      near += (tgt - near) * .12; if (Math.abs(tgt - near) < .005) near = tgt;
      draw(now);
      if (tgt > 0 || near > 0 || !reduce) raf = requestAnimationFrame(loop); else raf = 0;
    }
    var vis = false;
    function run() { if (!raf && vis) raf = requestAnimationFrame(loop); }
    host.addEventListener('pointermove', function (e) {
      var r = host.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * W; my = (e.clientY - r.top) / r.height * H; tgt = 1; run();
    });
    host.addEventListener('pointerleave', function () { tgt = 0; });
    function closeAll(except) { pinEls.forEach(function (b) { if (b !== except) { b.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } }); }
    pinEls.forEach(function (b) {
      b.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;
        var o = !b.classList.contains('open'); closeAll(b); b.classList.toggle('open', o); b.setAttribute('aria-expanded', o ? 'true' : 'false'); e.stopPropagation();
      });
    });
    document.addEventListener('click', function (e) { if (!host.contains(e.target)) closeAll(); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });
    size(); draw(performance.now());
    addEventListener('resize', function () { size(); draw(performance.now()); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) run(); else { cancelAnimationFrame(raf); raf = 0; } }).observe(host);
    else { vis = true; run(); }
  }
  window.ABMap = { mount: mount };
  Array.prototype.forEach.call(document.querySelectorAll('.ab2-map'), mount);
})();
