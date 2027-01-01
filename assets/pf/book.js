/* Every "Book a Review" / "Book a Treasury Review" / "Book a Demo" / "Contact Sales" button opens the review page. */
(function () {
  'use strict';
  var RE = /^\s*(book a (treasury )?(review|demo)|contact sales)\s*$/i;
  var URL = 'book-a-review.html';
  var SIGNIN = 'https://multigate.app/auth/login';
  var SRE = /^\s*sign in\s*$/i;
  function label(n) { var r = n.querySelector('.rl-a'); return ((r || n).textContent || '').replace(/\s+/g, ' '); }
  function match(el) {
    /* the button may be a link, a button or a styled div: walk up until the label matches */
    for (var n = el, i = 0; n && n !== document.body && i < 8; n = n.parentElement, i++) {
      if (n.nodeType === 1 && RE.test(label(n))) return n;
    }
    return null;
  }
  function matchSign(el) {
    for (var n = el, i = 0; n && n !== document.body && i < 6; n = n.parentElement, i++) {
      if (n.nodeType === 1 && SRE.test(label(n))) return n;
    }
    return null;
  }
  window.addEventListener('click', function (e) {
    var s = matchSign(e.target);
    if (!s) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    window.open(SIGNIN, '_blank', 'noopener');
  }, true);
  window.addEventListener('click', function (e) {
    if (/book-a-review/.test(location.pathname)) return;
    var t = match(e.target);
    if (!t) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); /* the old pop-up form must not open */
    location.href = URL;
  }, true);
  /* real hrefs too, so middle-click and long-press work */
  function tag() {
    [].slice.call(document.querySelectorAll('a')).forEach(function (a) {
      if (SRE.test(label(a))) { a.setAttribute('href', SIGNIN); a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); return; }
      if (/book-a-review/.test(location.pathname)) return;
      if (RE.test(label(a)) && (!a.getAttribute('href') || a.getAttribute('href') === '#')) a.setAttribute('href', URL);
    });
  }
  tag(); setTimeout(tag, 400); setTimeout(tag, 1500);
})();
