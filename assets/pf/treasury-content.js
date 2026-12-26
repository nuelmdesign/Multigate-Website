/* Multigate Treasury Management System page. One structure shared by every solution page:
   hero, three pinned capabilities, benefit cards, step by step, use cases, closing band.
   Shared by the desktop (network.js) and phone (network-mobile.js) builds. */
(function () {
  'use strict';
  var eb = function (t) { return '<div class="nw-eb">' + t + '</div>'; };
  var btn = function (t) { return '<a href="#" class="tr-btn tr-bk"><p>' + t + '</p><i></i></a>'; };
  var lab = function (t) { return '<div class="tr-lab"><i></i>' + t + '</div>'; };
  var ic = function (p) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; };
  var S = [];
  /* 1 hero (phone only; desktop uses the header section in the page) */
  S.push({ bg: '#fff', html:
    '<div class="nw-b nw-hero tr-mh"><div class="nw-in">' + eb('Treasury Management System') + '<h1>See all your cash.<br>Move it with control.</h1>' +
    '<p>Modern businesses hold money across banks, entities and currencies. Multigate connects them all, shows your cash in real time, and lets you pay, collect and convert under your own approvals, so your capital keeps working wherever it is.</p>' + btn('Book a Treasury Review') +
    '<div class="tr-mv"><img src="assets/pf/tr/hero.png" alt=""></div></div></div>' });

  /* 2 capabilities: stacked rows. Pill tag, short headline, one line, three checks; tinted panel with the visual */
  var chk = '<svg width="30" height="30" viewBox="0 0 30 30" fill="none"><circle cx="15" cy="15" r="15" fill="#e6ecf4"/><path d="m9.5 15.4 3.7 3.7 7.3-7.6" stroke="#232426" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var cp = function (img, tag, ttl, intro, pts) { return '<div class="tr-cp"><div class="tr-ct"><span class="tr-tag">' + tag + '</span><h3>' + ttl + '</h3><p class="tr-in">' + intro + '</p><ul>' + pts.map(function (t) { return '<li>' + chk + '<span>' + t + '</span></li>'; }).join('') + '</ul></div><div class="tr-cv' + (img === CNX || img.charAt(0) === '<' ? ' tr-cnx' : '') + '">' + (img === CNX ? cnxHtml : img.charAt(0) === '<' ? img : '<img src="' + img + '" alt="">') + '</div></div>'; };
  /* Connect visual: Multigate at the centre, banks, ERPs and SWIFT around it. Logos only. */
  var CNX = 'CNX';
  var tiles = [
    ['assets/pf/tr/cx-sap.png', 'SAP', 'sap'], ['assets/pf/tr/cx-access.png', 'Access Bank', 'bank'], ['assets/pf/tr/cx-dynamics.png', 'Microsoft Dynamics', 'dyn'], ['assets/pf/tr/cx-optimus.png', 'Optimus Bank', 'opt'],
    ['assets/pf/tr/cx-oracle.png', 'Oracle', 'ora'], ['assets/pf/tr/cx-uba.png', 'UBA', 'uba'], ['assets/pf/tr/cx-swift.png', 'SWIFT', 'swift'], ['assets/pf/tr/cx-stanchart.png', 'Standard Chartered', 'sc']
  ];
  var cnxHtml = (function () {
    var cx = 310, cy = 280, rx = 214, ry = 190, ln = '', tl = '';
    tiles.forEach(function (t, k) {
      var a = -Math.PI / 2 + k * Math.PI / 4, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
      ln += '<path d="M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'L' + cx + ' ' + cy + '" stroke="#e0e3e8" stroke-width="2"/><circle r="3.5" fill="#1362f5" class="cx-dot"><animateMotion dur="' + (3.2 + (k % 3) * .4) + 's" begin="' + (k * .4).toFixed(1) + 's" repeatCount="indefinite" path="M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'L' + cx + ' ' + cy + '"/></circle>';
      tl += '<div class="cx-t cx-' + t[2] + '" style="left:' + (x - 52).toFixed(1) + 'px;top:' + (y - 52).toFixed(1) + 'px" title="' + t[1] + '">' + (t[0] === 'SWIFT' ? '<span class="cx-sw">SWIFT</span>' : '<img src="' + t[0] + '" alt="' + t[1] + '">') + '</div>';
    });
    return '<div class="cx"><svg class="cx-ln" viewBox="0 0 620 560" fill="none" aria-hidden="true">' + ln + '</svg>' + tl + '<div class="cx-hub"><img src="assets/pf/tr/mark-w.png" alt="Multigate"></div></div>';
  })();

  /* Move visual: payments table with approval status and ERP sync */
  var cloud = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5z"/></svg>';
  var dots = function (n, t) { var o = ''; for (var k = 0; k < t; k++) o += '<i class="' + (k < n ? 'on' : '') + '"></i>'; return o; };
  var ap = function (n, t) { return '<span class="pw-ap">' + dots(n, t) + '<b>' + n + ' of ' + t + '</b></span>'; };
  var prow = function (ini, col, name, sub, amt, apHtml, stHtml, extra) { return '<div class="pw-r' + (extra || '') + '"><div class="pw-c1"><span class="pw-av" style="background:' + col + '">' + ini + '</span><span class="pw-nm"><b>' + name + '</b><i>' + sub + '</i></span></div><div class="pw-c2">' + amt + '</div><div class="pw-c3">' + apHtml + '</div><div class="pw-c4">' + stHtml + '</div></div>'; };
  var pwHtml = '<div class="cx pw"><div class="pw-card"><div class="pw-k">Payables</div><div class="pw-t">Payments</div>' +
    '<div class="pw-tabs"><span class="on">Payments<em>3</em></span><span>Collections<em>2</em></span></div>' +
    '<div class="pw-h"><div class="pw-c1">Entity</div><div class="pw-c2">Amount</div><div class="pw-c3">Approvals</div><div class="pw-c4">Status</div></div>' +
    prow('NG', '#b9d3c0', 'Nigeria Ltd', 'Operating account', '$20,000', '<span class="pw-sy pw-q">' + ap(2, 3) + '</span><span class="pw-sy pw-late">' + ap(3, 3) + '</span>', '<span class="pw-st"><u>Processing</u><u class="pw-b">Completed</u></span>', ' pw-live') +
    prow('KE', '#f5c3a6', 'Kenya Ltd', 'Collections account', '$1,696', ap(2, 2), '<span class="pw-st pw-ok"><u>Completed</u></span>') +
    prow('GH', '#c4d0f2', 'Ghana Ltd', 'Operating account', '$8,000', ap(3, 3), '<span class="pw-st pw-ok"><u>Completed</u></span>') +
    '</div></div>';

  /* Control visual: bank statements flow into one unified ledger and reconcile */
  var RC = [['Access Bank'], ['UBA'], ['Standard Chartered'], ['Optimus Bank'], ['GTBank']];
  var rcImgs = ['assets/pf/tr/cx-access.png', 'assets/pf/tr/cx-uba.png', 'assets/pf/tr/cx-stanchart.png', 'assets/pf/tr/cx-optimus.png', 'assets/pf/tr/lg-gtb.png'];
  var rcHtml = '<div class="cx rc"><div class="rc-card"><div class="rc-h"><span class="rc-mk"><img src="assets/pf/tr/mark-w.png" alt=""></span><b>Unified ledger</b><em>1 FORMAT &middot; 5 SOURCES</em></div>' +
    '<div class="rc-r"><span>SOURCE</span><div class="rc-v"><span class="rc-lg"><img src="assets/pf/tr/cx-access.png" alt=""></span><b id="rcSrc">Access Bank</b></div></div>' +
    '<div class="rc-r"><span>AMOUNT</span><div class="rc-v rc-big"><b id="rcAmt">$12,450.00</b></div></div>' +
    '<div class="rc-r"><span>MATCHED TO</span><div class="rc-v"><b id="rcRef">INV-2041</b></div></div>' +
    '<div class="rc-r rc-s"><span>STATUS</span><div class="rc-v"><i class="rc-pill" id="rcSt">RECONCILED</i></div></div></div>' +
    '<div class="rc-ss">' + RC.map(function (x, k) { return '<div class="rc-t' + (k === 0 ? ' on' : '') + '"><span class="rc-lg"><img src="' + rcImgs[k] + '" alt=""></span><span class="rc-tx"><em>STATEMENT &middot; MT940</em><b>' + x[0] + '</b></span></div>'; }).join('') + '</div></div>';

  S.push({ bg: '#fff', html:
    '<div class="nw-b"><div class="nw-in tr-s tr-cap"><div class="tr-hd">' + lab('Capabilities') + '<h2>Everything your treasury team needs, connected and working in one place.</h2><p>From the first bank connection to the last reconciled payment, every account, entity and currency runs through one connected workflow.</p></div>' +
    '<div class="tr-capw">' +
    cp(CNX, 'Connect', 'Connect everything.', 'Link your banks, ERPs and payment channels so treasury data flows without manual re-entry.', ['Connect to your banks through SWIFT messaging and direct channels.', 'Streamline the payment journey for any ERP, globally.', 'Bring statements and balances in automatically.']) +
    cp('assets/pf/tr/g1.png', 'See', 'See every balance, live.', 'Bring every bank, entity and currency into one live view of your cash.', ['Watch balances and transactions update as they happen.', 'Slice cash positions by bank, entity and currency.', 'Plan liquidity with what is true now, not last month.']) +
    cp(pwHtml, 'Move', 'Move with control.', 'Pay, collect and convert from one workflow, under your own approvals.', ['Send payments and track every status to settlement.', 'Convert currencies at competitive rates when you need to.', 'Follow your approval chains and limits on every payment.']) +
    cp(rcHtml, 'Control', 'Stay in control.', 'Let matching run on its own and keep a record of every action.', ['Reconcile bank transactions to your records automatically.', 'Set approvals, limits and permissions once.', 'Keep a complete audit trail from request to settlement.']) +
    '</div></div></div>' });

  /* 3 benefit cards: a row that scrolls sideways */
  var bc = function (p, t, b) { return '<div class="tr-bc"><span class="tr-bi">' + ic(p) + '</span><h3>' + t + '</h3><p>' + b + '</p></div>'; };
  var arL = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 10H4M9 5l-5 5 5 5"/></svg>';
  var arR = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h12M11 5l5 5-5 5"/></svg>';
  S.push({ bg: '#fff', html:
    '<div class="nw-b"><div class="nw-in tr-s tr-ben"><div class="tr-hd">' + lab('Built for treasury teams') + '<h2>Built for how treasury teams work.</h2><p>Everything a finance team needs to run cash, payments and controls across banks, entities and currencies.</p></div>' +
    '<div class="tr-bw"><div class="tr-bs">' +
    bc('<path d="M3 10 12 4.5 21 10M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>', 'Multi-bank connectivity', 'View balances and statements from every bank in one place, and manage payments with greater efficiency and control.') +
    bc('<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>', 'SWIFT messaging', 'Connect with banks through secure SWIFT MT messaging to automate account management and reconciliation.') +
    bc('<path d="M3 20V4M3 20h18M7 15l4-4 3 2.5 5-6"/>', 'Real-time cash position', 'Track cash flows across accounts and entities as they move, and plan liquidity with confidence.') +
    bc('<path d="M5 8h13l-3.5-3.5M19 16H6l3.5 3.5"/>', 'Payments and FX', 'Pay, collect and convert in one workflow, with competitive rates and clear status at every step.') +
    bc('<path d="M6 3h8l4 4v14H6z"/><path d="m9 13 2.2 2.2L15.5 11"/>', 'Automated reconciliation', 'Match bank transactions to your records automatically, so teams spend less time gathering data and more time managing cash.') +
    bc('<path d="M12 3 19 6v6c0 4-3 6.8-7 8.5C8 18.8 5 16 5 12V6z"/><path d="m9 12 2 2 4-4"/>', 'Controls and audit trail', 'Set approvals, limits and permissions once, and keep a complete record of every action.') +
    '</div><div class="tr-bn"><button type="button" class="tr-ar" data-d="-1" aria-label="Previous">' + arL + '</button><button type="button" class="tr-ar" data-d="1" aria-label="Next">' + arR + '</button></div></div></div></div>' });

  /* 4 step by step: the page pins and each step takes focus in turn */
  var st = function (n, t, b, on) { return '<div class="tr-si' + (on ? ' on' : '') + '"><span class="tr-sn">' + n + '</span><div class="tr-stx"><b>' + t + '</b><p>' + b + '</p></div></div>'; };
  S.push({ bg: '#fff', html:
    '<div class="nw-b"><div class="nw-in tr-s tr-stp"><div class="tr-sl">' + lab('Get started') + '<h2>Get started, step by step.</h2>' + btn('Book a Treasury Review') + '</div>' +
    '<div class="tr-sr"><div class="tr-trk"><i class="tr-fill"></i></div><div class="tr-sis">' +
    st('01', 'Connect', 'Link your banks and ERPs once, through the channels you already use.', 1) +
    st('02', 'See', 'Watch balances and transactions come together across accounts, entities and currencies.') +
    st('03', 'Act', 'Pay, collect and convert with your approvals, and let reconciliation run on its own.') +
    '</div></div></div></div>' });

  /* 5 use cases: tabs */
  var uc = function (img, tab, ttl, body, on) { return { img: img, tab: tab, ttl: ttl, body: body, on: on }; };
  var U = [
    uc('assets/pf/tr/r1.png', 'Group cash', 'Multi-entity cash visibility', 'See cash across subsidiaries, banks and currencies in one view, without waiting on month-end reports.', 1),
    uc('assets/pf/tr/r2.png', 'Payment operations', 'Payments with fewer touches', 'Send payments through one approved workflow, follow their status end to end, and reconcile automatically.'),
    uc('assets/pf/tr/r4.png', 'FX and cross-border', 'Convert on your terms', 'Manage currency risk with competitive rates and instant conversions, and keep clear sight of what each transfer costs.'),
    uc('assets/pf/tr/r3.png', 'Supplier payments', 'Pay suppliers in the currency they expect', 'Send payments to suppliers across markets, and connect to Payables Financing when they want to be paid early.')
  ];
  S.push({ bg: '#fff', html:
    '<div class="nw-b"><div class="nw-in tr-s tr-uc"><div class="tr-uv">' + U.map(function (u) { return '<img class="' + (u.on ? 'on' : '') + '" src="' + u.img + '" alt="">'; }).join('') + '</div>' +
    '<div class="tr-ur">' + lab('Use cases') + '<h2>Built for every treasury team, from one entity to many.</h2><p class="tr-ub">Whether you run cash for one entity or a whole group, Multigate fits how your team works, from daily visibility to supplier payments.</p><div class="tr-tabs" role="tablist">' + U.map(function (u, i) { return '<button type="button" role="tab" class="' + (u.on ? 'on' : '') + '" data-i="' + i + '">' + u.tab + '</button>'; }).join('') + '</div>' +
    '<div class="tr-up">' + U.map(function (u) { return '<div class="tr-upi' + (u.on ? ' on' : '') + '"><h3>' + u.ttl + '</h3><p>' + u.body + '</p></div>'; }).join('') + '</div>' +
    '<div class="tr-bn"><button type="button" class="tr-ar" data-d="-1" aria-label="Previous">' + arL + '</button><button type="button" class="tr-ar" data-d="1" aria-label="Next">' + arR + '</button></div></div></div></div>' });

  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.tr-bk'); if (!b) return; e.preventDefault(); if (window.__pfBook) window.__pfBook(); });
  window.PF_NETWORK = { sections: S };
  window.PF_ARTICLE = {
    current: function () { return {}; },
    titleFor: function () { document.title = 'Treasury Management System | Multigate'; },
    html: function () { return S.map(function (s) { return '<section class="nw-s" style="background:' + s.bg + '"' + (s.id ? ' id="' + s.id + '"' : '') + '>' + s.html + '</section>'; }).join(''); }
  };
})();
