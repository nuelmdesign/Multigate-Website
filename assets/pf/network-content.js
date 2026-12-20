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
    '<div class="nw-flow nw-wc" role="img" aria-label="Diagram: an anchor buyer approves supplier invoices; the Multigate platform verifies them and makes them available to participating Financiers, who fund the supplier early; suppliers are onboarded once and can be financed across anchors">' +
    card('nw-line', 'Anchor buyer', 'Approves invoices', ['Keeps its payment terms', 'Pays on the original due date']) + step('Approved invoices') +
    card('nw-white', 'Multigate platform', 'Verifies and connects', ['Verifies the approved obligation', 'Onboards each supplier once', 'Tracks settlement end to end']) + step('Verified invoices') +
    card('nw-line', 'Participating Financiers', 'Fund early payment', ['Banks and lenders set their own terms', 'Repaid by the anchor on the due date']) +
    '</div>' +
    '<div class="nw-once"><svg width="14" height="20" viewBox="0 0 14 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 1v18M2 6l5-5 5 5M2 14l5 5 5-5"/></svg>Supplier onboarded once · paid early</div>' +
    '<div class="nw-sup"><div><span class="nw-lab">Suppliers</span><b>Supply the anchor as usual</b></div><p>Eligible suppliers choose which approved invoices to cash early. One supplier profile works across every anchor on the network.</p></div>' +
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
  /* 6 how a flow moves */
  var fs = [['01 · See', 'Invoice issued', 'The receivable appears in the manufacturer’s cash forecast.'], ['02 · Collect', 'Paid in GHS, locally', 'The distributor pays into a dedicated GHS virtual account.'], ['03 · Convert', 'GHS to USD', 'Converted at a quoted rate, booked against the invoice.'], ['04 · Pay', 'Settled to Lagos', 'Funds land in the account the manufacturer nominates.'], ['05 · Reconcile', 'Closed in the ERP', 'The invoice is marked paid without a spreadsheet.']];
  S.push({ bg: '#f5f7fb', html:
    '<div class="nw-b"><div class="nw-in">' +
    '<div class="nw-head"><div>' + eb('How a flow moves') + '<h2>A distributor in Accra pays a manufacturer in Lagos.</h2></div><p>Illustrative. One trade, five steps, every one visible in the manufacturer’s treasury position.</p></div>' +
    '<div class="nw-steps">' + fs.map(function (s, i) { return '<div class="nw-step' + (i === 4 ? ' nw-last' : '') + '"><span class="nw-lab">' + s[0] + '</span><b>' + s[1] + '</b><p>' + s[2] + '</p></div>'; }).join('') + '</div>' +
    '</div></div>' });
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
