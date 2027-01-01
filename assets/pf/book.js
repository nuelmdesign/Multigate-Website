/* Every "Book a Review" / "Book a Treasury Review" / "Book a Demo" / "Contact Sales" button opens the review page. */
(function () {
  'use strict';
  var RE = /^\s*(book a (treasury )?(review|demo)|contact sales)\s*$/i;
  var URL = 'book-a-review.html';
  if (/book-a-review/.test(location.pathname)) return;
  function label(n) { var r = n.querySelector('.rl-a'); return ((r || n).textContent || '').replace(/\s+/g, ' '); }
  function match(el) {
    var t = el.closest && el.closest('a,button');
    if (!t) return null;
    return RE.test(label(t)) ? t : null;
  }
  window.addEventListener('click', function (e) {
    var t = match(e.target);
    if (!t) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); /* the old pop-up form must not open */
    location.href = URL;
  }, true);
  /* real hrefs too, so middle-click and long-press work */
  function tag() {
    [].slice.call(document.querySelectorAll('a')).forEach(function (a) {
      if (RE.test(label(a)) && (!a.getAttribute('href') || a.getAttribute('href') === '#')) a.setAttribute('href', URL);
    });
  }
  tag(); setTimeout(tag, 400); setTimeout(tag, 1500);
})();
