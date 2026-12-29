/* Region selector: a globe button in the navigation (desktop bar and phone bar) opens the "Select Region/Country" card. */
(function () {
  'use strict';
  var GLOBE = 'assets/pf/region/globe.svg', CLOSE = 'assets/pf/region/close.svg', NG = 'assets/pf/region/ng.svg';
  var REGIONS = [{ id: 'global', name: 'Global', flag: GLOBE }, { id: 'nigeria', name: 'Nigeria', flag: NG }];
  var cur = 'global';
  try { cur = localStorage.getItem('pf-region') || 'global'; } catch (e) {}
  if (!REGIONS.some(function (r) { return r.id === cur; })) cur = 'global';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var chev = '<svg class="rg-ch" width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M10 10.879L13.7125 7.1665L14.773 8.227L10 13L5.227 8.227L6.2875 7.1665L10 10.879Z"/></svg>';

  var css = document.createElement('style');
  css.textContent =
    '.rg-btn{display:inline-flex;align-items:center;gap:4px;flex:none;margin:0 0 0 12px;padding:4px;border-radius:200px;border:0;background:none;color:#041431;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#pf-nav.dark .rg-btn,.pm-dark .rg-btn{color:#eff0f2}' +
    '.rg-ic{position:relative;display:block;box-sizing:border-box;width:24px;height:24px;padding:1.5px;border-radius:12px;background:rgba(255,255,255,.82);box-shadow:0 0 0 1px rgba(4,20,49,.12);overflow:hidden;transition:box-shadow .3s ease,transform .45s cubic-bezier(.2,.7,.2,1)}' +
    '#pf-nav.dark .rg-ic,.pm-dark .rg-ic{box-shadow:none}' +
    '.rg-ic img{filter:none!important;opacity:1!important;display:block;width:21px;height:21px;object-fit:contain;transition:transform .8s cubic-bezier(.2,.7,.2,1)}' +
    '.rg-btn:hover .rg-ic{transform:scale(1.08)}.rg-btn:hover .rg-ic img{transform:rotate(18deg)}' +
    '.rg-btn:active .rg-ic{transform:scale(.94)}' +
    '.rg-ch{transition:transform .35s cubic-bezier(.2,.7,.2,1)}.rg-btn[aria-expanded="true"] .rg-ch{transform:rotate(180deg)}' +
    '.rg-btn:focus-visible{outline:2px solid #1362f5;outline-offset:3px;border-radius:999px}' +
    '#pf-region{position:fixed;z-index:2147483000;width:400px;max-width:calc(100vw - 24px);box-sizing:border-box;padding:12px;border-radius:12px;background:#fff;box-shadow:0 40px 96px -8px #585c5f33,0 0 0 1px rgba(4,20,49,.04);opacity:0;visibility:hidden;transform:translateY(-8px) scale(.98);transform-origin:calc(100% - 28px) 0;transition:opacity .25s ease,transform .4s cubic-bezier(.2,.7,.2,1),visibility 0s .4s;font-family:"DM Sans",sans-serif}' +
    '#pf-region.open{opacity:1;visibility:visible;transform:none;transition:opacity .25s ease,transform .4s cubic-bezier(.2,.7,.2,1),visibility 0s}' +
    '#pf-region .rg-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px}' +
    '#pf-region .rg-t{margin:0;font:500 14px/22px "DM Sans",sans-serif;letter-spacing:-.005em;color:#232426d1}' +
    '#pf-region .rg-x{display:grid;place-items:center;width:28px;height:28px;margin:-4px -4px -4px 0;padding:0;border:0;border-radius:8px;background:none;cursor:pointer;transition:background-color .2s ease}' +
    '#pf-region .rg-x:hover{background:#f1f2f4}#pf-region .rg-x img{width:20px;height:20px;display:block}' +
    '#pf-region .rg-l{display:flex;flex-direction:column;gap:4px;margin:0;padding:0;list-style:none}' +
    '#pf-region .rg-i{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;padding:10px;border:0;border-radius:12px;background:#fff;cursor:pointer;text-align:left;font:400 14px/normal "DM Sans",sans-serif;letter-spacing:-.02em;color:#041431;transition:background-color .25s ease}' +
    '#pf-region .rg-i img{width:20px;height:20px;display:block;border-radius:50%;flex:none}' +
    '#pf-region .rg-i:hover{background:#f4f7fe}' +
    '#pf-region .rg-i.on{background:#e8f0ff;color:#1362f5;font-weight:500}' +
    '#pf-region .rg-i:focus-visible{outline:2px solid #1362f5;outline-offset:-2px}' +
    '@media (max-width:767px){#pf-region{left:12px!important;right:12px!important;width:auto;max-width:none;transform-origin:50% 0}.rg-btn{margin:0;padding:2px}.rg-ch{display:none}}';
  document.head.appendChild(css);

  var pop = document.createElement('div');
  pop.id = 'pf-region'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Select Region/Country');
  pop.innerHTML = '<div class="rg-h"><p class="rg-t">Select Region/Country</p><button class="rg-x" type="button" aria-label="Close"><img src="' + CLOSE + '" alt=""></button></div><ul class="rg-l">' +
    REGIONS.map(function (r) { return '<li><button class="rg-i" type="button" data-r="' + r.id + '"><img src="' + r.flag + '" alt="">' + r.name + '</button></li>'; }).join('') + '</ul>';
  document.body.appendChild(pop);

  var btns = [];
  function flag() { return REGIONS.filter(function (r) { return r.id === cur; })[0].flag; }
  function paint() {
    btns.forEach(function (b) { var im = b.querySelector('.rg-ic img'); if (im) im.src = flag(); });
    [].forEach.call(pop.querySelectorAll('.rg-i'), function (i) { i.classList.toggle('on', i.getAttribute('data-r') === cur); i.setAttribute('aria-pressed', String(i.getAttribute('data-r') === cur)); });
  }
  function place(b) {
    var r = b.getBoundingClientRect(), w = pop.offsetWidth, vw = document.documentElement.clientWidth;
    pop.style.top = (r.bottom + 10) + 'px';
    if (vw < 768) { pop.style.left = ''; pop.style.right = ''; return; }
    pop.style.left = Math.max(12, Math.min(r.right - w + 6, vw - w - 12)) + 'px';
  }
  var openBtn = null;
  function open(b) {
    if (window.__pfCloseMenu) window.__pfCloseMenu();
    var sheet = document.getElementById('pm-sheet'); if (sheet && sheet.classList.contains('open')) { var bg = document.querySelector('#pm-nav .pm-burger'); if (bg) bg.click(); }
    openBtn = b; place(b); pop.classList.add('open'); btns.forEach(function (x) { x.setAttribute('aria-expanded', String(x === b)); });
  }
  function close() { pop.classList.remove('open'); btns.forEach(function (x) { x.setAttribute('aria-expanded', 'false'); }); openBtn = null; }
  function toggle(b) { if (pop.classList.contains('open')) { var same = openBtn === b; close(); if (same) return; } open(b); }

  pop.addEventListener('click', function (e) {
    var it = e.target.closest('.rg-i');
    if (it) { cur = it.getAttribute('data-r'); try { localStorage.setItem('pf-region', cur); } catch (x) {} paint(); setTimeout(close, 220); return; }
    if (e.target.closest('.rg-x')) { var b = openBtn; close(); if (b) b.focus(); }
  });
  document.addEventListener('pointerdown', function (e) { if (pop.classList.contains('open') && !pop.contains(e.target) && !e.target.closest('.rg-btn')) close(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && pop.classList.contains('open')) { var b = openBtn; close(); if (b) b.focus(); } });
  addEventListener('resize', function () { if (openBtn) place(openBtn); });
  addEventListener('scroll', function () { if (openBtn) place(openBtn); }, { passive: true });

  function make(withChevron) {
    var b = document.createElement('button');
    b.className = 'rg-btn'; b.type = 'button'; b.setAttribute('aria-label', 'Select region or country'); b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false');
    b.innerHTML = '<span class="rg-ic"><img src="' + flag() + '" alt=""></span>' + (withChevron ? chev : '');
    b.addEventListener('click', function () { toggle(b); });
    btns.push(b); return b;
  }
  /* the bars are built by each page's script, a moment after load: attach as soon as they exist */
  var tries = 0;
  (function attach() {
    var desk = document.querySelector('#pf-nav .pf-navin > div > div:last-child');
    var ph = document.querySelector('#pm-nav .pm-right');
    var ok = true;
    if (desk && !desk.querySelector('.rg-btn')) desk.appendChild(make(true));
    if (ph && !ph.querySelector('.rg-btn')) { var bg = ph.querySelector('.pm-burger'); ph.insertBefore(make(false), bg || null); }
    if (!desk && !ph) ok = false;
    if (!ok && ++tries < 60) setTimeout(attach, 150);
    else if (tries < 12) { tries++; setTimeout(attach, 400); }
  })();
  paint();
})();
