/* User flow: step 0 shows the four steps; steps 1–4 show one screen large with the others listed. */
(function () {
  'use strict';
  function render(slide, step) {
    slide.setAttribute('data-step', step);
    slide.querySelectorAll('.fl-focus').forEach(function (f) { f.classList.toggle('is-on', +f.getAttribute('data-step') === step); });
    slide.querySelectorAll('.fl-rail li').forEach(function (l) { l.classList.toggle('is-on', +l.getAttribute('data-step') === step); });
    if (!slide.__wired) {
      slide.__wired = 1;
      slide.addEventListener('click', function (ev) {
        var t = ev.target.closest('[data-step]'); if (!t || t === slide) return;
        var page = +slide.getAttribute('data-page') - 1, s = +t.getAttribute('data-step');
        window.Iyas.go(page, window.Iyas.current.step === s ? 0 : s);
      });
    }
  }
  window.Iyas.register('flow', { steps: 5, render: render });
})();
