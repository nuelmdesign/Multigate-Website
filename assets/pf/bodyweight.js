/* Body copy is Regular (400), never Medium. Paragraph-length text only; buttons, labels, names, nav and headings keep their weight. */
(function () {
  var st = document.createElement('style');
  st.textContent = '.mg-body{font-weight:400 !important}' +
    '.mg-eb{font-size:12px !important}' +
    '.mg-h54{font-size:54px !important;letter-spacing:-.74px !important}p.mg-h54{line-height:58px !important}' +
    '.mg-b16{font-size:16px !important;line-height:24px !important;letter-spacing:0 !important}';
  document.head.appendChild(st);
  var T = 0;
  function tag(root) {
    (root || document).querySelectorAll('p, li').forEach(function (e) {
      if (e.classList.contains('mg-body') || e.closest('#pf-nav, nav, button, h1, h2, h3, h4, h5, h6, script, style, [data-own-type]')) return;
      var t = (e.textContent || '').trim();
      if (t.length < 40) return;
      var c = getComputedStyle(e), fs = parseFloat(c.fontSize);
      if (fs >= 24 || /mono/i.test(c.fontFamily)) return;
      e.classList.add('mg-body');
    });
  }
  /* type scale: eyebrow 12px, hero headline 54/58 at -0.74px, body 16/24 at 0 */
  function scale(root) {
    if (innerWidth >= 768) (root || document).querySelectorAll('#header h1, #header p').forEach(function (e) {
      if (e.closest('#ab-nav, #pf-nav') || e.closest('[data-own-type]')) return;
      var c = getComputedStyle(e), fs = parseFloat(c.fontSize);
      if (/PT Serif/i.test(c.fontFamily) && fs >= 40 && fs <= 60) {
        e.classList.add('mg-h54'); e.style.setProperty('line-height', '58px', 'important'); e.style.setProperty('font-size', '54px', 'important'); e.style.setProperty('letter-spacing', '-.74px', 'important');
      }
    });
    (root || document).querySelectorAll('body *').forEach(function (e) {
      if (e.children.length > 2 || e.closest('script, style, svg, #pf-nav, [data-own-type]')) return;
      var t = (e.textContent || '').trim(); if (t.length < 4) return;
      var c = getComputedStyle(e), fs = parseFloat(c.fontSize), ff = c.fontFamily;
      if (/mono/i.test(ff)) { if (fs >= 13 && fs <= 15 && !e.classList.contains('mg-eb')) e.classList.add('mg-eb'); return; }
      if (/PT Serif/i.test(ff) && e.tagName !== 'SPAN' && Math.abs(fs - 54) < .6) { e.classList.add('mg-h54'); return; }
      if (e.classList.contains('mg-body') && /DM Sans|Inter/i.test(ff) && fs >= 15.5 && fs <= 18.5) e.classList.add('mg-b16');
    });
  }
  function run() { T = 0; tag(document); scale(document); }
  function queue() { if (!T) T = setTimeout(run, 150); }
  run();
  addEventListener('load', run);
  new MutationObserver(queue).observe(document.body, { childList: true, subtree: true });
})();
