/* Multigate News and Insights page: phone layout (under 768px). Nav sheet and footer are shared with the landing page.
   On wider screens this script does nothing. Crossing the breakpoint reloads the page. */
(function () {
  'use strict';
  var mq = matchMedia('(max-width: 767px)'), was = mq.matches;
  if (mq.addEventListener) mq.addEventListener('change', function () { if (mq.matches !== was) location.reload(); });
  if (!was) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var LOGO = 'assets/pf/header-77157.svg', GLOBE = 'assets/pf/header-ac54a.svg', CURVE = 'assets/pf/header-5d2ec.svg';
  var CHEV = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8l5 5 5-5"/></svg>';
  var PLUS = '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M10 4v12M4 10h12"/></svg>';
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var book = function () { if (window.__pfBook) window.__pfBook(); };
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  /* ---------- nav + menu sheet ---------- */
  var nav = el('header', 'pm', '<a class="pm-logo" href="#"><img class="pm-wm" src="assets/pf/logo-navy.png" alt="Multigate"></a><div class="pm-right"><button class="pm-bookbtn" type="button">Book a Review</button><button class="pm-burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="pm-sheet"><i></i><i></i></button></div>');
  nav.id = 'pm-nav';
  var sheet = el('div', 'pm'); sheet.id = 'pm-sheet';
  var menus = window.PF_MENUS || [];
  sheet.innerHTML = menus.map(function (m) {
    if (m.link) return '<div class="pm-acc"><a class="pm-lone" href="' + m.link + '">' + m.name + '</a></div>';
    return '<div class="pm-acc"><button type="button" aria-expanded="false"><span>' + m.name + '</span>' + CHEV + '</button><div class="pm-pan"><div><div class="pm-pan-in">' +
      m.secs.map(function (s) { return '<div class="pm-sl">' + s.l + '</div>' + s.i.map(function (it) { return '<a class="pm-link" href="' + (it[3] || '#') + '"><b>' + it[0] + '</b><i>' + it[1] + '</i></a>'; }).join(''); }).join('') + '</div></div></div></div>';
  }).join('') + '<div class="pm-cta"><button class="a" type="button">Sign In</button><button class="b pm-bookbtn2" type="button">Book a Review</button></div>';
  document.body.appendChild(nav); document.body.appendChild(sheet);
  var burger = nav.querySelector('.pm-burger');
  function setSheet(open) {
    burger.setAttribute('aria-expanded', String(open)); sheet.classList.toggle('open', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) nav.classList.remove('hide');
  }
  burger.addEventListener('click', function () { setSheet(!sheet.classList.contains('open')); });
  $$('.pm-acc > button', sheet).forEach(function (b) {
    b.addEventListener('click', function () {
      var acc = b.parentNode, willOpen = !acc.classList.contains('open');
      $$('.pm-acc', sheet).forEach(function (a) { a.classList.remove('open'); a.firstChild.setAttribute('aria-expanded', 'false'); });
      if (willOpen) { acc.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });
  $$('.pm-link', sheet).forEach(function (a) { a.addEventListener('click', function (e) { if (a.getAttribute('href') === '#') e.preventDefault(); setSheet(false); }); });
  nav.querySelector('.pm-bookbtn').addEventListener('click', book);
  sheet.querySelector('.pm-bookbtn2').addEventListener('click', function () { setSheet(false); book(); });
  var lastY = 0;
  addEventListener('scroll', function () {
    var y = scrollY, d = y - lastY; lastY = y;
    if (sheet.classList.contains('open')) return;
    if (y > 120 && d > 6) nav.classList.add('hide'); else if (d < -6 || y <= 120) nav.classList.remove('hide');
  }, { passive: true });


  var arrow = '<span class="pm-dot"></span>';
  var txt = function (n) { return n ? n.textContent.replace(/\s+/g, ' ').trim() : ''; };
  var posts = $$('.bl-card').map(function (c) { return { h: c.getAttribute('href'), c: c.getAttribute('data-c'), img: c.querySelector('img').getAttribute('src'), t: txt(c.querySelector('h3')), d: c.getAttribute('data-d') }; });
  var tabsD = $$('.bl-tab').map(function (t) { return { f: t.getAttribute('data-f'), n: txt(t.querySelector('span')), k: txt(t.querySelector('sup')) }; });
  var fe = document.querySelector('.bl-feat');
  var FT = { l: txt(fe.querySelector('.bl-fl')), t: txt(fe.querySelector('h2')), n: txt(fe.querySelector('.n')), r: txt(fe.querySelector('.r')), z: fe.querySelector('.bl-fz').getAttribute('src'), a: fe.querySelector('.bl-au img').getAttribute('src') };
  var eb = function (t, d) { return '<span class="bm-eb"><i></i>' + t + (d ? '<time>' + d + '</time>' : '') + '</span>'; };
  var top = el('div', 'pm');
  top.innerHTML =
    '<section id="bm-feat"><a class="bm-fa pm-rv" href="' + fe.getAttribute('href') + '"><div class="bm-fz"><img src="' + FT.z + '" alt=""></div>' +
    '<div class="bm-ft"><h2>' + FT.t + '</h2><div class="bm-au"><img src="' + FT.a + '" alt=""><div><p class="n">' + FT.n + '</p><p class="r">' + FT.r + '</p></div></div></div></a></section>' +
    '<section id="bm-list"><div class="bm-tabs pm-rv" id="bm-tabs">' + tabsD.map(function (t, i) { return '<button type="button" data-f="' + t.f + '" class="' + (i ? '' : 'on') + '"><span>' + t.n + '</span></button>'; }).join('') + '</div>' +
    '<div class="bm-cards" id="bm-cards">' + posts.map(function (p) { return '<a class="bm-card pm-rv" href="' + p.h + '" data-c="' + p.c + '"><div class="bm-img"><img src="' + p.img + '" alt=""></div>' + eb(p.c, p.d) + '<h3>' + p.t + '</h3></a>'; }).join('') + '</div>' +
    '<p class="bm-empty" id="bm-empty" hidden>Nothing in this category yet.</p>' +
    '<button type="button" class="pm-pill bm-more pm-rv" id="bm-more">Load More<span class="pm-dot"></span></button></section>';
  var hdr = document.getElementById('header'); hdr.parentNode.insertBefore(top, hdr);
  $$('a[href="#"]', top).forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); }); });
  var bt = $$('#bm-tabs button'), bc = $$('.bm-card', top), be = document.getElementById('bm-empty'), bmore = document.getElementById('bm-more');
  bt.forEach(function (t) {
    t.addEventListener('click', function () {
      var f = t.getAttribute('data-f'), n = 0;
      bt.forEach(function (x) { x.classList.toggle('on', x === t); });
      bc.forEach(function (c) { var ok = f === 'all' || c.getAttribute('data-c') === f; c.hidden = !ok; if (ok) { n++; c.classList.add('in'); } });
      be.hidden = n !== 0; bmore.style.display = n ? '' : 'none';
    });
  });
  (function () { var h = (location.hash || '').slice(1).toLowerCase(); bt.forEach(function (t) { if (h && t.getAttribute('data-f').toLowerCase() === h) t.click(); }); })();
  bmore.addEventListener('click', function () { bmore.disabled = true; bmore.firstChild.textContent = 'You are up to date'; bmore.classList.add('done'); });

  /* ---------- footer: closing call to action, collapsible link groups, socials, legal ---------- */
  var GROUPS = [['Platform', ['Multigate system', 'Payables Financing', 'For banks']], ['Network', ['Coverage', 'Financiers', 'For payment companies and platforms', 'Developers']], ['Trust', ['Licences', 'Certifications', 'Swift']], ['Company', ['About', 'Leadership', 'Insights', 'Careers']]];
  var li = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>';
  var xi = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.49l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z"/></svg>';
  var foot = el('footer', 'pm'); foot.id = 'pm-footer';
  foot.innerHTML =
    '<div class="pm-fcta"><h2 class="pm-rv">Start by seeing your money.</h2><p class="pm-rv" style="--d:80ms">Learn how Multigate can help your company see its cash clearly and get suppliers paid early.</p><button class="pm-pill pm-rv" style="--d:160ms" type="button">Book a Review' + arrow + '</button></div>' +
    '<div class="pm-flogo"><img class="pm-wm" src="assets/pf/logo-white.png" alt="Multigate"></div><p class="pm-ftag">The trusted network powering African treasury and trade.</p>' +
    GROUPS.map(function (g) { return '<div class="pm-fa"><button type="button" aria-expanded="false"><span>' + g[0] + '</span>' + PLUS + '</button><div class="pm-pan"><div><div class="pm-pan-in">' + g[1].map(function (l) { return '<a href="' + (l === 'About' ? 'about.html' : l === 'Licences' ? 'licences.html' : l === 'Careers' ? 'careers.html' : l === 'Coverage' ? 'network.html' : '#') + '">' + l + '</a>'; }).join('') + '</div></div></div></div>'; }).join('') +
    '<div class="pm-fbot"><span>© 2026 Multigate Holdings Ltd</span><div class="pm-fsoc"><a href="#" aria-label="LinkedIn">' + li + '</a></div></div>' +
    '<p class="pm-flegal">Multigate is the trading name of the group headed by Multigate Holdings Ltd (Abu Dhabi Global Market). Regulated group companies: Multigate Network Pay Inc — licensed by the Central Bank of Nigeria as an International Money Transfer Operator, and registered with FINTRAC as a Money Services Business and with the Bank of Canada as a payment service provider; Multigate Network (MU) Ltd — licensed by the Financial Services Commission, Mauritius, for payment intermediary services. Financing is provided by participating Financiers; Multigate does not lend.</p>';
  var ftr = document.getElementById('footer'); ftr.parentNode.insertBefore(foot, ftr.nextSibling);
  foot.querySelector('.pm-fcta .pm-pill').addEventListener('click', book);
  $$('.pm-fa > button', foot).forEach(function (b) { b.addEventListener('click', function () { var o = b.parentNode.classList.toggle('open'); b.setAttribute('aria-expanded', String(o)); }); });
  $$('a', foot).forEach(function (a) { a.addEventListener('click', function (e) { if (a.getAttribute('href') === '#') e.preventDefault(); }); });

  /* ---------- reveal on scroll ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.pm-rv').forEach(function (n) { io.observe(n); });
  } else $$('.pm-rv').forEach(function (n) { n.classList.add('in'); });
})();
