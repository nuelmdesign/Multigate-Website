/* Multigate Global Accounts page. Same structure as the Treasury page:
   header (in the page) -> capabilities (four alternating rows) -> statement band -> "How it works" cards -> footer (in the page).
   Visuals are built here and use illustrative sample data only. */
(function () {
  'use strict';
  var eb = function (t) { return '<div class="nw-eb">' + t + '</div>'; };
  var btn = function (t) { return '<a href="#" class="tr-btn tr-bk"><p>' + t + '</p><i></i></a>'; };
  var lab = function (t) { return '<div class="tr-lab"><i></i>' + t + '</div>'; };
  var chk = '<svg width="30" height="30" viewBox="0 0 30 30" fill="none"><circle cx="15" cy="15" r="15" fill="#e6ecf4"/><path d="m9.5 15.4 3.7 3.7 7.3-7.6" stroke="#232426" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var inI = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 4.5 4.5 11.5M4.5 6.5v5h5"/></svg>';
  var outI = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 11.5l7-7M6.5 4.5h5v5"/></svg>';
  var fit = function (w, h, cls, html) { return '<div class="ga-fit ga-w ' + cls + '" data-fit="' + w + '" style="width:' + w + 'px;height:' + h + 'px">' + html + '</div>'; };
  var av = function (ini, col, s) { return '<span class="ga-av" style="background:' + col + ';width:' + s + 'px;height:' + s + 'px">' + ini + '</span>'; };
  var S = [];

  /* ---- visuals ---- */
  var heroW = fit(620, 520, 'ga-h',
    '<div class="ga-card back" style="top:34px"><div class="t">' + av('KM', '#bfe5b1', 26) + 'Kofi Mensah<span class="ga-chip" style="margin-left:auto;margin-right:22px">GHS</span></div></div>' +
    '<div class="ga-card back2" style="top:62px"><div class="t">' + av('AD', '#f3d9a4', 26) + 'Awa Diallo<span class="ga-chip" style="margin-left:auto;margin-right:22px">XOF</span></div></div>' +
    '<div class="ga-card main"><div class="hd">' + av('AO', '#f9c9ad', 46) + '<div><b>Amara Okafor</b><i>Account details</i></div><span class="ga-chip on">NGN</span></div>' +
    '<div class="fs"><div class="fr">Account number<b>0123 456 789</b></div><div class="fr">Account name<b class="n">Amara Okafor</b></div><div class="fr">Currency<b class="n">Nigerian naira</b></div></div>' +
    '<div class="bal"><span class="ga-lbl">Balance</span><span>&#8358;1,240,000.00</span></div></div>' +
    '<div class="cc"><span class="ga-chip">XOF</span><span class="ga-chip">GHS</span><span class="ga-chip on">NGN</span><em>More on the way</em></div>');

  var v1 = (function () {
    var rows = [['AO', '#f9c9ad', 'Amara Okafor', '0123 456 789', 'NGN'], ['KM', '#bfe5b1', 'Kofi Mensah', '0231 884 507', 'GHS'], ['AD', '#f3d9a4', 'Awa Diallo', '0418 220 936', 'XOF'], ['EN', '#c9d4f5', 'Efua Nkrumah', '0207 553 118', 'GHS']];
    return fit(600, 550, 'ga-v1', '<span class="ga-chip pill">Your app &middot; Customers</span>' + rows.map(function (r, i) {
      return '<div class="ga-card" style="top:' + (92 + i * 104) + 'px">' + av(r[0], r[1], 46) + '<div class="x"><b>' + r[2] + '</b><i>' + r[3] + '</i></div><div class="r"><span class="ga-chip">' + r[4] + '</span><span class="s"><span class="ga-dot"></span>Active</span></div></div>';
    }).join(''));
  })();

  var v2 = (function () {
    var rows = [['in', 'Received', 'Kofi Mensah &middot; INV-2041', '+2,400.00'], ['out', 'Sent', 'Local payout &middot; Supplier', '-850.00'], ['in', 'Received', 'Efua Nkrumah &middot; Subscription', '+310.00'], ['out', 'Sent', 'Local payout &middot; Refund', '-120.00']];
    return fit(600, 550, 'ga-v2', '<div class="ga-card m"><div class="top"><div><span class="ga-lbl">Balance &middot; GHS</span><div class="bl">18,420.00</div></div><div class="seg"><span class="on">All</span><span>In</span><span>Out</span></div></div><div class="rows">' +
      rows.map(function (r) { return '<div class="rw"><span class="ic' + (r[0] === 'out' ? ' o' : '') + '">' + (r[0] === 'in' ? inI : outI) + '</span><div class="x"><b>' + r[1] + '</b><i>' + r[2] + '</i></div><span class="a ' + r[0] + '">' + r[3] + '</span></div>'; }).join('') + '</div></div>');
  })();

  var v3 = fit(600, 550, 'ga-v3',
    '<div class="ga-card n"><span class="ic"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#1c7a43" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 10.5 3.2 3.2L15 6.8"/></svg></span><div><b>Payment received</b><i>GHS 2,400.00 &middot; Kofi Mensah</i></div><span class="tm">just now</span></div>' +
    '<div class="ga-code"><div class="h">POST /your-webhook</div><span class="c">{</span><br>&nbsp;&nbsp;<span class="k">"event"</span>: <span class="s">"payment.received"</span>,<br>&nbsp;&nbsp;<span class="k">"account"</span>: <span class="s">"0231 884 507"</span>,<br>&nbsp;&nbsp;<span class="k">"currency"</span>: <span class="s">"GHS"</span>,<br>&nbsp;&nbsp;<span class="k">"amount"</span>: <span class="m">2400.00</span>,<br>&nbsp;&nbsp;<span class="k">"customer"</span>: <span class="s">"Kofi Mensah"</span>,<br>&nbsp;&nbsp;<span class="k">"reference"</span>: <span class="s">"INV-2041"</span><br><span class="c">}</span></div><span class="ga-note" style="left:48px;top:500px">Illustrative payload</span>');

  var v4 = fit(600, 550, 'ga-v4',
    '<div class="cur"><span class="ga-chip">XOF</span><span class="ga-chip">GHS</span><span class="ga-chip">NGN</span><em>More on the way</em></div>' +
    '<div class="ga-code a"><span class="ga-chip ok st">Request</span><span class="c">POST /accounts</span><br><span class="c">{</span><br>&nbsp;&nbsp;<span class="k">"customer"</span>: <span class="s">"Amara Okafor"</span>,<br>&nbsp;&nbsp;<span class="k">"currency"</span>: <span class="s">"NGN"</span><br><span class="c">}</span></div>' +
    '<div class="ga-code b"><span class="ga-chip ok st">Response</span><span class="c">{</span><br>&nbsp;&nbsp;<span class="k">"account_number"</span>: <span class="s">"0123456789"</span>,<br>&nbsp;&nbsp;<span class="k">"account_name"</span>: <span class="s">"Amara Okafor"</span>,<br>&nbsp;&nbsp;<span class="k">"currency"</span>: <span class="s">"NGN"</span>,<br>&nbsp;&nbsp;<span class="k">"status"</span>: <span class="s">"active"</span><br><span class="c">}</span></div><span class="ga-note" style="left:48px;top:506px">Illustrative request</span>');

  var f1 = fit(395, 309, 'ga-f ga-f1', '<div class="ga-card"><div class="ga-lbl">Create your account</div><div class="fld"><span>Full name</span><div>Amara Okafor</div></div><div class="fld"><span>National ID</span><div>&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;</div></div><div class="go">Create account</div></div>');
  var f2 = fit(395, 309, 'ga-f ga-f2', '<div class="ga-code"><span class="c">POST /accounts</span><br><span class="c">{</span><br>&nbsp;&nbsp;<span class="k">"customer"</span>: <span class="s">"Amara Okafor"</span>,<br>&nbsp;&nbsp;<span class="k">"currency"</span>: <span class="s">"NGN"</span><br><span class="c">}</span><br><br><span class="ga-chip ok ok">201 &middot; Account created</span></div>');
  var f3 = fit(395, 309, 'ga-f ga-f3', '<div class="ga-card"><div class="hd">' + av('AO', '#f9c9ad', 40) + '<div><b>Amara Okafor</b><i>Account details</i></div><span class="ga-chip on">NGN</span></div><div class="no">Account number</div><div class="nn">0123 456 789</div><div class="nm"><span>Account name</span><b>Amara Okafor</b></div></div>');
  var f4 = fit(395, 309, 'ga-f ga-f4', '<div class="ga-card"><div class="hd"><b>Activity</b><span class="ga-chip">NGN</span></div>' +
    '<div class="rw"><span class="ic">' + inI + '</span><div><b>Received</b><i>Customer payment</i></div><span class="a in">+250,000.00</span></div>' +
    '<div class="rw"><span class="ic o">' + outI + '</span><div><b>Sent</b><i>Local payout</i></div><span class="a">-80,000.00</span></div>' +
    '<div class="rw"><span class="ic">' + inI + '</span><div><b>Received</b><i>Customer payment</i></div><span class="a in">+45,500.00</span></div></div>');

  /* ---- hero (phone only; desktop uses the header in the page) ---- */
  S.push({ bg: '#fff', html:
    '<div class="nw-b nw-hero tr-mh"><div class="nw-in">' + eb('Global Accounts') + '<h1>Give every customer a local account.</h1>' +
    '<p>Give your customers accounts in the currencies they trade in, each in their own name. Collect and pay out locally and know the moment a payment lands, all through one API.</p>' + btn('Book a Review') +
    '<div class="tr-mv">' + heroW + '</div></div></div>' });

  var row = function (flip, eyebrow, ttl, intro, pts, vis) {
    return '<div class="tr-row' + (flip ? ' tr-flip' : '') + '"><div class="tr-ct"><div class="tr-ctt">' + lab(eyebrow) + '<h3>' + ttl + '</h3><p class="tr-in">' + intro + '</p></div>' +
      '<ul>' + pts.map(function (t) { return '<li>' + chk + '<span>' + t + '</span></li>'; }).join('') + '</ul></div><div class="tr-cv">' + vis + '</div></div>';
  };
  var hr = '<hr class="tr-hr2">';

  S.push({ bg: '#fff', html:
    '<div class="nw-b"><div class="nw-in tr-s tr-cap"><div class="tr-hd">' + lab('Capabilities') + '<h2>Everything you need to give customers a local account.</h2><p>From the first sign-up to the last payment, accounts, collections, payouts and notifications run through one integration.</p></div>' +
    '<div class="tr-capw">' +
    row(0, 'Named accounts', 'An account in their name.', 'Each customer gets an account in their own name, shown inside your product as your own.', ['One account per customer, in their name.', 'Account number and name appear in your app.', 'Every payment tied to the right customer from the start.'], v1) + hr +
    row(1, 'In and out', 'Money in. Money out.', 'Customers get paid into the account and send money on from the same place.', ['Collect from anyone, in the local currency.', 'Pay out locally with a single instruction.', 'One balance and one history for both directions.'], v2) + hr +
    row(0, 'Notifications', 'Know the moment it lands.', 'Every payment sends a webhook to your system, so your product is always right.', ['A webhook on every payment.', 'A notification you can pass on to your customer.', 'No statements to refresh and no guessing.'], v3) + hr +
    row(1, 'Integration', 'One integration. Every market.', 'Accounts, payments and notifications all run through our API, in XOF, GHS and NGN today.', ['Open an account with one call.', 'Add a currency without changing how you work.', 'Matching runs on its own, with a record of every action.'], v4) +
    '</div></div></div>' });

  S.push({ bg: '#e8f0ff', html:
    '<div class="nw-b"><div class="nw-in tr-s tr-qt"><blockquote>Offering local accounts should not mean becoming a bank. Your customers get an account in their own name. You get one integration, and the markets keep opening.</blockquote><p class="tr-qa">&mdash; Multigate Global Accounts</p></div></div>' });

  var fc = function (n, ttl, body, vis) { return '<div class="tr-fc"><div class="tr-fh"><span class="tr-fn"><i></i>' + n + '</span><h3>' + ttl + '</h3><p style="line-height:22px">' + body + '</p></div><div class="tr-fv">' + vis + '</div></div>'; };
  S.push({ bg: '#fff', html:
    '<div class="nw-b"><div class="nw-in tr-s tr-flow"><div class="tr-hd">' + lab('How it works') + '<h2>From sign-up to a local account number, in four steps.</h2><p>Your customer signs up the way they do today. We handle the rest, and the account appears in your product under your brand.</p></div>' +
    '<div class="tr-fw"><div class="tr-fs" tabindex="0" aria-label="How it works">' +
    fc('01', 'Your customer signs up', 'They create an account with you, the same way they already do.', f1) +
    fc('02', 'You call our API', 'Ask for an account in the currency they need, with one request.', f2) +
    fc('03', 'Account in their name', 'Their account number and name appear in your product, under your brand.', f3) +
    fc('04', 'Money moves in and out', 'Collect locally, pay out locally, and get a webhook on every payment.', f4) +
    '</div></div></div></div>' });

  var gh = document.getElementById('ga-hero'); if (gh) gh.innerHTML = heroW;
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.tr-bk'); if (!b) return; e.preventDefault(); if (window.__pfBook) window.__pfBook(); });
  window.PF_NETWORK = { sections: S };
  window.PF_ARTICLE = {
    current: function () { return {}; },
    titleFor: function () { document.title = 'Global Accounts | Multigate'; },
    html: function () { return S.map(function (s) { return '<section class="nw-s" style="background:' + s.bg + '"' + (s.id ? ' id="' + s.id + '"' : '') + '>' + s.html + '</section>'; }).join(''); }
  };
})();
