/* Multigate Network page content. Shared by the desktop (network.js) and phone (network-mobile.js) builds.
   PF_ARTICLE is a small shim so the article scripts this page was cloned from keep working. */
(function () {
  'use strict';
  var eb = function (t, c) { return '<div class="nw-eb' + (c ? ' ' + c : '') + '">' + t + '</div>'; };
  var list = function (a, c) { return '<div class="nw-ls' + (c ? ' ' + c : '') + '">' + a.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>'; };
  var card = function (cls, lab, ttl, items) { return '<div class="nw-card ' + cls + '"><span class="nw-lab">' + lab + '</span><b>' + ttl + '</b>' + list(items) + '</div>'; };
  var arr = '<div class="nw-arr" aria-hidden="true"><svg width="28" height="14" viewBox="0 0 28 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 7h25M20 1l6 6-6 6"/></svg></div>';
  var step = function (lab, txt) { return '<div class="nw-hop"><span>' + lab + '</span><svg width="28" height="14" viewBox="0 0 28 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 7h25M20 1l6 6-6 6"/></svg></div>'; };
  var btn = function (cls, t, h) { return '<a class="nw-btn ' + cls + '" href="' + h + '">' + t + '</a>'; };
  var rows = [['NGN', 'Nigeria', 1, 1], ['GHS', 'Ghana', 1, 1], ['XOF', 'West African CFA zone (WAEMU)', 1, 1]];
  function table() {
    return '<div class="nw-tbl"><div class="nw-tr nw-th"><span>Currency</span><span>Market</span><span>Collect</span><span>Pay out</span></div>' +
      rows.map(function (r) { return '<div class="nw-tr" data-c="' + r[2] + '" data-p="' + r[3] + '"><span class="nw-code">' + r[0] + '</span><span>' + r[1] + '</span><span class="nw-c">' + (r[2] ? 'Yes' : '—') + '</span><span class="nw-p">' + (r[3] ? 'Yes' : '—') + '</span></div>'; }).join('') + '</div>';
  }

  var ck = '<svg width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="9" fill="#1a9b45"/><path d="M5.2 9.2l2.6 2.6 5-5.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ln = function (w) { return '<i class="nw-ph" style="width:' + w + 'px"></i>'; };
  var kv = function (k, v) { return '<div class="nw-kv"><span>' + k + '</span><b>' + v + '</b></div>'; };
  var vis1 = '<div class="nw-pc" style="left:76px;top:79px;width:640px;height:520px"><div class="nw-bc"><span>Supplier Invoice</span><em>&rsaquo;</em><b>Invoice details</b></div>' +
    '<div class="nw-inv"><h4>INV-10002204-001</h4><span class="nw-pill">Invoice Approved</span></div><div class="nw-sm">Invoice Summary</div>' +
    '<div class="nw-g3">' + kv('Supplier Name', 'Apex Limited') + kv('Invoice Amount', '<small>USD</small> 184,200.00') + kv('Anchor Buyer', 'Tonkery Group') + kv('Issue Date', '16/12/2026') + kv('Due Date', '18/12/2026') + kv('Payment Term', 'Net - 60 days') + '</div>' +
    '<div class="nw-phs">' + ln(70) + ln(70) + ln(70) + ln(70) + '</div></div>';
  var vis2 = '<div class="vf"><div class="vf-h"><p class="vf-t">Verification </p><div class="vf-st"><span class="vf-n vf-on">1</span><p>Due Diligence</p><img class="vf-ar" src="assets/pf/net/vf-arr.svg" alt=""><span class="vf-n">2</span><img class="vf-l208" src="assets/pf/net/vf-l208.svg" alt=""><span class="vf-n vf-n3">3</span></div></div>' +
    '<div class="vf-co"><div class="vf-who"><img class="vf-av" src="assets/pf/net/vf-av.png" alt=""><div><p class="vf-an">Apex Limited</p><p class="vf-em">apexlimitedglobe@gmail.com</p></div></div><div class="vf-dt"><p class="vf-em">Date added</p><p class="vf-an">22 December, 2026</p></div></div>' +
    '<div class="vf-cks"><div class="vf-ck" style="gap:75px"><div class="vf-ct"><img src="assets/pf/net/vf-ck.svg" alt=""><p>Approved obligation matched</p></div><div class="vf-ln" style="width:110px"><img src="assets/pf/net/vf-l1.svg" alt=""></div></div><div class="vf-ck" style="gap:100px"><div class="vf-ct"><img src="assets/pf/net/vf-ck.svg" alt=""><p>Supplier onboarded (once)</p></div><div class="vf-ln" style="width:85.289px"><img src="assets/pf/net/vf-l2.svg" alt=""></div></div><div class="vf-ck vf-full" style="gap:133px"><div class="vf-ct"><img src="assets/pf/net/vf-ck.svg" alt=""><p>Settlement tracking on</p></div><div class="vf-ln" style="width:103px"><img src="assets/pf/net/vf-l3.svg" alt=""></div></div></div>' +
    '<div class="vf-ab"><img class="vf-fl" src="assets/pf/net/vf-fl.svg" alt=""><div class="vf-abt"><p class="vf-abl">Anchor Buyer</p><p class="vf-abn">Tonkery Group</p></div></div></div>';
  var tg = '<svg width="36" height="20" viewBox="0 0 36 20"><rect width="36" height="20" rx="10" fill="#1362f5"/><circle cx="26" cy="10" r="5.5" fill="#fff"/><circle cx="26" cy="10" r="2" fill="#1362f5"/></svg>';
  var tgo = '<svg width="28" height="16" viewBox="0 0 36 20"><rect x=".5" y=".5" width="35" height="19" rx="9.5" fill="#f1f2f4" stroke="#e1e3e7"/><circle cx="10" cy="10" r="5.5" fill="#fff" stroke="#d9dadf"/></svg>';
  var inp = function (d, v) { return '<div class="nw-in2"><span>' + d + '</span><div><b>' + v + '</b><em>%</em></div></div>'; };
  var fcIn = function (d, v) { return '<div class="fc-in"><p class="fc-l">' + d + '</p><div class="fc-b"><p>' + v + '</p><img src="assets/pf/net/fc-pct.svg" alt=""></div></div>'; };
  var vis3 = '<div class="fc">' +
    '<div class="fc-c fc-c1"><p class="fc-t">Financing Configuration</p><div class="fc-tg"><p>Financing Availability</p>' + tg + '</div><div class="fc-ins">' + fcIn('30 days', '2.5%') + fcIn('45 days', '3%') + fcIn('60 days', '3.5%') + '</div></div>' +
    '<div class="fc-c fc-c2"><div class="fc-r1"><div class="fc-who"><img class="fc-av" src="assets/pf/net/fc-av.png" alt=""><div><p class="fc-va">Verified Anchor<img src="assets/pf/net/fc-ver.svg" alt=""></p><p class="fc-nm">Tonkery Group</p></div></div><div class="fc-am"><p class="fc-nm">$6,379</p><p class="fc-pl">Buyer Approved</p></div></div>' +
    '<div class="fc-f"><span class="fc-fi"><img src="assets/pf/net/fc-file.svg" alt=""></span><p>INVDOC.pdf</p><img class="fc-dl" src="assets/pf/net/fc-dl.svg" alt=""></div></div></div>';
  var li = function (n, a, on) { return '<div class="nw-li"><div><b>' + n + '</b><span>' + a + '</span></div>' + (on ? tg : tgo) + '</div>'; };
  var vis4 = '<div class="nw-pc nw-w" style="left:62px;top:87px;width:478px;height:376px"><div class="nw-vh"><h4>Your Invoices</h4><span class="nw-tag">3 ANCHORS</span></div>' + li('Anchor buyer A', 'USD 184,200.00', 1) + li('Anchor buyer B', 'NGN 12.4M', 0) + li('Anchor buyer C', 'NGN 29.5M', 1) + '<p class="nw-hint">Switch on the anchor buyer you want to be paid early by</p></div>';
  var row = function (lab, ttl, pts, vis, rev) { return '<div class="nw-row' + (rev ? ' nw-rev' : '') + '"><div class="nw-rt"><div class="nw-eb">' + lab + '</div><h3>' + ttl + '</h3><ul>' + pts.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><div class="nw-wv">' + vis + '</div></div>'; };
  var FL = {"NGN": "<svg viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" fill=\"#fff\"/><rect width=\"11\" height=\"32\" fill=\"#008751\"/><rect x=\"21\" width=\"11\" height=\"32\" fill=\"#008751\"/></svg>", "GHS": "<svg viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"11\" fill=\"#ce1126\"/><rect y=\"11\" width=\"32\" height=\"10\" fill=\"#fcd116\"/><rect y=\"21\" width=\"32\" height=\"11\" fill=\"#006b3f\"/><polygon points=\"16.0,11.0 17.2,14.4 20.8,14.5 17.9,16.6 18.9,20.0 16.0,18.0 13.1,20.0 14.1,16.6 11.2,14.5 14.8,14.4\" fill=\"#111\"/></svg>", "BJ": "<svg viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" fill=\"#fcd116\"/><rect width=\"13\" height=\"32\" fill=\"#008751\"/><rect x=\"13\" y=\"16\" width=\"19\" height=\"16\" fill=\"#e8112d\"/></svg>", "BF": "<svg viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"16\" fill=\"#ef2b2d\"/><rect y=\"16\" width=\"32\" height=\"16\" fill=\"#009e49\"/><polygon points=\"16.0,9.5 17.5,13.9 22.2,14.0 18.5,16.8 19.8,21.3 16.0,18.6 12.2,21.3 13.5,16.8 9.8,14.0 14.5,13.9\" fill=\"#fcd116\"/></svg>", "CI": "<svg viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" fill=\"#fff\"/><rect width=\"11\" height=\"32\" fill=\"#f77f00\"/><rect x=\"21\" width=\"11\" height=\"32\" fill=\"#009e60\"/></svg>", "GW": "<svg viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" fill=\"#fcd116\"/><rect y=\"16\" x=\"11\" width=\"21\" height=\"16\" fill=\"#009e49\"/><rect width=\"11\" height=\"32\" fill=\"#ce1126\"/><polygon points=\"5.5,12.0 6.4,14.7 9.3,14.8 7.0,16.5 7.9,19.2 5.5,17.6 3.1,19.2 4.0,16.5 1.7,14.8 4.6,14.7\" fill=\"#111\"/></svg>", "ML": "<svg viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" fill=\"#fcd116\"/><rect width=\"11\" height=\"32\" fill=\"#14b53a\"/><rect x=\"21\" width=\"11\" height=\"32\" fill=\"#ce1126\"/></svg>", "NE": "<svg viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"11\" fill=\"#e05206\"/><rect y=\"11\" width=\"32\" height=\"10\" fill=\"#fff\"/><rect y=\"21\" width=\"32\" height=\"11\" fill=\"#0db02b\"/><circle cx=\"16\" cy=\"16\" r=\"3.2\" fill=\"#e05206\"/></svg>", "SN": "<svg viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" fill=\"#fdef42\"/><rect width=\"11\" height=\"32\" fill=\"#00853f\"/><rect x=\"21\" width=\"11\" height=\"32\" fill=\"#e31b23\"/><polygon points=\"16.0,11.0 17.2,14.4 20.8,14.5 17.9,16.6 18.9,20.0 16.0,18.0 13.1,20.0 14.1,16.6 11.2,14.5 14.8,14.4\" fill=\"#00853f\"/></svg>", "TG": "<svg viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" fill=\"#006a4e\"/><rect y=\"6.4\" width=\"32\" height=\"6.4\" fill=\"#ffce00\"/><rect y=\"19.2\" width=\"32\" height=\"6.4\" fill=\"#ffce00\"/><rect width=\"18\" height=\"19.2\" fill=\"#d21034\"/><polygon points=\"9.0,4.6 10.2,8.0 13.8,8.1 10.9,10.2 11.9,13.6 9.0,11.6 6.1,13.6 7.1,10.2 4.2,8.1 7.8,8.0\" fill=\"#fff\"/></svg>"};
  var FXL = [['NGN', 'Nigerian Naira', 'NGN'], ['GHS', 'Ghanaian Cedi', 'GHS'], ['XOF', 'Benin', 'BJ'], ['XOF', 'Burkina Faso', 'BF'], ['XOF', 'Côte d’Ivoire', 'CI'], ['XOF', 'Guinea-Bissau', 'GW'], ['XOF', 'Mali', 'ML'], ['XOF', 'Niger', 'NE'], ['XOF', 'Senegal', 'SN'], ['XOF', 'Togo', 'TG']];
  function fxGroup(t) {
    return '<div class="nw-fxh">' + t + '</div><div class="nw-fxg">' + FXL.map(function (r) { return '<div class="nw-fxr"><i class="nw-fl">' + FL[r[2]] + '</i><b>' + r[0] + '</b><span>' + r[1] + '</span></div>'; }).join('') + '</div>';
  }
  var S = [];
  /* 1 hero (dark) */
  S.push({ bg: '#041431', dark: true, html:
    '<div class="nw-b nw-hero" data-nav="dark"><div class="nw-in">' + eb('Network') +
    '<h1>One connected financial ecosystem.</h1>' +
    '<p>African businesses operate across fragmented banking systems, markets and financial providers. Multigate connects them, and the banks, payment providers and Financiers that serve them, on one network.</p>' + btn('nw-bb', 'See how it works', '#how') + '</div></div>' });
  /* 2 how it works (light, centred header, three grey cards) */
  var tick = '<img src="assets/pf/net/hw-check.svg" alt="">';
  var hw = function (lab, ttl, items, ill) { return '<div class="nw-hc"><div class="nw-hl">' + lab + '</div><img class="nw-hi" src="' + ill + '" alt=""><div class="nw-hb"><b>' + ttl + '</b>' + items.map(function (x) { return '<span>' + tick + x + '</span>'; }).join('') + '</div></div>'; };
  S.push({ bg: '#fff', id: 'how', html:
    '<div class="nw-b"><div class="nw-in">' +
    '<div class="nw-ch">' + eb('How it works') + '<h2 style="max-width:576px">One network for businesses and financial partners</h2><p style="max-width:430px">Businesses run treasury and trade on the network. Financial partners meet eligible needs.</p></div>' +
    '<div class="nw-hws">' + hw('Enterprise demand', 'Businesses', ['Cash and liquidity across entities', 'Payments, collections and FX', 'Approved supplier payables'], 'assets/pf/net/h-coins.svg') +
    hw('The interface', 'Treasury and Trade OS', ['Connects', 'Verify', 'Orchestrate'], 'assets/pf/net/h-donut.svg') + hw('Financial capabilities', 'Participating Institutions', ['Banks', 'Payment Providers', 'Financiers'], 'assets/pf/scrollh-ff863.svg') + '</div>' +
    '</div></div>' });
  /* 3 working capital network (light rows) */
  S.push({ bg: '#fff', html:
    '<div class="nw-b nw-lt" id="working-capital"><div class="nw-in">' +
    '<div class="nw-ch">' + eb('The Multigate Working Capital Network') + '<h2>Verified invoices connect anchors, suppliers, and financiers.</h2><p>We connect businesses, suppliers and lenders to unlock working capital through verified trade.</p></div>' +
    '<div class="nw-rows">' +
    row('Anchor buyer', 'Approves invoices, and nothing else changes.', ['Anchors keep approving supplier invoices exactly as they do today, inside their existing process and systems.', 'Payment terms stay as agreed. The anchor still pays on the original due date, so its cash cycle is untouched.', 'Each approved invoice becomes a verified obligation on the network, ready to be financed with no extra paperwork for the anchor.'], vis1) +
    row('Multigate platform', 'Verifies invoices against the anchor’s approval.', ['Multigate checks every approved invoice against the anchor’s approval, so Financiers fund a confirmed obligation, not a claim.', 'Each supplier is onboarded once. That single profile carries across every anchor and Financier on the network.', 'Settlement is tracked, from approval to early payment to repayment on the due date, with one record that every party can trust.'], vis2, 1) +
    row('Participating Financiers', 'Fund early payment, on their own terms.', ['Banks and lenders decide which anchors and suppliers they fund, and set their own pricing, limits and tenors.', 'They see verified, buyer-approved invoices only, so credit decisions rest on the strength of the anchor.', 'Repayment comes from the anchor on the original due date, collected and reconciled through the platform.'], vis3) +
    row('Suppliers', 'Supply the anchor as usual.', ['Suppliers keep selling to, and invoicing, the anchor the way they do today.', 'Eligible suppliers choose which approved invoices to cash early, and when, instead of waiting for the due date.', 'One supplier profile works across every anchor on the network, so each new anchor needs no new onboarding.'], vis4, 1) +
    '</div></div></div>' });
  /* 4 + 5: sections generated from the Figma frame (dark Why participation + currency availability, then How a flow moves) */
  var X = window.PF_NETX || {};
  S.push({ bg: '#041431', dark: true, cls: 'nwx', html: '<div class="nw-b"><div class="nw-in nwx">' + (X.navy || '') + '</div></div>' });
  S.push({ bg: '#fff', cls: 'nwx', html: '<div class="nw-b"><div class="nw-in nwx">' + (X.flow || '') + '</div></div>' });

  window.PF_NETWORK = { sections: S };
  /* tab filter for the currency table (delegated; works for desktop and phone copies) */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.nw-tabs button'); if (!b) return;
    var root = b.closest('.nw-cur'), f = b.getAttribute('data-f');
    [].forEach.call(b.parentNode.children, function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
    [].forEach.call(root.querySelectorAll('.nw-tr:not(.nw-th)'), function (r) { r.hidden = !(f === 'all' || (f === 'c' ? r.getAttribute('data-c') === '1' : r.getAttribute('data-p') === '1')); });
  });
  window.PF_ARTICLE = {
    current: function () { return {}; },
    titleFor: function () { document.title = 'Network | Multigate'; },
    html: function (a, phone) { return S.map(function (s) { return '<section class="nw-s" style="background:' + s.bg + '"' + (s.id ? ' id="' + s.id + '"' : '') + '>' + s.html + '</section>'; }).join(''); }
  };
})();
