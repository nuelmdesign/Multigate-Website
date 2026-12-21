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

  var ck = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="8" fill="#1362f5"/><path d="M4.6 8.2l2.3 2.3 4.5-4.9" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var kv = function (k, v) { return '<div class="nw-kv"><span>' + k + '</span><b>' + v + '</b></div>'; };
  var vis1 = '<div class="nw-pn"><div class="nw-pt"><span>INV-2048</span><i class="nw-ok">Approved</i></div><div class="nw-pb">Fresh produce supply, Q2</div>' + kv('Supplier', 'Kora Foods Ltd') + kv('Amount', 'GHS 184,200.00') + kv('Payment terms', 'Net 60, unchanged') + kv('Due date', '30 Jun') + '<div class="nw-pf">' + ck + 'Approved by the anchor, ready to verify</div></div>';
  var vis2 = '<div class="nw-pn"><div class="nw-pt"><span>Verification</span><i class="nw-ok">3 of 3</i></div>' + ['Approved obligation matched', 'Supplier onboarded (once)', 'Settlement tracking on'].map(function (t) { return '<div class="nw-ck">' + ck + '<span>' + t + '</span></div>'; }).join('') + '<div class="nw-tl"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></div><div class="nw-tlb"><span>Approved</span><span>Verified</span><span>Paid early</span><span>Repaid</span></div></div>';
  var vis3 = '<div class="nw-pn"><div class="nw-pt"><span>Available to fund</span><i>Verified</i></div>' + [['Anchor buyer A', 'GHS 184,200', 'Fund'], ['Anchor buyer B', 'NGN 12.4M', 'Fund'], ['Anchor buyer C', 'XOF 38.0M', 'Fund']].map(function (r) { return '<div class="nw-li"><div><b>' + r[0] + '</b><span>' + r[1] + '</span></div><em>' + r[2] + '</em></div>'; }).join('') + '<div class="nw-pf">Pricing, limits and tenors set by each Financier</div></div>';
  var vis4 = '<div class="nw-pn"><div class="nw-pt"><span>Your invoices</span><i>3 anchors</i></div>' + [['Anchor buyer A', 'GHS 184,200', 1], ['Anchor buyer B', 'NGN 12.4M', 0], ['Anchor buyer C', 'XOF 38.0M', 1]].map(function (r) { return '<div class="nw-li"><div><b>' + r[0] + '</b><span>' + r[1] + '</span></div><u class="' + (r[2] ? 'on' : '') + '"><i></i></u></div>'; }).join('') + '<div class="nw-pf">Switch on the invoices you want paid early</div></div>';
  var row = function (lab, ttl, pts, vis, rev) { return '<div class="nw-row' + (rev ? ' nw-rev' : '') + '"><div class="nw-rt"><span class="nw-lab">' + lab + '</span><h3>' + ttl + '</h3><ul>' + pts.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><div class="nw-wv">' + vis + '<span class="nw-il">Illustrative</span></div></div>'; };
  var S = [];
  /* 1 hero (dark) */
  S.push({ bg: '#041431', dark: true, html:
    '<div class="nw-b nw-hero" data-nav="dark"><div class="nw-in">' + eb('Network') +
    '<h1>One connected financial ecosystem.</h1>' +
    '<p>African businesses operate across fragmented banking systems, markets and financial providers. Multigate connects them, and the banks, payment providers and Financiers that serve them, on one network.</p>' + btn('nw-bb', 'See how it works', '#how') + '</div></div>' });
  /* 2 how it works */
  S.push({ bg: '#fff', id: 'how', html:
    '<div class="nw-b"><div class="nw-in">' +
    '<div class="nw-head"><div>' + eb('How it works') + '<h2>Enterprise activity meets financial capability.</h2></div>' +
    '<p>Businesses run treasury and trade on the OS. Participating banks, payment providers and Financiers fulfil eligible financial needs through supported connections and workflows.</p></div>' +
    '<div class="nw-flow" role="img" aria-label="Diagram: businesses run treasury and trade activity on the Treasury and Trade OS, which connects them to participating banks, payment providers and Financiers">' +
    card('nw-soft', 'Enterprise demand', 'Businesses', ['Cash and liquidity across entities', 'Payments, collections and FX', 'Approved supplier payables']) + arr +
    card('nw-navy', 'The interface', 'Treasury &amp; Trade OS', ['Connects', 'Verifies', 'Orchestrates']) + arr +
    card('nw-blue', 'Financial capability', 'Participating institutions', ['Banks', 'Payment providers', 'Financiers']) +
    '</div></div></div>' });
  /* 3 working capital network (dark) */
  S.push({ bg: '#041431', dark: true, html:
    '<div class="nw-b nw-dk" id="working-capital"><div class="nw-in">' +
    '<div class="nw-head"><div>' + eb('The Multigate Working Capital Network') + '<h2>Anchors, their suppliers and Financiers, connected on verified invoices.</h2></div>' +
    '<p>The network connects enterprises, their suppliers and financial institutions through verified transactions and integrated financing workflows, so businesses can access working capital.</p></div>' +
    '<div class="nw-rows">' +
    row('Anchor buyer', 'Approves invoices, and nothing else changes.', ['Anchors keep approving supplier invoices exactly as they do today, inside their existing process and systems.', 'Payment terms stay as agreed. The anchor still pays on the original due date, so its cash cycle is untouched.', 'Each approved invoice becomes a verified obligation on the network, ready to be financed with no extra paperwork for the anchor.'], vis1) +
    row('Multigate platform', 'Verifies and connects.', ['Multigate checks every approved invoice against the anchor’s approval, so Financiers fund a confirmed obligation, not a claim.', 'Each supplier is onboarded once. That single profile carries across every anchor and Financier on the network.', 'Settlement is tracked end to end, from approval to early payment to repayment on the due date, with one record that every party can rely on.'], vis2, 1) +
    row('Participating Financiers', 'Fund early payment, on their own terms.', ['Banks and lenders decide which anchors and suppliers they fund, and set their own pricing, limits and tenors.', 'They see verified, buyer-approved invoices only, so credit decisions rest on the strength of the anchor.', 'Repayment comes from the anchor on the original due date, collected and reconciled through the platform.'], vis3) +
    row('Suppliers', 'Supply the anchor as usual.', ['Suppliers keep selling to, and invoicing, the anchor the way they do today.', 'Eligible suppliers choose which approved invoices to cash early, and when, instead of waiting for the due date.', 'One supplier profile works across every anchor on the network, so each new anchor needs no new onboarding.'], vis4, 1) +
    '</div>' +
    '<div class="nw-trio"><div><b>Anchors</b><p>A stronger supply chain, on your existing terms.</p></div><div><b>Suppliers</b><p>Early payment on the strength of your buyer, from one onboarding.</p></div><div><b>Financiers</b><p>Verified, buyer-approved invoices to fund, on terms you set.</p></div></div>' +
    '<div class="nw-cta"><p>Each new anchor widens supplier reach. Each new Financier deepens funding.</p>' + btn('nw-bw', 'How Payables Financing works', '#') + '</div>' +
    '</div></div>' });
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
    '<div class="nw-cur"><div class="nw-curh"><div><h3>Currency availability</h3><p>Currencies available today for local collection and payout. Specific corridors and currency pairs are confirmed during onboarding.</p></div>' +
    '<div class="nw-tabs" role="group" aria-label="Filter currencies by capability"><button type="button" class="on" data-f="all" aria-pressed="true">All</button><button type="button" data-f="c" aria-pressed="false">Collect</button><button type="button" data-f="p" aria-pressed="false">Pay out</button></div></div>' +
    table() + '<p class="nw-note">Conversion between these currencies and USD is available. Partner banks and Financiers are not named publicly.</p></div>' +
    '</div></div>' });
  /* 6 how a flow moves: Ramp-style stepper (list left, numbered artwork right, auto-advancing) */
  var fs = [['See', 'Invoice issued', 'The receivable appears in the manufacturer’s cash forecast.'], ['Collect', 'Paid in GHS, locally', 'The distributor pays into a dedicated GHS virtual account.'], ['Convert', 'GHS to USD', 'Converted at a quoted rate, booked against the invoice.'], ['Pay', 'Settled to Lagos', 'Funds land in the account the manufacturer nominates.'], ['Reconcile', 'Closed in the ERP', 'The invoice is marked paid without a spreadsheet.']];
  var fan = '<svg viewBox="0 0 200 200" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1"><g>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (n) { var a = n * 7.5 * Math.PI / 180; return '<path d="M0 0 L' + (230 * Math.cos(a)).toFixed(1) + ' ' + (230 * Math.sin(a)).toFixed(1) + '"/>'; }).join('') + [40, 80, 120, 160].map(function (r) { return '<path d="M' + r + ' 0 A' + r + ' ' + r + ' 0 0 1 0 ' + r + '"/>'; }).join('') + '</g></svg>';
  var dots = '<svg viewBox="0 0 200 200" fill="none" stroke="#7aa8ff" stroke-width="1">' + Array.apply(null, Array(64)).map(function (_, n) { var x = (n * 73 % 190) + 5, y = (n * 131 % 190) + 5; return '<circle cx="' + x + '" cy="' + y + '" r="' + (1.5 + n % 3) + '"/>'; }).join('') + '</svg>';
  var rings = '<svg viewBox="0 0 200 200" fill="none" stroke="rgba(4,20,49,.7)" stroke-width="1">' + [14, 28, 42, 56, 70, 84, 98, 112].map(function (r) { return '<circle cx="70" cy="150" r="' + r + '"/><circle cx="150" cy="60" r="' + r + '"/>'; }).join('') + '</svg>';
  var pie = '<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#fff" stroke="#fff" stroke-width="4"/><path d="M100 100 L100 4 A96 96 0 0 1 163 28 Z" fill="#3375fb"/></svg>';
  var tick = '<svg viewBox="0 0 200 200" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.2">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (n) { return '<path d="M0 ' + (n * 28 + 14) + ' H200"/><path d="M' + (n * 28 + 14) + ' 0 V200"/>'; }).join('') + '<path d="M60 104 L92 136 L148 70" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var cd = function (a, b, c) { return '<div class="nw-cd"><span>' + a + '</span><b>' + b + '</b><em>' + c + '</em></div>'; };
  var art = [
    { g: 'linear-gradient(125deg,#0b2a6b 0%,#1362f5 55%,#8fb3ff 100%)', blk: fan, card: cd('INV-2041 · Receivable', 'GHS 184,200.00', 'Due 14 Nov') },
    { g: 'linear-gradient(135deg,#041431 0%,#0e3f9c 50%,#2a8fae 100%)', blk: dots, card: cd('GHS virtual account', '+ GHS 184,200.00', '0231 4417 08') },
    { g: 'linear-gradient(120deg,#1362f5 0%,#0b2a6b 70%)', blk: pie, card: cd('GHS → USD · quoted rate', '$11,792.57', 'Rate 15.62') },
    { g: 'linear-gradient(130deg,#2a8fae 0%,#0e3f9c 60%,#041431 100%)', blk: rings, card: cd('Settled · Lagos', '$11,792.57', 'Status: paid') },
    { g: 'linear-gradient(120deg,#041431 0%,#1362f5 100%)', blk: tick, card: cd('ERP · Invoice 2041', 'Marked paid', 'Reconciled') }
  ];
  var rp = '<div class="nw-rp" data-i="0"><div class="nw-rl">' + eb('How a flow moves', 'nw-on') + '<h2>A distributor in Accra pays a manufacturer in Lagos.</h2><div class="nw-rs">' +
    fs.map(function (s, i) { return '<button type="button" class="nw-ri' + (i ? '' : ' on') + '" data-i="' + i + '"><span class="nw-rk">' + (i + 1 < 10 ? '0' : '') + (i + 1) + ' · ' + s[0] + '</span><b>' + s[1] + '</b><p>' + s[2] + '</p><i class="nw-pg"></i></button>'; }).join('') +
    '</div><p class="nw-ill">Illustrative. One trade, five steps, every one visible in the manufacturer’s treasury position.</p></div><div class="nw-rv">' +
    art.map(function (a, i) { return '<div class="nw-art nw-a' + (i + 1) + (i ? '' : ' on') + '"><div class="nw-pic" style="background:' + a.g + '"><span class="nw-big-n">0' + (i + 1) + '</span></div><div class="nw-grid"></div><div class="nw-blk">' + a.blk + '</div>' + a.card + '<span class="nw-sq"></span></div>'; }).join('') + '</div></div>';
  S.push({ bg: '#f5f7fb', html: '<div class="nw-b"><div class="nw-in">' + rp + '</div></div>' });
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
