/* Multigate Treasury Management System page content (Figma 192:8806). Shared by the desktop (network.js) and phone (network-mobile.js) builds.
   PF_NETWORK / PF_ARTICLE keep the shape the Network page scripts expect. */
(function () {
  'use strict';
  var eb = function (t) { return '<div class="nw-eb">' + t + '</div>'; };
  var btn = function (t) { return '<a href="#" class="tr-btn tr-bk"><p>' + t + '</p><i></i></a>'; };
  var item = function (img, ttl, body) { return '<div class="tr-it"><div class="tr-im"><img src="' + img + '" alt=""></div><div class="tr-tx"><h3>' + ttl + '</h3><p>' + body + '</p></div></div>'; };
  var S = [];
  /* 1 hero (phone only; desktop uses the header section in the page) */
  S.push({ bg: '#fff', html:
    '<div class="nw-b nw-hero tr-mh"><div class="nw-in">' + eb('Solutions') + '<h1>Treasury Management System</h1>' +
    '<p>Manage bank accounts, payments, liquidity, and supplier finance in one place with Treasury &amp; Trade OS.</p>' + btn('Book a Treasury Review') +
    '<div class="tr-mv"><img src="assets/pf/tr/hero.png" alt=""></div></div></div>' });
  /* 2 one operating system: four capabilities */
  S.push({ bg: '#fff', id: 'os', html:
    '<div class="nw-b"><div class="nw-in tr-s"><div class="tr-hd"><h2>One operating system for connected banking, finance, and trade workflows.</h2>' +
    '<p>The OS is where treasury runs. Payments &amp; FX and Payables Financing run on it, through participating banks, payment providers and Financiers.</p></div>' +
    '<div class="tr-rows">' +
    item('assets/pf/tr/r1.png', 'Multi-Bank Connectivity', 'Connect multiple banks in one place to view balances and statements, and manage payments with greater efficiency and control.') +
    item('assets/pf/tr/r2.png', 'SWIFT for Corporates (MT Messages)', 'Connect with banks via secure SWIFT MT messaging to automate account management and reconciliation.') +
    item('assets/pf/tr/r3.png', 'Cash &amp; Liquidity Management', 'Track real-time cash flows across accounts, optimise liquidity, and make informed decisions with confidence.') +
    item('assets/pf/tr/r4.png', 'FX Solutions', 'Manage currency risk with competitive rates, instant conversions, and simpler global transactions.') +
    '</div></div></div>' });
  /* 3 turn treasury into a strategic partner: three outcomes */
  var gc = function (img, ttl, body) { return '<div class="tr-gc"><div class="tr-gi"><img src="' + img + '" alt=""></div><div class="tr-gt"><h3>' + ttl + '</h3><p>' + body + '</p></div></div>'; };
  S.push({ bg: '#fff', html:
    '<div class="nw-b"><div class="nw-in tr-s tr-s3"><div class="tr-hd tr-hd3"><h2>Turn treasury into a strategic partner.</h2></div>' +
    '<div class="tr-g3">' +
    gc('assets/pf/tr/g1.png', 'Gain 100% cash visibility.', 'Empower your treasury with real-time cash visibility. Instantly monitor cash positions, transactions, and liquidity to drive informed decisions on liquidity management, forecasting, and investments.') +
    gc('assets/pf/tr/g2.png', 'Automate treasury processes.', 'Eliminate manual processes by automating routine tasks like payments, reconciliation, and reporting to boost efficiency, minimize errors, and empower treasury staff for strategic initiatives.') +
    gc('assets/pf/tr/g3.png', 'Simplify data integration &amp; connectivity.', 'Easily connect source systems and other technologies with standard connectivity to over 10,000 banks, ERPs, payments, and treasury systems.') +
    '</div>' + '<div class="tr-more">' + '<a href="#" class="tr-btn tr-bk"><p>Learn more</p><i></i></a></div></div></div>' });
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.tr-bk'); if (!b) return; e.preventDefault(); if (window.__pfBook) window.__pfBook(); });
  window.PF_NETWORK = { sections: S };
  window.PF_ARTICLE = {
    current: function () { return {}; },
    titleFor: function () { document.title = 'Treasury Management System | Multigate'; },
    html: function () { return S.map(function (s) { return '<section class="nw-s" style="background:' + s.bg + '"' + (s.id ? ' id="' + s.id + '"' : '') + '>' + s.html + '</section>'; }).join(''); }
  };
})();
