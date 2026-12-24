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
  var vis2 = '<div class="nw-pc" style="left:79px;top:79px;width:600px;height:520px"><div class="nw-vh"><h4>Verification</h4><div class="nw-st"><b class="on">1</b><span>Due Diligence</span><em>&rsaquo;</em><b>2</b><u></u><b>3</b></div></div>' +
    '<div class="nw-co"><div class="nw-av"></div><div><b>Apex Limited</b><span>apexlimitedglobe@gmail.com</span></div><div class="nw-dt"><span>Date added</span><b>22 December, 2026</b></div></div>' +
    '<div class="nw-cks">' + ['Approved obligation matched', 'Supplier onboarded (once)', 'Settlement tracking on'].map(function (t, i) { return '<div class="nw-ck">' + ck + '<span>' + t + '</span>' + ln([90, 70, 80][i]) + '</div>'; }).join('') + '</div>' +
    '<div class="nw-ab"><span>Anchor Buyer</span><b>Tonkery Group</b></div></div>';
  var tg = '<svg width="36" height="20" viewBox="0 0 36 20"><rect width="36" height="20" rx="10" fill="#1362f5"/><circle cx="26" cy="10" r="5.5" fill="#fff"/><circle cx="26" cy="10" r="2" fill="#1362f5"/></svg>';
  var tgo = '<svg width="28" height="16" viewBox="0 0 36 20"><rect x=".5" y=".5" width="35" height="19" rx="9.5" fill="#f1f2f4" stroke="#e1e3e7"/><circle cx="10" cy="10" r="5.5" fill="#fff" stroke="#d9dadf"/></svg>';
  var inp = function (d, v) { return '<div class="nw-in2"><span>' + d + '</span><div><b>' + v + '</b><em>%</em></div></div>'; };
  var vis3 = '<div class="nw-pc nw-w" style="left:45px;top:85px;width:509px;height:190px"><div class="nw-fh"><h4>Financing Configuration</h4><div class="nw-fa"><span>Financing Availability</span>' + tg + '</div></div><div class="nw-g3b">' + inp('30 days', '2.5%') + inp('45 days', '3%') + inp('60 days', '3.5%') + '</div></div>' +
    '<div class="nw-pc nw-w" style="left:45px;top:300px;width:509px;height:180px"><div class="nw-va"><div class="nw-av"></div><div><span>Verified Anchor ' + ck + '</span><b>Tonkery Group</b></div><div class="nw-am"><b>$6,379</b><i class="nw-pill">Buyer Approved</i></div></div><div class="nw-file"><i></i><b>INVDOC.pdf</b><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#5b6a82" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5a3.5 3.5 0 0 1 .4-6.9A4.5 4.5 0 0 1 14 7a3 3 0 0 1 0 5.5M9 8v6M6.8 12 9 14.2 11.2 12"/></svg></div></div>';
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
  var tick = '<svg width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="9" fill="#232426"/><path d="M5.2 9.2l2.6 2.6 5-5.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var hw = function (lab, ttl, items) { return '<div class="nw-hc"><div class="nw-hl">' + lab + '</div><div class="nw-hb"><b>' + ttl + '</b>' + items.map(function (x) { return '<span>' + tick + x + '</span>'; }).join('') + '</div></div>'; };
  S.push({ bg: '#fff', id: 'how', html:
    '<div class="nw-b"><div class="nw-in">' +
    '<div class="nw-ch">' + eb('How it works') + '<h2>One network for businesses and financial partners</h2><p>Businesses run treasury and trade on the network. Financial partners meet eligible needs.</p></div>' +
    '<div class="nw-hws">' + hw('Enterprise demand', 'Businesses', ['Cash and liquidity across entities', 'Payments, collections and FX', 'Approved supplier payables']) +
    hw('The interface', 'Treasury and Trade OS', ['Connects', 'Verify', 'Orchestrate']) + hw('Financial capabilities', 'Participating Institutions', ['Banks', 'Payment Providers', 'Financiers']) + '</div>' +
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
  /* 4 why participation matters */
  S.push({ bg: '#f5f7fb', html:
    '<div class="nw-b"><div class="nw-in">' +
    '<div class="nw-head nw-one"><div>' + eb('Why participation matters') + '<h2>More connectivity. More choice. Greater utility.</h2></div><p>As connected institutions, services and markets grow, each side of the network gains from the other.</p></div>' +
    '<div class="nw-two">' +
    '<div class="nw-big"><span class="nw-lab">For businesses</span><h3>More financial options, from one interface.</h3><p>Every bank connected and every Financier that joins widens what a business can do from the OS, without a new integration, portal or relationship to manage.</p></div>' +
    '<div class="nw-big nw-navy"><span class="nw-lab">For participating institutions</span><h3>Access to verified enterprise demand.</h3><p>Every business on the OS brings real financial activity (payments, collections, conversions and approved payables) that banks, payment providers and Financiers can serve.</p></div>' +
    '</div></div></div>' });
  /* 5 network today + currencies */
  S.push({ bg: '#fff', html:
    '<div class="nw-b"><div class="nw-in">' +
    '<div class="nw-head nw-one"><div>' + eb('The network today') + '<h2>Who is connected.</h2></div></div>' +
    '<div class="nw-stats">' +
    '<div><span class="nw-n">—</span><b>Partner banks</b><p>Connected for collections, payouts and corporate connectivity.</p></div>' +
    '<div><span class="nw-n">—</span><b>Participating Financiers</b><p>Banks and lenders participating in Payables Financing.</p></div>' +
    '<div><span class="nw-n">—</span><b>Enterprises and institutions</b><p>Corporates, fintechs and payment companies running on the network.</p></div>' +
    '<div class="nw-hi"><span class="nw-n">3</span><b>African currencies</b><p>Available today for collection and payout.</p></div></div>' +
    '<div class="nw-cur"><div class="nw-curh"><div><h3>Currency availability</h3><p>Currencies available today for local collection and payout. Specific corridors and currency pairs are confirmed during onboarding.</p></div></div>' +
    '<div class="nw-fxp">' + fxGroup('Collect') + fxGroup('Payouts') + '</div>' +
    '<p class="nw-note">Conversion between these currencies and USD is available. Partner banks and Financiers are not named publicly.</p></div>' +
    '</div></div>' });
  /* 6 how a flow moves: the page's closing proof. One trade followed through every layer above. */
  var fs = [
    ['Anchor buyer', 'Approves the invoice.', 'A distributor in Accra approves a Lagos manufacturer’s invoice through its normal process. Payment terms stay exactly as agreed.'],
    ['Multigate platform', 'Verifies it against the approval.', 'The approved invoice becomes a verified obligation, with one record that every party on the network can trust.'],
    ['Participating Financier', 'Funds early payment, on its own terms.', 'A Financier chooses to fund the verified invoice at its own pricing and tenor, then funds it in USD.'],
    ['Bank and payment provider', 'Pay the supplier locally, in NGN.', 'The funds are converted at a quoted rate and paid out to the supplier’s account in Lagos, without a cross-border wire.'],
    ['Anchor buyer', 'Repays on the original due date.', 'The anchor pays in GHS into a local collection account. The Financier is repaid and the invoice closes on the network.']
  ];
  var okc = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="8" fill="#1362f5"/><path d="M4.6 8.2l2.3 2.3 4.5-4.8" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var fc = function (lab, fig, rows, pill) {
    return '<div class="nw-fc"><span class="nw-fcl">' + lab + '</span><b class="nw-fcf">' + fig + '</b><div class="nw-fck">' +
      rows.map(function (r) { return '<div>' + (r[2] ? okc : '') + '<span>' + r[0] + '</span><em>' + r[1] + '</em></div>'; }).join('') + '</div><i class="nw-fcp">' + pill + '</i></div>';
  };
  var art = [
    fc('Invoice INV-2041', 'GHS 184,200.00', [['Anchor', 'Distributor, Accra'], ['Supplier', 'Manufacturer, Lagos'], ['Payment terms', 'Unchanged'], ['Due date', '14 Nov']], 'Approved'),
    fc('Verification', 'Verified obligation', [['Approval matched to anchor', '', 1], ['Supplier profile on file', '', 1], ['Settlement record opened', '', 1]], 'Verified'),
    fc('Financing offer', 'USD 11,792.57', [['Financier', 'Participating bank'], ['Tenor', '45 days'], ['Pricing', 'Set by the Financier'], ['Rate used', 'GHS 15.62 / USD']], 'Funded'),
    fc('Payout · Lagos', 'NGN 17,984,169.25', [['Converted from', 'USD 11,792.57'], ['Quoted rate', 'NGN 1,525.00 / USD'], ['Paid to', 'Supplier’s account']], 'Paid'),
    fc('Collection · Accra', 'GHS 184,200.00', [['Paid by', 'Anchor, on the due date'], ['Financier', 'Repaid'], ['Invoice record', 'Closed']], 'Settled')
  ];
  var rp = '<div class="nw-rp" data-i="0"><div class="nw-rl"><div class="nw-rs">' +
    fs.map(function (x, i) { return '<button type="button" class="nw-ri' + (i ? '' : ' on') + '" data-i="' + i + '"><span class="nw-rk">' + (i + 1 < 10 ? '0' : '') + (i + 1) + ' · ' + x[0] + '</span><b>' + x[1] + '</b><p>' + x[2] + '</p><i class="nw-pg"></i></button>'; }).join('') +
    '</div><p class="nw-ill">Illustrative. Amounts and rates are examples, not live pricing.</p></div><div class="nw-rv">' +
    art.map(function (c, i) { return '<div class="nw-art' + (i ? '' : ' on') + '">' + c + '</div>'; }).join('') + '</div></div>';
  S.push({ bg: '#fff', html: '<div class="nw-b"><div class="nw-in"><div class="nw-ch">' + eb('How a flow moves') + '<h2>One trade, followed across the whole network.</h2><p>The business, the OS and the institutions behind it, working on a single invoice from approval to repayment.</p></div>' + rp + '</div></div>' });
  /* stepper: auto-advances while on screen, click to jump */
  var nwReduce = matchMedia('(prefers-reduced-motion: reduce)').matches, nwLast = Date.now();
  function nwSet(p, i) {
    p.setAttribute('data-i', i); p._pg = 0;
    [].forEach.call(p.querySelectorAll('.nw-ri'), function (x, k) { x.classList.toggle('on', k === i); x.style.setProperty('--pg', k < i ? 1 : 0); });
    [].forEach.call(p.querySelectorAll('.nw-art'), function (x, k) { x.classList.toggle('on', k === i); });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.nw-ri'); if (!b) return;
    nwSet(b.closest('.nw-rp'), +b.getAttribute('data-i'));
  });
  if (!nwReduce) setInterval(function () {
    var now = Date.now(), dt = now - nwLast; nwLast = now;
    [].forEach.call(document.querySelectorAll('.nw-rp'), function (p) {
      var r = p.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || p.matches(':hover')) return;
      p._pg = (p._pg || 0) + dt / 5500; var i = +p.getAttribute('data-i');
      if (p._pg >= 1) { nwSet(p, (i + 1) % fs.length); return; }
      var on = p.querySelector('.nw-ri.on'); if (on) on.style.setProperty('--pg', p._pg);
    });
  }, 80);

  /* 7 join */
  S.push({ bg: '#e8f0ff', id: 'join', html:
    '<div class="nw-b"><div class="nw-in"><div class="nw-two nw-join">' +
    '<div class="nw-big"><span class="nw-lab">For Financiers</span><h3>Fund verified trade.</h3><p>Buyer-approved payables from large anchor buyers, verified, documented and serviced on the network. You set your appetite and your terms.</p>' + btn('nw-bn', 'Become a Financier', '#') + '</div>' +
    '<div class="nw-big"><span class="nw-lab">For banks</span><h3>Serve enterprise demand, without the build.</h3><p>Corporate connectivity and ISO 20022 messaging infrastructure that brings your corporate clients’ treasury activity to you.</p>' + btn('nw-bn', 'Financial Infrastructure for Banks', '#') + '</div>' +
    '</div></div></div>' });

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
