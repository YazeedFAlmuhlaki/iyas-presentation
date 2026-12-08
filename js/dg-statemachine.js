/* GenerationJob state machine (report Figure 19), arrangement from the original deck slide.
   State 0: full diagram. States 1–3: one scenario highlighted; all states and transitions stay visible. */
(function () {
  'use strict';
  var D = window.DG;
  var S = {
    Configured: [244, 338, 249, 80], Running: [603, 338, 250, 80], Completed: [1060, 338, 266, 80], Exported: [1451, 338, 250, 80],
    Failed: [503, 595, 249, 80, 'r'], Cancelled: [836, 595, 250, 80, 'r'], Purged: [1168, 754, 316, 103]
  };
  var RUST = '#a3301a';
  var T = [
    { id: 'init', p: [[192, 378], [244, 378]], tip: [244, 378], dir: 'right' },
    { id: 'start', p: [[494, 378], [603, 378]], tip: [603, 378], dir: 'right', lab: [['start', 516, 346, '#5b564f']] },
    { id: 'pass', p: [[853, 378], [1060, 378]], tip: [1060, 378], dir: 'right', lab: [['every rule passes', 873, 346, '#3a3835']] },
    { id: 'export', p: [[1326, 378], [1451, 378]], tip: [1451, 378], dir: 'right', lab: [['first export', 1337, 346, '#3a3835']] },
    { id: 'fail', p: [[660, 418], [660, 595]], tip: [660, 595], dir: 'down', c: RUST, lab: [['time budget exceeded', 640, 487, RUST, 'end'], ['or rules unsatisfiable', 640, 511, RUST, 'end']] },
    { id: 'cancel', p: [[793, 418], [793, 498], [926, 498], [926, 595]], tip: [926, 595], dir: 'down', c: RUST, lab: [['user stops / session ends', 813, 466, RUST]] },
    { id: 'failPurge', p: [[627, 675], [627, 806], [1168, 806]], tip: [1168, 806], dir: 'right', lab: [['session ends', 980, 774, '#5b564f']] },
    { id: 'cancelPurge', p: [[960, 675], [960, 806], [1168, 806]], tip: [1168, 806], dir: 'right' },
    { id: 'completePurge', p: [[1193, 418], [1193, 720], [1293, 720], [1293, 754]], tip: [1293, 754], dir: 'down' },
    { id: 'exportPurge', p: [[1575, 418], [1575, 720], [1392, 720], [1392, 754]], tip: [1392, 754], dir: 'down', lab: [['session ends', 1414, 688, '#5b564f']] },
    { id: 'end', p: [[1484, 806], [1677, 806]], tip: [1677, 806], dir: 'right', lab: [['account deleted', 1499, 774, '#5b564f']] }
  ];
  var SCEN = [
    null,
    { name: 'Completed', states: ['Configured', 'Running', 'Completed', 'Exported', 'Purged'], tr: ['init', 'start', 'pass', 'export', 'exportPurge', 'end'],
      text: 'Every rule passes: the job is Completed, Exported at its first export, then Purged at session end. Its metadata is kept.' },
    { name: 'Failed', states: ['Configured', 'Running', 'Failed', 'Purged'], tr: ['init', 'start', 'fail', 'failPurge', 'end'],
      text: 'The time budget is exceeded or the rules cannot all hold: the job ends Failed, with no generated dataset.' },
    { name: 'Cancelled', states: ['Configured', 'Running', 'Cancelled', 'Purged'], tr: ['init', 'start', 'cancel', 'cancelPurge', 'end'],
      text: 'The user stops the job, or the session ends while it runs: the job is Cancelled and the rows built so far are deleted.' }
  ];
  function build(slide) {
    var svg = slide.querySelector('svg.sm');
    var gT = D.el('g', {}, svg), gS = D.el('g', {}, svg);
    D.el('circle', { cx: 178, cy: 378, r: 13, fill: '#161514', class: 'sm-node', 'data-s': 'init' }, gS);
    var fin = D.el('g', { class: 'sm-node', 'data-s': 'final' }, gS);
    D.el('circle', { cx: 1692, cy: 806, r: 14.5, fill: '#fdfcfa', stroke: '#161514', 'stroke-width': 1.33 }, fin);
    D.el('circle', { cx: 1692, cy: 806, r: 8.5, fill: '#161514' }, fin);
    T.forEach(function (t) {
      var g = D.el('g', { class: 'sm-tr', 'data-t': t.id }, gT);
      D.line(g, t.p, { stroke: t.c || '#161514' });
      D.head(g, t.tip, t.dir, { filled: true, len: 14, wid: 12, stroke: t.c || '#161514' });
      (t.lab || []).forEach(function (l) { D.text(g, l[1], l[2], 19, l[0], { fill: l[3], anchor: l[4] || null }); });
    });
    Object.keys(S).forEach(function (n) {
      var r = S[n], g = D.el('g', { class: 'sm-node', 'data-s': n }, gS);
      D.el('rect', { x: r[0], y: r[1], width: r[2], height: r[3], rx: 16, fill: '#ffffff', stroke: r[4] ? RUST : (n === 'Purged' ? '#161514' : '#3a3835'), 'stroke-width': 1.33, class: 'sm-box' }, g);
      if (n === 'Purged') { D.text(g, r[0] + r[2] / 2, 785, 23, n, { anchor: 'middle', w: 700 }); D.text(g, r[0] + r[2] / 2, 812, 18, 'metadata kept', { anchor: 'middle', fill: '#5b564f' }); }
      else D.text(g, r[0] + r[2] / 2, r[1] + 30, 23, n, { anchor: 'middle', w: 700 });
    });
  }
  function render(slide, step) {
    var svg = slide.querySelector('svg.sm');
    if (!svg.firstChild) build(slide);
    var sc = SCEN[step];
    svg.classList.toggle('has-focus', !!sc);
    svg.querySelectorAll('.sm-node').forEach(function (n) { var s = n.getAttribute('data-s'); n.classList.toggle('is-on', !!sc && (sc.states.indexOf(s) >= 0 || s === 'init' || s === 'final')); });
    svg.querySelectorAll('.sm-tr').forEach(function (t) { t.classList.toggle('is-on', !!sc && sc.tr.indexOf(t.getAttribute('data-t')) >= 0); });
    var cap = slide.querySelector('.sm-scen');
    cap.innerHTML = sc ? '<b>' + sc.name + '</b>' + sc.text : '';
  }
  window.Iyas.register('statemachine', { steps: SCEN.length, render: render });
})();
