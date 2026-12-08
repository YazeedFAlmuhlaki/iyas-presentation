/* Technical architecture (report Figure 10) as a guided walkthrough by progressive highlighting.
   The diagram is drawn as vectors from Figure 10; nothing moves.
   Step 0 = complete view; steps 1–5 = guided stages; step 6 = complete view again with a summary. */
(function () {
  'use strict';
  // stage membership of the diagram's paths, by drawing order
  function range(a, b) { var r = []; for (var i = a; i <= b; i++) r.push(i); return r; }
  var PATHS = {
    1: [].concat(range(0, 5), [73, 74], range(36, 38)),
    2: [].concat(range(6, 11), range(75, 78), range(36, 47)),
    3: [].concat(range(79, 89), range(42, 47)),
    4: [].concat(range(90, 102), range(51, 53), [79], range(64, 66)),
    5: [].concat(range(12, 35), range(103, 108), range(48, 50), range(54, 72))
  };
  // label regions (x, y, w, h) → stage, for the diagram's text
  var REGIONS = [
    [128, 418, 262, 200, 1], [500, 334, 300, 78, 2], [880, 334, 300, 78, 2], [440, 296, 300, 30, 2],
    [470, 452, 970, 180, 3], [470, 676, 690, 232, 4], [1200, 720, 220, 150, 5], [1532, 648, 260, 202, 5],
    [1532, 308, 260, 116, 5], [128, 638, 262, 128, 5], [128, 796, 262, 120, 5], [1520, 860, 120, 30, 5]
  ];
  var STAGES = [
    null,
    { t: 'User and Web UI', x: 'Requests start in the desktop browser. The Web UI (React, TypeScript) calls only the application layer.' },
    { t: 'Application layer and JobRunner', x: 'FastAPI checks each request and passes it to Siraj, or to the JobRunner for long jobs.' },
    { t: 'Siraj', x: 'Reads schemas and profiles a sample, proposing rules from both; generates data, writes the report, exports CSV and SQL.' },
    { t: 'Asas', x: 'Below Siraj: the CatalogueStore holds three rule layers; the RuleEvaluator checks rules, the Validator finished data.' },
    { t: 'Storage and external', x: 'PostgreSQL keeps accounts, rules, jobs and reports; session storage is emptied at session end. External services stay outside.' },
    { t: 'Complete architecture', x: 'Browser; application server with Siraj above Asas; data layer. External services stay outside.' }
  ];
  function tag(svg) {
    var paths = svg.querySelectorAll('path');
    Object.keys(PATHS).forEach(function (s) { PATHS[s].forEach(function (i) { if (paths[i]) paths[i].classList.add('ar-s' + s); }); });
    svg.querySelectorAll('text').forEach(function (t) {
      var x = +t.getAttribute('x'), y = +t.getAttribute('y') - 10;
      REGIONS.forEach(function (r) { if (x >= r[0] - 4 && x <= r[0] + r[2] && y >= r[1] - 4 && y <= r[1] + r[3]) t.classList.add('ar-s' + r[4]); });
    });
  }
  function render(slide, step) {
    var svg = slide.querySelector('svg.ar');
    if (!svg.__tagged) {
      tag(svg); svg.__tagged = 1;
      svg.addEventListener('click', function (ev) {
        var page = +slide.getAttribute('data-page') - 1;
        var el = ev.target.closest('[class*="ar-s"]');
        var m = el && /ar-s(\d)/.exec(el.getAttribute('class'));
        window.Iyas.go(page, m ? +m[1] : 0);
      });
    }
    var focus = step >= 1 && step <= 5 ? step : 0;
    svg.setAttribute('data-stage', focus);
    var st = STAGES[step];
    var cap = slide.querySelector('.ar-cap');
    cap.classList.toggle('is-on', !!st);
    cap.querySelector('b').textContent = st ? (step <= 5 ? step + ' · ' : '') + st.t : '';
    cap.querySelector('span').textContent = st ? st.x : '';
  }
  window.Iyas.register('arch', { steps: 7, render: render });
})();
