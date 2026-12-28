/* Multigate Treasury and Trade OS page (Figma 205:17871).
   Header (in the page) → Capabilities (four alternating rows) → quote band → "How a flow moves" cards → footer (in the page).
   Shared by the desktop (network.js) and phone (network-mobile.js) builds. */
(function () {
  'use strict';
  var eb = function (t) { return '<div class="nw-eb">' + t + '</div>'; };
  var btn = function (t) { return '<a href="#" class="tr-btn tr-bk"><p>' + t + '</p><i></i></a>'; };
  var lab = function (t) { return '<div class="tr-lab"><i></i>' + t + '</div>'; };
  var S = [];

  /* 1 hero (phone only; desktop uses the header section in the page) */
  S.push({ bg: '#fff', html:
    '<div class="nw-b nw-hero tr-mh"><div class="nw-in">' + eb('Treasury and Trade OS') + '<h1>See all your cash.<br>Move it with control.</h1>' +
    '<p>Multigate gives you a real-time view of cash across banks, entities and currencies. Pay, collect and convert in one place, with your own approval rules.</p>' + btn('Book a Treasury Review') +
    '<div class="tr-mv"><img src="assets/pf/tr/d-hero.png" alt=""></div></div></div>' });

  /* Connect visual: Multigate at the centre, banks, ERPs and SWIFT around it (coordinates from the design, panel 600x550) */
  var chk = '<svg width="30" height="30" viewBox="0 0 30 30" fill="none"><circle cx="15" cy="15" r="15" fill="#e6ecf4"/><path d="m9.5 15.4 3.7 3.7 7.3-7.6" stroke="#232426" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CNX = 'CNX';
  /* x, y = tile top-left; logo box w x h and offset inside the 87px tile */
  var tiles = [
    ['assets/pf/tr/cx-sap.png', 'SAP', 256, 73, 54, 27], ['assets/pf/tr/cx-access.png', 'Access Bank', 383, 119, 52, 52], ['assets/pf/tr/cx-dynamics.png', 'Microsoft Dynamics', 435, 232, 34, 45], ['assets/pf/tr/cx-optimus.png', 'Optimus Bank', 383, 344, 52, 28],
    ['assets/pf/tr/cx-oracle.png', 'Oracle', 256, 391, 54, 9], ['assets/pf/tr/cx-uba.png', 'UBA', 129, 344, 47, 47], ['assets/pf/tr/cx-swift.png', 'SWIFT', 77, 232, 49, 48], ['assets/pf/tr/cx-stanchart.png', 'Standard Chartered', 129, 119, 31, 49]
  ];
  var cnxHtml = (function () {
    var hx = 300, hy = 275, ln = '', tl = '';
    tiles.forEach(function (t, k) {
      var cx = t[2] + 43.5, cy = t[3] + 43.5, len = Math.sqrt((cx - hx) * (cx - hx) + (cy - hy) * (cy - hy)), d = 'M' + cx + ' ' + cy + 'L' + hx + ' ' + hy;
      ln += '<path d="' + d + '" stroke="#e0e3e8" stroke-width="1.26" stroke-dasharray="2.5 2.5"/>';
      ln += '<circle r="3" fill="#1362f5" class="cx-dot"><animateMotion dur="' + (len / 49.7).toFixed(2) + 's" begin="' + (k * 0.4).toFixed(1) + 's" repeatCount="indefinite" path="' + d + '"/></circle>';
      tl += '<div class="cx-t" style="left:' + t[2] + 'px;top:' + t[3] + 'px" title="' + t[1] + '"><img src="' + t[0] + '" alt="' + t[1] + '" style="width:' + t[4] + 'px;height:' + t[5] + 'px"></div>';
    });
    return '<div class="cx"><svg class="cx-ln" viewBox="0 0 600 550" fill="none" aria-hidden="true">' + ln + '</svg>' + tl +
      '<div class="cx-halo"></div><div class="cx-hub"><img src="assets/pf/tr/mark-w.png" alt="Multigate"></div></div>';
  })();

  /* A capability row: eyebrow, serif title, one line, three checks, and the panel with the visual */
  var row = function (flip, eyebrow, ttl, intro, pts, vis) {
    return '<div class="tr-row' + (flip ? ' tr-flip' : '') + '"><div class="tr-ct">' +
      '<div class="tr-ctt">' + lab(eyebrow) + '<h3>' + ttl + '</h3><p class="tr-in">' + intro + '</p></div>' +
      '<ul>' + pts.map(function (t) { return '<li>' + chk + '<span>' + t + '</span></li>'; }).join('') + '</ul></div>' +
      '<div class="tr-cv' + (vis === CNX ? ' tr-cnx' : '') + '">' + (vis === CNX ? cnxHtml : '<img src="' + vis + '" alt="">') + '</div></div>';
  };
  var hr = '<hr class="tr-hr2">';

  S.push({ bg: '#fff', html:
    '<div class="nw-b"><div class="nw-in tr-s tr-cap"><div class="tr-hd">' + lab('Capabilities') + '<h2>Everything your treasury team needs, connected and working in one place.</h2><p>From the first bank connection to the last reconciled payment, every account, entity and currency runs through one connected workflow.</p></div>' +
    '<div class="tr-capw">' +
    row(0, 'Connect', 'Connect everything.', 'Link your banks, ERPs and payment channels so treasury data flows without manual re-entry.', ['Connect to your banks through SWIFT messaging and direct channels.', 'Streamline the payment journey for any ERP, globally.', 'Bring statements and balances in automatically.'], CNX) + hr +
    row(1, 'Visibility', 'See every balance, live.', 'Bring every bank, entity and currency into one live view of your cash.', ['Watch balances and transactions update as they happen.', 'Slice cash positions by bank, entity and currency.', 'Plan liquidity with what is true now, not last month.'], 'assets/pf/tr/d-vis.png') + hr +
    row(0, 'Movement', 'Collect, convert and pay.', 'Collect from customers, convert currencies and pay out from one workflow, under your own approvals.', ['Collect payments into your accounts and see them as they land.', 'Convert currencies at competitive rates when you need to.', 'Send payments and track every status to settlement.'], 'assets/pf/tr/d-mov.png') + hr +
    row(1, 'Control', 'Stay in control.', 'Let matching run on its own and keep record of every action.', ['Reconcile bank transactions to your records automatically.', 'Set approvals, limits and permissions once.', 'Keep a complete audit trail from request to settlement.'], 'assets/pf/tr/d-ctl.png') +
    '</div></div></div>' });

  /* Quote band */
  S.push({ bg: '#e8f0ff', html:
    '<div class="nw-b"><div class="nw-in tr-s tr-qt"><blockquote>&quot;We have control and decision-making duties, as opposed to transactional tasks. We understand the financial health of our business, loan maturities, day to day operations, without reprocessing. The information is available and quickly accessible.&quot;</blockquote><p class="tr-qa">&mdash; John Slavador, Treasurer, NNPC</p></div></div>' });

  /* How a flow moves: cards that scroll sideways */
  var ps = function (ini, col, n, sub, amt, cur, early) { return '<div class="ps-r"><span class="ps-av" style="background:' + col + '">' + ini + '</span><span class="ps-x"><b>' + n + '</b><i>' + sub + '</i></span>' + (early ? '<span class="ps-ea">Paid early</span>' : '') + '<span class="ps-m">' + amt + '<i>' + cur + '</i></span></div>'; };
  var psw = '<div class="ps"><div class="ps-card"><div class="ps-top"><div class="ps-t">Pay suppliers</div><div class="ps-bar"><div class="ps-st"><span class="ps-av" style="background:#f9c9ad">LF</span><span class="ps-av" style="background:#bfe5b1">NP</span><span class="ps-av" style="background:#c9d4f5">AL</span><span class="ps-av more">+2</span></div><div class="ps-add">Add supplier<i>+</i></div></div></div><div class="ps-sec"><b>Suppliers</b><span>Paid in their currency</span></div>' +
    ps('LF', '#f9c9ad', 'Lagos Foods Ltd', 'Lagos, Nigeria', '4,250,000', 'NGN') + ps('NP', '#bfe5b1', 'Nairobi Packaging', 'Nairobi, Kenya', '312,500', 'KES') + ps('AL', '#c9d4f5', 'Accra Logistics', 'Accra, Ghana', '86,400', 'GHS', 1) + ps('DT', '#f3d9a4', 'Dakar Textiles', 'Dakar, Senegal', '2,950,000', 'XOF') +
    '<div class="ps-go">Send payments<span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div></div></div>';
  var fc = function (n, ttl, body, vis, lh) { return '<div class="tr-fc"><div class="tr-fh"><span class="tr-fn"><i></i>' + n + '</span><h3>' + ttl + '</h3><p style="line-height:' + lh + 'px">' + body + '</p></div><div class="tr-fv">' + vis + '</div></div>'; };
  S.push({ bg: '#fff', html:
    '<div class="nw-b"><div class="nw-in tr-s tr-flow"><div class="tr-hd">' + lab('How a flow moves') + '<h2>Built for every treasury team, from one entity to many.</h2><p>Whether you run cash for one entity or a whole group, Multigate fits how your team works, from daily visibility to supplier payments.</p></div>' +
    '<div class="tr-fw"><div class="tr-fs" tabindex="0" aria-label="How a flow moves">' +
    fc('01', 'Multi-entity cash visibility', 'See cash across subsidiaries, banks and currencies in one view, without waiting on month-end reports.', '<img src="assets/pf/tr/d-c1.png" alt="">', 22) +
    fc('02', 'Payments with fewer touches', 'Send payments through one approved workflow, follow their status end to end, and reconcile automatically.', '<img src="assets/pf/tr/d-c2.png" alt="">', 22) +
    fc('03', 'Convert on your terms', 'Manage currency risk with competitive rates and instant conversions, and keep clear sight of what each transfer costs.', '<img src="assets/pf/tr/d-c3.png" alt="">', 24) +
    fc('04', 'Pay suppliers in their currency', 'Send payments to suppliers across markets, and connect to Payables Financing when they want to be paid early.', psw, 24) +
    '</div></div></div></div>' });

  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.tr-bk'); if (!b) return; e.preventDefault(); if (window.__pfBook) window.__pfBook(); });
  window.PF_NETWORK = { sections: S };
  window.PF_ARTICLE = {
    current: function () { return {}; },
    titleFor: function () { document.title = 'Treasury and Trade OS | Multigate'; },
    html: function () { return S.map(function (s) { return '<section class="nw-s" style="background:' + s.bg + '"' + (s.id ? ' id="' + s.id + '"' : '') + '>' + s.html + '</section>'; }).join(''); }
  };
})();
