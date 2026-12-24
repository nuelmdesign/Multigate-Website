/* Network hero globe: the dot-matrix map is drawn live. On load the globe turns from the Americas across the Atlantic
   until Africa faces the viewer; it then sways gently and follows the pointer while it hovers over the globe.
   Needs landmask.js (land) and geo.js (live corridors). Without them, or with reduced motion, a still frame is drawn. */
(function () {
  'use strict';
  var host = document.getElementById('nwh-g'), L = window.MG_LAND, G = window.MG_GEO;
  if (!host || !L || !G) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var D2 = Math.PI / 180, CX = 480, CY = 440, R = 470, PITCH = 13, SQ = 8;
  var SETTLE_L = 12, SETTLE_A = 10 * D2, START_L = -86, INTRO = 3400;

  var bytes = (function (s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; })(L.d);
  /* live corridors rasterised once onto the same lon/lat grid as the land mask */
  var live = (function () {
    var c = document.createElement('canvas'); c.width = L.w; c.height = L.h; var x = c.getContext('2d');
    x.fillStyle = '#fff';
    G.live.forEach(function (r) {
      x.beginPath();
      for (var i = 0; i < r.length; i += 2) { var px = (r[i] - L.lon0) / L.step, py = (L.lat0 - r[i + 1]) / L.step; i ? x.lineTo(px, py) : x.moveTo(px, py); }
      x.closePath(); x.fill();
    });
    var d = x.getImageData(0, 0, L.w, L.h).data, o = new Uint8Array(L.w * L.h);
    for (var k = 0; k < o.length; k++) o[k] = d[k * 4 + 3] > 90 ? 1 : 0;
    return o;
  })();
  function cell(lat, lon) {
    var r = Math.round((L.lat0 - lat) / L.step), c = Math.round((lon - L.lon0) / L.step);
    if (r < 0 || r >= L.h) return 0;
    c = ((c % L.w) + L.w) % L.w;
    var k = r * L.w + c;
    if (live[k]) return 2;
    return (bytes[k >> 2] >> ((k & 3) * 2)) & 3 ? 1 : 0;
  }

  /* arcs and nodes from the design; their ends are pinned to places on the map so they travel with it */
  var pin = [{ lon: -4, lat: 40 }, { lon: 37, lat: -1 }, { lon: 24, lat: -11 }];  // Iberia, East Africa, Zambia

  function init() {
    var nwg = host.querySelector('.nwg'), svg = nwg && nwg.querySelector('.nwg-svg');
    if (!svg || nwg.getAttribute('data-live')) return; nwg.setAttribute('data-live', '1');
    var cv = document.createElement('canvas'); cv.className = 'nwg-cv';
    var px = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(1056 * px); cv.height = Math.round(886 * px);
    cv.style.cssText = 'position:absolute;left:0;top:0;width:1056px;height:886px';
    nwg.insertBefore(cv, svg);
    var ctx = cv.getContext('2d');
    svg.innerHTML =
      '<g fill="none" stroke="#041431" stroke-width="1.5" class="nwg-arcs"><path id="nwa1"/><path id="nwa2"/><path id="nwa3" stroke-dasharray="6 5"/></g>' +
      '<g fill="#041431" class="nwg-nodes"><rect width="16" height="16"/><rect width="16" height="16"/><rect width="16" height="16"/></g>';
    var arcs = [svg.querySelector('#nwa1'), svg.querySelector('#nwa2'), svg.querySelector('#nwa3')];
    var nodes = svg.querySelectorAll('.nwg-nodes rect'), ag = svg.querySelector('.nwg-arcs'), ng = svg.querySelector('.nwg-nodes');

    var cur = 0, target = 0, tilt = 0, tiltT = 0, vel = 0, drag = false, lastX = 0, base = SETTLE_L, over = false, vis = true;
    var t0 = performance.now(), ease = function (t) { return 1 - Math.pow(1 - t, 4); };

    function render(l0v, a0v, prog) {
      var l0 = l0v * D2, sa = Math.sin(a0v), ca = Math.cos(a0v), i, j;
      ctx.setTransform(px, 0, 0, px, 0, 0); ctx.clearRect(0, 0, 1056, 886);
      function P(lon, lat) {
        var dl = lon * D2 - l0, cl = Math.cos(lat * D2), sl = Math.sin(lat * D2), cd = Math.cos(dl);
        return [CX + cl * Math.sin(dl) * R, CY - (ca * sl - sa * cl * cd) * R, sa * sl + ca * cl * cd];
      }
      /* graticule */
      ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineJoin = 'round';
      function line(pts) {
        ctx.beginPath(); var pen = false;
        for (var q = 0; q < pts.length; q += 2) { var p = P(pts[q], pts[q + 1]); if (p[2] < .005) { pen = false; continue; } pen ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); pen = true; }
        ctx.stroke();
      }
      var pts;
      for (var lat = -75; lat <= 75; lat += 15) { pts = []; for (j = -180; j <= 180; j += 4) pts.push(j, lat); line(pts); }
      for (var lon = -180; lon < 180; lon += 15) { pts = []; for (j = -90; j <= 90; j += 4) pts.push(lon, j); line(pts); }
      ctx.beginPath(); ctx.arc(CX, CY, R, 0, 6.2832); ctx.stroke();
      /* dot matrix: each screen cell asks the land mask what lies under it */
      var white = new Path2D(), blue = new Path2D(), n = Math.floor(R / PITCH);
      for (i = -n; i <= n; i++) for (j = -n; j <= n; j++) {
        var x = i * PITCH, y = j * PITCH, X = x / R, Y = -y / R, rr = X * X + Y * Y;
        if (rr > .985) continue;
        var Z = Math.sqrt(1 - rr), cd = ca * Z - sa * Y, sl = ca * Y + sa * Z;
        var v = cell(Math.asin(sl) / D2, Math.atan2(X, cd) / D2 + l0v);
        if (!v) continue;
        (v === 2 ? blue : white).rect(CX + x - SQ / 2, CY + y - SQ / 2, SQ, SQ);
      }
      ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(white);
      ctx.fillStyle = '#1362f5'; ctx.fill(blue);
      /* arcs + nodes pinned to the map */
      var q = pin.map(function (p) { return P(p.lon, p.lat); });
      var fade = Math.max(0, Math.min(1, (prog - .55) / .45));
      var vis3 = q.map(function (p) { return Math.max(0, Math.min(1, (p[2] - .08) / .3)); });
      var A = q[0], B = q[1], C = q[2];
      arcs[0].setAttribute('d', 'M' + A[0] + ' ' + A[1] + 'C' + (A[0] + 185) + ' ' + (A[1] - 17) + ' ' + (B[0] - 23) + ' ' + (B[1] - 307) + ' ' + B[0] + ' ' + B[1]);
      arcs[1].setAttribute('d', 'M330 287C350 420 ' + (C[0] - 6) + ' ' + (C[1] - 118) + ' ' + C[0] + ' ' + C[1]);
      arcs[2].setAttribute('d', 'M' + C[0] + ' ' + C[1] + 'C' + (C[0] + 39) + ' ' + (C[1] - 118) + ' ' + (B[0] - 113) + ' ' + (B[1] - 17) + ' ' + B[0] + ' ' + B[1]);
      arcs[0].style.opacity = Math.min(vis3[0], vis3[1]); arcs[1].style.opacity = vis3[2]; arcs[2].style.opacity = Math.min(vis3[1], vis3[2]);
      ag.style.opacity = fade;
      for (i = 0; i < 3; i++) { nodes[i].setAttribute('x', q[i][0] - 8); nodes[i].setAttribute('y', q[i][1] - 8); nodes[i].style.opacity = vis3[i]; }
      ng.style.opacity = fade;
    }

    if (reduce) { render(SETTLE_L, SETTLE_A, 1); return; }

    host.addEventListener('pointerenter', function () { over = true; });
    host.addEventListener('pointerleave', function () { over = false; target = 0; tiltT = 0; });
    host.addEventListener('pointermove', function (e) {
      var r = host.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5;
      if (drag) { var dx = e.clientX - lastX; lastX = e.clientX; base -= dx * .16; vel = -dx * .16; }
      else target = -nx * 70;
      tiltT = ny * -14;
    });
    host.addEventListener('pointerdown', function (e) { drag = true; lastX = e.clientX; host.style.cursor = 'grabbing'; });
    addEventListener('pointerup', function () { drag = false; host.style.cursor = ''; });
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(host);

    function tick(now) {
      requestAnimationFrame(tick); if (!vis) return;
      var t = (now - t0) / 1000, prog = Math.min(1, (now - t0) / INTRO), e = ease(prog);
      if (!drag) { base += vel; vel *= .94; }
      cur += (target - cur) * .06; tilt += (tiltT - tilt) * .06;
      var sway = prog >= 1 ? Math.sin(t * .5) * 4 : 0;
      var l0 = START_L + (SETTLE_L - START_L) * e + (base - SETTLE_L) + cur + sway;
      var a0 = SETTLE_A + (tilt + (prog >= 1 ? Math.sin(t * .3) * 1 : 0)) * D2 - (1 - e) * 0.18;
      render(l0, a0, prog);
    }
    requestAnimationFrame(tick);
  }

  new MutationObserver(init).observe(host, { childList: true });
  init();
})();
