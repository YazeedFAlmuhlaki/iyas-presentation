/* Iyas deck runtime: scaling, navigation, deterministic step states, notes, reduced motion.
   No network access, no modules, no fetch — works from file://. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var ctrls = {};
  var slides = [], cur = 0, step = 0, hashT;

  var Iyas = window.Iyas = {
    register: function (name, ctrl) { ctrls[name] = ctrl; },
    go: function (i, s) { show(i, s); },
    get current() { return { page: cur + 1, step: step, steps: stepsOf(cur) }; },
    reduced: function () { return document.documentElement.classList.contains('reduce-motion') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  };

  function ctrlOf(i) { var n = slides[i] && slides[i].getAttribute('data-ctrl'); return n ? ctrls[n] : null; }
  function stepsOf(i) { var c = ctrlOf(i); if (!c) return 1; return typeof c.steps === 'function' ? c.steps(slides[i]) : (c.steps || 1); }

  function fit() {
    var deck = document.getElementById('deck');
    var w = window.innerWidth, h = window.innerHeight;
    var s = Math.min(w / 1920, h / 1080);
    deck.style.transform = 'translate(' + Math.round((w - 1920 * s) / 2) + 'px,' + Math.round((h - 1080 * s) / 2) + 'px) scale(' + s + ')';
  }

  function show(i, s) {
    i = Math.max(0, Math.min(slides.length - 1, i | 0));
    var n = stepsOf(i);
    s = s === 'last' ? n - 1 : Math.max(0, Math.min(n - 1, s | 0));
    var prev = cur;
    if (prev !== i && slides[prev]) slides[prev].classList.remove('is-current');
    if (prev !== i && slides[prev]) slides[prev].querySelectorAll('video').forEach(function (v) { v.pause(); });
    slides[i].classList.add('is-current');
    cur = i; step = s;
    var c = ctrlOf(i);
    if (c && c.render) c.render(slides[i], s, { entering: prev !== i });
    var h = '#' + (i + 1) + (n > 1 ? '.' + s : '');
    // deep link kept in the address bar; debounced, because Safari/WebKit refuses more than 100 updates per 10 s
    clearTimeout(hashT);
    var was = location.hash;
    hashT = setTimeout(function () {
      // skip if the address changed meanwhile (a typed or linked hash is handled by its own hashchange)
      if (location.hash !== h && location.hash === was) { try { history.replaceState(null, '', h); } catch (e) { /* throttled: keep presenting */ } }
    }, 120);
    document.getElementById('nav-count').textContent = (i + 1) + ' / ' + slides.length;
    renderNotes();
  }
  // a controller may take over next/prev while it shows an alternative view of its slide (ctrl.nav returns true)
  function navHook(dir) { var c = ctrlOf(cur); return !!(c && c.nav && c.nav(slides[cur], dir)); }
  function next() { if (navHook(1)) return; if (step < stepsOf(cur) - 1) show(cur, step + 1); else if (cur < slides.length - 1) show(cur + 1, 0); }
  function prev() { if (navHook(-1)) return; if (step > 0) show(cur, step - 1); else if (cur > 0) show(cur - 1, 'last'); }

  function renderNotes() {
    var panel = document.getElementById('notes-panel');
    if (panel.hidden) return;
    var n = slides[cur].querySelector('.notes');
    document.getElementById('notes-body').innerHTML = '<h4>Slide ' + (cur + 1) + ' — ' + (slides[cur].getAttribute('data-title') || '') +
      '</h4>' + (n ? n.innerHTML : '<p>No notes for this slide.</p>');
  }

  function fromHash() {
    var m = /^#(\d+)(?:\.(\d+))?$/.exec(location.hash);
    if (m) show(parseInt(m[1], 10) - 1, m[2] ? parseInt(m[2], 10) : 0); else show(0, 0);
  }

  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    // keys meant for the video player (or any focused control) never move the presentation
    var tg = e.target;
    if (tg && tg.closest && tg.closest('video, audio, input, textarea, select, [data-no-nav]')) return;
    var k = e.key;
    // slide-specific keys (e.g. E / Esc for the sequence-diagram example) take precedence when the controller handles them
    var c = ctrlOf(cur);
    if (c && c.key && c.key(slides[cur], k, e)) { e.preventDefault(); return; }
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'Enter' || k === 'ArrowDown') { e.preventDefault(); next(); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace' || k === 'ArrowUp') { e.preventDefault(); prev(); }
    else if (k === 'Escape') { if (step > 0) { e.preventDefault(); show(cur, 0); } }
    else if (k === 'Home') { e.preventDefault(); show(0, 0); }
    else if (k === 'End') { e.preventDefault(); show(slides.length - 1, 0); }
    else if (k === 'n' || k === 'N') { var p = document.getElementById('notes-panel'); p.hidden = !p.hidden; renderNotes(); }
    else if (k === 'm' || k === 'M') { document.documentElement.classList.toggle('reduce-motion'); show(cur, step); }
    else if (k === 'f' || k === 'F') {
      if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
    }
  });

  var hideT;
  document.addEventListener('mousemove', function () {
    document.body.classList.add('show-nav'); clearTimeout(hideT);
    hideT = setTimeout(function () { document.body.classList.remove('show-nav'); }, 1800);
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-nav]');
    if (b) { if (b.getAttribute('data-nav') === 'next') next(); else prev(); }
  });
  var tx = null;
  document.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) { if (dx < 0) next(); else prev(); }
  });

  window.addEventListener('resize', fit);
  window.addEventListener('hashchange', fromHash);
  document.addEventListener('DOMContentLoaded', function () {
    slides = Array.prototype.slice.call(document.querySelectorAll('#deck > .slide'));
    Object.keys(ctrls).forEach(function (k) { if (ctrls[k].init) document.querySelectorAll('.slide[data-ctrl="' + k + '"]').forEach(function (el) { ctrls[k].init(el); }); });
    fit(); fromHash();
    document.documentElement.classList.add('ready');
  });
})();
