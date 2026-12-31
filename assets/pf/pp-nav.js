/* Shared navigation for the Pay-ins and Payouts page: the same fixed bar, mega menu and hide-on-scroll as the other pages. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var cells = [], W = 1440, S = 1, sy = 0, vh = innerHeight, tick = function () {};
  var navEl = document.getElementById('ab-nav'); if (!navEl) return;
  var fit = function () { S = Math.min(1, document.documentElement.clientWidth / W); };
  fit();
  var nav = document.createElement('div'); nav.id = 'pf-nav';
  var navIn = document.createElement('div'); navIn.className = 'pf-navin';
  nav.appendChild(navIn); document.body.appendChild(nav); navIn.appendChild(navEl);
  Object.assign(navEl.style, { paddingLeft: '80px', paddingRight: '80px', position: 'relative', left: '0', top: '0', transform: 'none', background: 'transparent', borderBottom: '0', transformOrigin: '0 0' });
  function layoutNav() { navIn.style.height = 80 * S + 'px'; navEl.style.transform = S < 1 ? 'scale(' + S + ')' : 'none'; navEl.style.margin = S < 1 ? '0' : '0 auto'; }
  $$('[class*="rounded-[200px]"]', nav).forEach(function (b) { b.style.overflow = 'hidden'; });
  $$('[class*="rounded-[8px]"]', nav).forEach(function (m) { m.classList.add('pf-mi'); m.parentNode.classList.add('pf-menu'); });
  var bar = document.createElement('div'); bar.id = 'pf-bar'; document.body.appendChild(bar);
  /* ---------- mega menu: Product, Solutions, Who we serve, Company open a full-width panel ---------- */
  var menuOpen = false, menuY = 0, menuIdx = -1;
  var IC = {
    acct: '<rect x="3" y="5" width="14" height="10" rx="2"/><path d="M3 9h14"/>',
    eye: '<path d="M1.5 10S5 4 10 4s8.5 6 8.5 6-3.5 6-8.5 6-8.5-6-8.5-6z"/><circle cx="10" cy="10" r="2.5"/>',
    swap: '<path d="M4 7h11l-3-3M16 13H5l3 3"/>',
    coin: '<circle cx="10" cy="10" r="7"/><path d="M7.5 10h5M10 7.5v5"/>',
    chart: '<path d="M3 16V4M3 16h14M6.5 12l3-3 2.5 2 4-5"/>',
    bank: '<path d="M2.5 8 10 3.5 17.5 8M4.5 8v7M8 8v7M12 8v7M15.5 8v7M2.5 16.5h15"/>',
    users: '<circle cx="7.5" cy="7" r="2.8"/><path d="M2.5 16c0-3 2.2-5 5-5s5 2 5 5M13 4.5a2.6 2.6 0 0 1 0 5M14.5 11c2 .5 3 2.3 3 5"/>',
    doc: '<path d="M5 2.5h7l3.5 3.5v11.5H5z"/><path d="M12 2.5V6h3.5M7.5 10h5M7.5 13h5"/>',
    shield: '<path d="M10 2.5 16 5v5c0 3.6-2.5 6-6 7.5C6.5 16 4 13.6 4 10V5z"/>',
    brief: '<rect x="3" y="6" width="14" height="10" rx="1.5"/><path d="M7.5 6V4.5h5V6M3 10.5h14"/>'
  };
  var MENUS = [
    { name: 'Solutions', secs: [
      { l: 'Solutions', i: [['Treasury and Trade OS', 'See, collect, convert and pay from one place', 'chart', 'treasury.html'], ['Vendor financing', 'Get vendors paid early', 'coin', 'vendorfinancing.html'], ['Pay in and payouts', 'Collect and pay out locally through one API', 'acct', 'paymentsandpayouts.html']] }] },
    { name: 'Use cases', secs: [
      { l: 'Use cases', i: [['Corporates', '', 'brief', 'corporates.html'], ['Financiers', '', 'coin', 'financiers.html'], ['Banks', '', 'bank', 'banks.html'], ['Fintechs', '', 'users', 'fintechs.html']] }] },
    { name: 'Network', link: 'network.html', secs: [] },
    { name: 'Company', secs: [
      { l: 'Company', i: [['About us', 'Who we are and why we exist', 'users', 'about.html'], ['Careers', 'Join the team', 'brief', 'careers.html'], ['Leadership', 'The people building the network', 'users', 'about.html#crew'], ['Licences and Regulations', 'Licences, certifications, security', 'shield', 'licences.html']] }] },
    { name: 'Resources', secs: [
      { l: 'Resources', i: [['News and Insights', 'News, analysis and expert views', 'doc', 'blog.html'], ['API', 'Build on Multigate', 'swap']] }] }
  ];
  window.PF_MENUS = MENUS;
  function megaMenu() {
    var items = $$('[class*="rounded-[8px]"]', nav);
    if (items.length < 5) return;
    var chev = items[0].querySelector('[class*="w-[10px]"]');
    [2, 3, 4].forEach(function (k) { var it = items[k]; it.style.display = 'flex'; it.style.alignItems = 'center'; it.style.gap = '4px'; if (chev) it.appendChild(chev.cloneNode(true)); });
    items.slice(0, 5).forEach(function (it, k) { var p = it.querySelector('p'); if (p) p.textContent = MENUS[k].name; if (MENUS[k].link) [].slice.call(it.querySelectorAll('[class*="w-[10px]"]')).forEach(function (x) { x.remove(); }); });
    var ind = document.createElement('div'); ind.id = 'pf-ind'; document.body.appendChild(ind);
    var bd = document.createElement('div'); bd.id = 'pf-mbd'; document.body.appendChild(bd);
    var panel = document.createElement('div'); panel.id = 'pf-mega'; panel.setAttribute('role', 'region'); document.body.appendChild(panel);
    var inner = document.createElement('div'); inner.className = 'pfm-in'; panel.appendChild(inner);
    var arrow = '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h12M11 5l5 5-5 5"/></svg>';
    function html(m) {
      var secs = m.secs;
      if (m.name === 'Product') secs = [{ l: 'Platform', i: [].concat.apply([], m.secs.map(function (s) { return s.i; })) }];
      var cols = secs.map(function (sec) {
        return '<div class="pfm-sec' + (sec.i.length > 5 ? ' two' : '') + '"><div class="pfm-l">' + sec.l + '</div><div class="pfm-items">' + sec.i.map(function (it) {
          return '<a href="' + (it[3] || '#') + '" class="pfm-it"><span class="pfm-ico"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + (IC[it[2]] || IC.doc) + '</svg></span><span class="pfm-tx"><b>' + it[0] + '</b></span></a>';
        }).join('') + '</div></div>';
      }).join('');
      var f = m.feat;
      var feat = f ? '<a href="#" class="pfm-feat"><div class="pfm-fl">Featured</div><div class="pfm-card"><img src="' + f.img + '" alt=""></div><b>' + f.t + '</b><p>' + f.c + '</p></a>' : '';
      return '<div class="pfm-main">' + cols + '</div>' + feat;
    }
    /* the panel is a floating rounded card just under the navigation bar, lined up under the item that opened it */
    function place() {
      var r = navEl.getBoundingClientRect(), z = S < 1 ? S : 1;
      panel.style.zoom = z === 1 ? '' : z;
      panel.style.top = (r.bottom + 8) / z + 'px'; bd.style.top = r.bottom + 'px';
      var vw = document.documentElement.clientWidth / z; panel.style.maxWidth = (vw - 32) + 'px';
      var w = panel.offsetWidth;
      var it = items[menuIdx], ir = it ? it.getBoundingClientRect() : null;   /* sits directly under the item that opened it, kept inside the window */
      var cx = ir ? (ir.left + ir.width / 2) / z : vw / 2;
      panel.style.left = Math.max(16, Math.min(cx - w / 2, vw - w - 16)) + 'px';
    }
    function mark(i) {
      items.slice(0, 5).forEach(function (it, k) {
        if (MENUS[k].link) return;
        var on = k === i, ch = it.querySelector('[class*="w-[10px]"]');
        it.setAttribute('aria-expanded', String(on)); if (ch) { ch.style.transition = 'transform .35s cubic-bezier(.2,.7,.2,1)'; ch.style.transform = on ? 'rotate(180deg)' : ''; }
      });
    }
    function open(i) {
      var fresh = !menuOpen;
      if (menuIdx !== i) {
        inner.style.opacity = '0'; inner.style.transform = 'translateY(-6px)';
        setTimeout(function () {
          inner.innerHTML = html(MENUS[i]);
          $$('a', inner).forEach(function (a) { a.addEventListener('click', function (e) { if (a.getAttribute('href') === '#') e.preventDefault(); close(); }); });
          $$('.pfm-it', inner).forEach(function (a) { a.addEventListener('pointerenter', tick); });
          place();
          void inner.offsetWidth; inner.style.opacity = '1'; inner.style.transform = 'none';
          $$('.pfm-sec, .pfm-feat', inner).forEach(function (el, k) { el.style.animation = 'pfmin .5s cubic-bezier(.2,.7,.2,1) ' + (k * 40) + 'ms both'; });
        }, fresh ? 0 : 120);
      }
      menuIdx = i; menuOpen = true; menuY = scrollY;
      if (fresh) { inner.innerHTML = html(MENUS[i]); $$('a', inner).forEach(function (a) { a.addEventListener('click', function (e) { if (a.getAttribute('href') === '#') e.preventDefault(); close(); }); }); }
      place();
      panel.classList.add('open'); bd.classList.add('open'); nav.classList.remove('hide'); nav.classList.add('stuck', 'mopen'); mark(i);
    }
    function close() {
      if (!menuOpen) return;
      menuOpen = false; menuIdx = -1; panel.classList.remove('open'); bd.classList.remove('open'); nav.classList.remove('mopen'); mark(-1);
    }
    window.__pfCloseMenu = close;
    items.slice(0, 5).forEach(function (it, k) {
      if (MENUS[k].link) {
        it.setAttribute('role', 'link'); it.setAttribute('tabindex', '0'); it.style.cursor = 'pointer';
        var go = function () { location.href = MENUS[k].link; };
        it.addEventListener('click', go); it.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
        it.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse') return; close(); nav.classList.add('nethov'); });
        it.setAttribute('data-link', '1');
        return;
      }
      it.setAttribute('role', 'button'); it.setAttribute('tabindex', '0'); it.setAttribute('aria-expanded', 'false'); it.style.cursor = 'pointer';
      it.addEventListener('click', function (e) { e.preventDefault(); menuIdx === k && menuOpen ? close() : open(k); });
      it.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); menuIdx === k && menuOpen ? close() : open(k); } });
    });
    bd.addEventListener('click', close);
    addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.addEventListener('pointerdown', function (e) { if (menuOpen && !panel.contains(e.target) && !nav.contains(e.target)) close(); });
    addEventListener('resize', function () { if (menuOpen) { place(); mark(menuIdx); } });
  }

  var lastY = 0, raf = false;
  function update() {
    sy = scrollY; vh = innerHeight;
    bar.style.transform = 'scaleX(' + clamp(sy / Math.max(1, document.documentElement.scrollHeight - vh), 0, 1) + ')';
    var dy = sy - lastY; lastY = sy;
    nav.classList.toggle('stuck', sy > 24);
    if (menuOpen) { nav.classList.remove('hide'); if (Math.abs(sy - menuY) > 40 && window.__pfCloseMenu) window.__pfCloseMenu(); } else if (sy > 160 && dy > 4) nav.classList.add('hide'); else if (dy < -4 || sy <= 160) nav.classList.remove('hide');
  }
  function buttons() {
    var sel = '[class*="rounded-[200px]"],[class*="rounded-[206.701px]"],[class*="rounded-[160.167px]"],[class*="rounded-[179.667px]"],.pp-btn,.pp-ft .bk,.pp-fl .bt';
    $$(sel).forEach(function (b) {
      var lab = $$('p', b).filter(function (p) { return p.textContent.trim(); })[0] || $$('div', b).filter(function (d) { return !d.children.length && d.textContent.trim(); })[0] || $$('p,div', b).filter(function (d) { return d.children.length === 1 && d.firstElementChild.tagName === 'P' && d.textContent.trim(); })[0];
      if (!lab) { if (b.id === 'pf-prev' || b.id === 'pf-next') b.classList.add('pf-circ'); return; }
      var tn = lab.tagName === 'P' ? lab : lab.querySelector('p') || lab;
      var t = tn.textContent.trim();
      if (/^Book a/.test(t)) b.addEventListener('click', function () { (window.__pfBook && window.__pfBook()); });
      tn.innerHTML = '<span class="rl"><span class="rl-a">' + t + '</span><span class="rl-b" aria-hidden="true">' + t + '</span></span>';
      b.classList.add('pf-btn');
      var bg = getComputedStyle(b).backgroundColor;
      var blue = /18, 97, 242|19, 98, 245/.test(bg);
      b.style.setProperty('--hf', blue ? '#041431' : (/4, 20, 49/.test(bg) ? '#1262f3' : '#041431'));
      var enter = function (e) {
        var r = b.getBoundingClientRect(), k = S < 1 ? S : 1;
        b.style.setProperty('--x', (e.clientX - r.left) / k + 'px'); b.style.setProperty('--y', (e.clientY - r.top) / k + 'px');
        b.style.setProperty('--d', Math.hypot(r.width, r.height) / k * 2.3 + 'px'); b.classList.add('hov');
      };
      b.addEventListener('pointerenter', enter);
      b.addEventListener('pointerleave', function (e) {
        var r = b.getBoundingClientRect(), k = S < 1 ? S : 1;
        b.style.setProperty('--x', (e.clientX - r.left) / k + 'px'); b.style.setProperty('--y', (e.clientY - r.top) / k + 'px'); b.classList.remove('hov'); b.style.transform = '';
      });
      if (b.closest('#pf-nav') == null) b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .12) + 'px,' + ((e.clientY - r.top - r.height / 2) * .22) + 'px)';
      });
    });
    cells.forEach(function (c) { c.classList.add('pf-cell'); var lg = c.querySelector('[class*="opacity-55"]'); if (lg) lg.classList.add('pf-logo'); });
  }
  $$('a[class*="rounded-[200px]"]', nav).forEach(function (a) { if (!a.querySelector('p')) { var t = a.textContent.trim(); a.innerHTML = '<p style="margin:0;font:inherit;color:inherit;letter-spacing:inherit">' + t + '</p>'; } });
  buttons();
  megaMenu(); layoutNav(); update();
  addEventListener('scroll', function () { if (!raf) { raf = true; requestAnimationFrame(function () { raf = false; update(); }); } }, { passive: true });
  addEventListener('resize', function () { fit(); layoutNav(); });
})();
