/* Body copy is Regular (400), never Medium. Paragraph-length text only; buttons, labels, names, nav and headings keep their weight. */
(function () {
  var st = document.createElement('style');
  st.textContent = '.mg-body{font-weight:400 !important}';
  document.head.appendChild(st);
  var T = 0;
  function tag(root) {
    (root || document).querySelectorAll('p, li').forEach(function (e) {
      if (e.classList.contains('mg-body') || e.closest('#pf-nav, nav, button, h1, h2, h3, h4, h5, h6, script, style')) return;
      var t = (e.textContent || '').trim();
      if (t.length < 40) return;
      var c = getComputedStyle(e), fs = parseFloat(c.fontSize);
      if (fs >= 24 || /mono/i.test(c.fontFamily)) return;
      e.classList.add('mg-body');
    });
  }
  function run() { T = 0; tag(document); }
  function queue() { if (!T) T = setTimeout(run, 150); }
  run();
  addEventListener('load', run);
  new MutationObserver(queue).observe(document.body, { childList: true, subtree: true });
})();
