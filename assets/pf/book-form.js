/* Book a review form: chips, validation and a confirmation. Nothing is sent anywhere yet. */
(function () {
  'use strict';
  var form = document.querySelector('.bk-card');
  if (!form) return;
  var $$ = function (s) { return [].slice.call(form.querySelectorAll(s)); };
  $$('.chip').forEach(function (c) {
    c.addEventListener('click', function () { c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); });
  });
  var err = form.querySelector('.err');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = 0;
    $$('input[required],select[required]').forEach(function (i) {
      var ok = i.checkValidity() && String(i.value).trim() !== '';
      i.parentNode.classList.toggle('bad', !ok); if (i.parentNode.classList.contains('sl')) i.parentNode.parentNode.classList.toggle('bad', !ok);
      if (!ok) bad++;
    });
    err.hidden = !bad;
    if (bad) { var f = form.querySelector('.bad input,.bad select'); if (f) f.focus(); return; }
    form.classList.add('done');
    form.querySelector('.bk-ok').hidden = false;
  });
  $$('input,select').forEach(function (i) {
    i.addEventListener('input', function () { var w = i.closest('.f'); if (w) w.classList.remove('bad'); var sl = i.closest('.sl'); if (sl) sl.classList.remove('bad'); });
  });
})();
