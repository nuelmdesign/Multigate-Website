/* Multigate ribbon: a living dot pattern that sits behind the footer call-to-action, on every page.
   Drawn in code (about 3KB), so it stays sharp at any size. It never sits behind text: dots fade to nothing around the heading,
   the paragraph and the button, and the band lies in the gap above the link columns. Colours come from the brand palette:
   blue-deep, blue and blue-tint, with a little mint (accent/green) drifting through the bright core.
   Pointer: the band swells where the visitor is. It pauses off-screen and draws one still frame under reduced motion. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phone = matchMedia('(max-width: 767px)').matches;
  var DEEP = [16, 82, 204], BLUE = [19, 123, 245], TINT = [207, 220, 248], MINT = [76, 246, 185];
  var mix = function (a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
  var sm = function (a, b, x) { var t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  var host, cv, W, H, hold = null;
  if (phone) {
    host = document.querySelector('.pm-fcta');
    if (!host) return;
    host.style.position = 'relative'; host.style.paddingBottom = (parseFloat(getComputedStyle(host).paddingBottom) + 190) + 'px';
    cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;left:50%;bottom:0;width:100vw;margin-left:-50vw;height:190px;pointer-events:none;display:block';
    host.appendChild(cv);
  } else {
    var sec = document.getElementById('footer'); if (!sec) return;
    host = sec;
    sec.style.position = 'relative'; sec.style.overflow = 'hidden';
    var inner = sec.firstElementChild; inner.style.position = 'relative'; inner.style.zIndex = '1';
    cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;left:0;width:100%;pointer-events:none;display:block;z-index:0';
    sec.appendChild(cv);   /* last child: the page scripts treat the section's first child as the footer canvas */
  }
  var ctx = cv.getContext('2d');
  var st = { mx: -1, sx: .5, vis: false }, S = 1, WD = 1440, HD = 640, TOP = 20;   /* design px: canvas spans footer y 20 to 660 */
  function size() {
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    if (phone) { W = cv.offsetWidth; H = cv.offsetHeight; WD = W; HD = H; S = 1; }
    else {
      var cw = document.documentElement.clientWidth; S = Math.min(1, cw / 1440); WD = cw / S; HD = 640;
      cv.style.top = TOP * S + 'px'; cv.style.height = HD * S + 'px';
      W = cw; H = HD * S;
    }
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr * S, 0, 0, dpr * S, 0, 0);
  }
  size(); addEventListener('resize', function () { size(); if (reduce) draw(4); });

  /* where the band runs, in canvas px: it rises at both edges and passes low in the middle, under the button */
  function shape(u) {
    if (phone) return { c: HD * .5 + Math.sin(u * 5) * 6, h: 40 + 24 * Math.abs(Math.sin(u * 3.2)) };
    var e = Math.pow(Math.abs(u - .5) * 2, 2.2);
    return { c: 520 - 372 * e, h: 62 + 92 * e };   /* middle at footer y 540, under the button; the arms climb to both screen edges */
  }
  /* no dots behind the text block: a feathered rectangle around the heading, paragraph and button (design px, centred) */
  function clear(x, y) {
    if (phone) return 1;
    var cx = WD / 2, dx = Math.max(cx - 290 - x, x - (cx + 290), 0), dy = Math.max(40 - y, y - 436, 0);
    return sm(0, 34, Math.hypot(dx, dy));
  }

  function draw(t) {
    ctx.clearRect(0, 0, WD + 2, HD + 2);
    ctx.globalCompositeOperation = 'lighter';
    var step = phone ? 6 : 8;
    for (var layer = 0; layer < 2; layer++) {
      var ph = layer * 2.3, gap = layer ? 9 : 7;
      for (var x = 0; x <= WD; x += step) {
        var u = x / WD, s = shape(u);
        var bulge = st.mx < 0 ? 0 : Math.exp(-Math.pow((u - st.sx) / .14, 2)) * (phone ? 10 : 22);
        var c = s.c + (layer ? 12 : -8) + Math.sin(u * 6 + t * (.3 + layer * .08) + ph) * (phone ? 8 : 16) - bulge * .5;
        var half = s.h * (layer ? .78 : 1) * (.7 + .3 * Math.sin(u * 4.2 + t * .22 + ph * 1.5)) + bulge;
        var top = c - half, n = Math.max(2, Math.floor(half * 2 / gap));
        for (var i = 0; i <= n; i++) {
          var k = i / n, y = top + k * half * 2, m = 1 - Math.abs(k - .5) * 2;
          var f = clear(x, y); if (f < .02) continue;
          var col = mix(mix(DEEP, BLUE, Math.pow(m, 1.1)), TINT, Math.pow(m, 3.2) * .85);
          var pocket = sm(.55, 1, Math.sin(u * 7 - t * .35 + layer * 2) * .5 + .5) * Math.pow(m, 3);
          col = mix(col, MINT, pocket * .55);
          ctx.fillStyle = 'rgba(' + (col[0] | 0) + ',' + (col[1] | 0) + ',' + (col[2] | 0) + ',' + ((layer ? .7 : .95) * (.3 + .7 * m) * f).toFixed(3) + ')';
          var r = layer ? 1.05 : 1.35;
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
        }
      }
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  var t0 = performance.now();
  function frame(now) { if (st.vis && !document.hidden) { st.sx += ((st.mx < 0 ? st.sx : st.mx) - st.sx) * .06; draw((now - t0) / 1000); } if (!reduce) requestAnimationFrame(frame); }
  new IntersectionObserver(function (es) { st.vis = es[0].isIntersecting; if (reduce && st.vis) draw(4); }, { rootMargin: '120px' }).observe(cv);
  if (!phone) {
    var sec2 = document.getElementById('footer');
    sec2.addEventListener('pointermove', function (e) { var r = sec2.getBoundingClientRect(); st.mx = (e.clientX - r.left) / r.width; });
    sec2.addEventListener('pointerleave', function () { st.mx = -1; });
  }
  if (!reduce) requestAnimationFrame(frame); else draw(4);
})();
