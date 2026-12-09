/* UC-10 sequence diagram (report Figure 7), split as in the original deck: part 1 = messages 1–16, part 2 = the alt fragment.
   Step 0 shows the complete diagram (orientation). Steps 1…n focus one message: the diagram is shown at full size,
   panned so the message is in view, and the right-hand panel explains it with the continuing illustrative example.
   Layout is computed from the messages: each lifeline gap is sized so its labels fit without crossing an activation
   bar, a frame border or an arrowhead; long labels wrap onto two lines. State is a pure function of the selected
   message (replayed from the start), so navigation, deep links and replay are deterministic. */
(function () {
  'use strict';
  var D = window.DG;
  var FS = 16;            // message label size in the diagram
  var LIFE = [            // key, name, subsystem tag, gap to the previous lifeline (px)
    ['U', 'Registered User', '', 0], ['W', ':WebUI', 'browser', 225], ['A', ':ApplicationLayer', 'application', 185],
    ['J', ':JobRunner', 'application', 175], ['G', ':Generator', 'Siraj', 215], ['C', ':CatalogueStore', 'Asas', 272],
    ['R', ':RuleEvaluator', 'Asas', 168], ['V', ':Validator', 'Asas', 190], ['P', ':Reporter', 'Siraj', 246]
  ];
  var X = {}, ORDER = [];
  (function () { var x = 56; LIFE.forEach(function (l) { x += l[3]; X[l[0]] = x; ORDER.push(l[0]); }); })();
  var W = X.P + 92;

  // kind: data (creates or changes example values) · transfer · control · check (no value changes)
  var M = [
    { n: 1, p: 1, f: 'U', t: 'W', lab: 'start job (volume, time budget, sample) [2]', k: 'transfer', x: 'The user starts the job with its volume, time budget and optional reference sample. No data values exist yet.' },
    { n: 2, p: 1, f: 'W', t: 'A', lab: 'generation job request (API)', k: 'transfer', x: 'The browser sends the job request to the application layer.' },
    { n: 3, p: 1, f: 'A', t: 'J', lab: 'submit(job)', k: 'control', x: 'The application layer submits the job to the JobRunner.' },
    { n: 4, p: 1, f: 'J', t: 'A', lab: 'GenerationJob, Configured [2.3]', r: 1, k: 'transfer', job: 'Configured', x: 'The JobRunner returns the GenerationJob in state Configured.' },
    { n: 5, p: 1, f: 'A', t: 'W', lab: 'job Running [2.4]', r: 1, k: 'transfer', job: 'Running', x: 'The screen shows the job as Running.' },
    { n: 6, p: 1, f: 'J', t: 'J', lab: 'run(jobId)', k: 'control', x: 'The JobRunner runs the job outside the web request. Control flow only: no value is created.' },
    { n: 7, p: 1, f: 'J', t: 'G', lab: 'generate(job)', k: 'control', x: 'The JobRunner asks the Generator to generate the dataset. No value is created yet.' },
    { n: 8, p: 1, f: 'G', t: 'C', lab: 'activeRules(workspaceId, schemaId)', k: 'transfer', x: 'The Generator asks the CatalogueStore for the rules active in this workspace for this schema. The schema already exists.' },
    { n: 9, p: 1, f: 'C', t: 'G', lab: 'List of Rule', r: 1, k: 'transfer', rules: 1, x: 'The active rules arrive and bind to the tables of the schema.' },
    { n: 10, p: 1, f: 'G', t: 'G', lab: 'planOrder(schema, rules)', k: 'control', plan: 1, x: 'Tables are ordered by keys and derivations: parents before children, sources before totals. Planning creates no values.' },
    { n: 11, p: 1, f: 'G', t: 'G', lab: 'sampleLifecycle(entity)', k: 'data', life: 1, x: 'Statuses follow the reference template’s lifecycle order; the CHECK list only says which states are allowed. The start date is sampled, then offset.' },
    { n: 12, p: 1, f: 'G', t: 'G', lab: 'constructIdentifiers(entity)', k: 'data', ids: 1, x: 'The parent order gets its identifier first (101); its key is then copied into the order lines and the shipment as their foreign key.' },
    { n: 13, p: 1, f: 'G', t: 'G', lab: 'deriveAggregates(entity)', k: 'data', agg: 1, x: 'The order total is derived from its lines plus shipping. The amounts and shipping are ordinary values the Generator samples; Figure 7 does not name the method that samples them.' },
    { n: 14, p: 1, f: 'G', t: 'G', lab: 'solveResidual(entity, rules)', k: 'control', x: 'Only variables still constrained go to the solver (CP-SAT). In this illustration none remain, so no value changes.' },
    { n: 15, p: 1, f: 'G', t: 'R', lab: 'evaluate(rule, entity)', k: 'check', gen: 1, x: 'The RuleEvaluator checks each active rule on the entity. All three hold. Checking changes no value.' },
    { n: 16, p: 1, f: 'G', t: 'G', lab: '[a rule fails] rebuild(entity, failedRules)', k: 'control', x: 'The guard [a rule fails] is false for this entity, so it is not rebuilt and the loop ends. A failing entity would be rebuilt and checked again.' },
    { n: 17, p: 2, f: 'G', t: 'J', lab: 'GeneratedDataset', r: 1, k: 'transfer', written: 1, x: 'Every entity passed: the Generator returns the generated dataset, held in session storage.' },
    { n: 18, p: 2, f: 'J', t: 'P', lab: 'report(job, dataset, sample)', k: 'control', x: 'The JobRunner asks the Reporter for the quality report.' },
    { n: 19, p: 2, f: 'P', t: 'C', lab: 'activeRules(workspaceId, schemaId)', k: 'transfer', x: 'The Reporter retrieves the same active rules, so generation and the report apply one rule layer.' },
    { n: 20, p: 2, f: 'P', t: 'V', lab: 'validate(dataset, rules)', k: 'control', x: 'The Validator is asked to check the finished dataset.' },
    { n: 21, p: 2, f: 'V', t: 'R', lab: 'evaluate(rule, entity)', k: 'check', val: 1, x: 'For each entity and each rule, the Validator calls the same RuleEvaluator. All three rules hold.' },
    { n: 22, p: 2, f: 'V', t: 'V', lab: 'runSqlChecks(dataset, rules)', k: 'check', sql: 1, x: 'Each rule is also checked by an SQL query written apart from the generator. Each query finds 0 violating rows.' },
    { n: 23, p: 2, f: 'V', t: 'P', lab: 'List of RulePassRate', r: 1, k: 'transfer', pass: 1, x: 'The pass rate of each rule is returned: 1 of 1 rows for this single illustrative entity.' },
    { n: 24, p: 2, f: 'P', t: 'J', lab: 'QualityReport', r: 1, k: 'transfer', report: 1, x: 'The quality report holds each rule’s pass rate; distance and copy rate are measured against the reference sample when one was given.' },
    { n: 25, p: 2, f: 'W', t: 'A', lab: 'job state request (API)', k: 'transfer', x: 'The browser asks for the state of the job.' },
    { n: 26, p: 2, f: 'A', t: 'J', lab: 'status(jobId)', k: 'control', x: 'The application layer asks the JobRunner for the job status.' },
    { n: 27, p: 2, f: 'J', t: 'A', lab: 'Completed', r: 1, k: 'transfer', job: 'Completed', x: 'The job is Completed.' },
    { n: 28, p: 2, f: 'A', t: 'W', lab: 'Completed, row count, running time [3.5]', r: 1, k: 'transfer', x: 'The screen shows Completed with the row count and the running time.' },
    { n: 29, p: 2, f: 'W', t: 'U', lab: 'S6 Check & download', r: 1, k: 'transfer', x: 'The user reaches screen S6 Check & download.' },
    { n: 30, p: 2, note: 1, lab: '[E3.2 to E3.5: job stopped]', k: 'control', stopped: 1, x: 'The other branch of the alt: if the job is stopped, the entities built are deleted and the job ends Failed (E3.2, E3.3) or Cancelled (E3.4, E3.5).' }
  ];
  // activation bars [lifeline, first message, last message] (from the original slides)
  var ACT = { 1: [['W', 2, 5], ['A', 2, 5], ['J', 3, 16], ['G', 7, 16], ['C', 8, 9], ['R', 15, 15]],
              2: [['J', 17, 24], ['P', 18, 24], ['C', 19, 19], ['V', 20, 23], ['R', 21, 21], ['W', 25, 29], ['A', 25, 28], ['J', 26, 27]] };
  // fragments: operator, guard, first and last message, left/right lifeline bounds (fraction of the gap)
  var FR = { 1: [{ op: 'loop', g: '[3.1, 3.2: each entity, in plan order]', a: 11, b: 16, l: 'J', r: 'R', dl: 0.52, dr: 0.6 },
                 { op: 'loop', g: '[3.3, E3.1: until the entity passes]', a: 15, b: 16, l: 'J', r: 'R', dl: 0.62, dr: 0.45 }],
             2: [{ op: 'alt', g: '[3.4, 3.5: every entity passes, Completed]', a: 17, b: 30, l: 'U', r: 'P', els: 30 },
                 { op: 'loop', g: '[3.4: each entity, each rule]', a: 21, b: 21, l: 'C', r: 'V', dl: 0.08, dr: 0.12 }] };

  function msgs(part) { return M.filter(function (m) { return m.p === part; }); }
  function gapEdge(key, dir) { var i = ORDER.indexOf(key) + dir; return i < 0 || i >= ORDER.length ? null : X[ORDER[i]]; }
  function wrap(str, max, size, weight) {
    var fs = size || FS, fw = weight || 400;
    if (D.measure(str, fs, fw) <= max) return [str];
    var words = str.split(' '), best = null;
    for (var i = 1; i < words.length; i++) {
      var a = words.slice(0, i).join(' '), b = words.slice(i).join(' ');
      var w = Math.max(D.measure(a, fs, fw), D.measure(b, fs, fw));
      if (!best || w < best.w) best = { w: w, lines: [a, b] };
    }
    if (best.w <= max) return best.lines;
    var lines = [], cur = '';           // still too wide on two lines: wrap greedily onto more
    words.forEach(function (w) { var t = cur ? cur + ' ' + w : w; if (cur && D.measure(t, fs, fw) > max) { lines.push(cur); cur = w; } else cur = t; });
    lines.push(cur);
    return lines;
  }

  // ---------- frames: horizontal extent and guard placement (guards sit inside one lifeline gap, wrapped to fit) ----------
  var XS = ORDER.map(function (k) { return X[k]; });
  function frameX(f) {
    if (f.op === 'alt') return [20, W - 12];
    return [X[f.l] + (gapEdge(f.l, 1) - X[f.l]) * f.dl, X[f.r] + ((gapEdge(f.r, 1) || W - 20) - X[f.r]) * f.dr];
  }
  function nextAfter(v) { for (var i = 0; i < XS.length; i++) if (XS[i] > v) return XS[i]; return null; }
  function guard(f, text) {
    var fx = frameX(f), tw = D.measure(f.op, 15, 700) + 24, s0 = fx[0] + tw + 10, n = nextAfter(s0 - 12);
    if (n !== null && n - s0 < 12) { s0 = n + 14; n = nextAfter(s0); }      // starts on a lifeline: move past it
    if (n !== null && n - s0 - 12 < 150) { s0 = n + 14; n = nextAfter(s0); } // gap too small: use the next one
    var room = Math.min(n === null ? fx[1] - 10 : n - 12, fx[1] - 10) - s0;
    return { x: s0, lines: wrap(text || f.g, room, 15, 700), tw: tw };
  }

  // ---------- layout: y positions and label lines ----------
  function layout(part) {
    var list = msgs(part), y = 112, L = {};
    var frames = FR[part];
    list.forEach(function (m) {
      frames.forEach(function (f) {
        if (f.a === m.n) y += 34 + (guard(f).lines.length - 1) * 20 + (f.els ? 34 : 0);
        if (f.els === m.n) y += 22;
      });
      if (m.note) { var gl = wrap(m.lab, X.W - X.U - 26, 15, 700); L[m.n] = { y: y + 18 + (gl.length - 1) * 20, lines: [m.lab], glines: gl }; y += 112 + (gl.length - 1) * 20; return; }
      if (m.f === m.t) {
        var avail = gapEdge(m.f, 1) - X[m.f] - 58;
        var ls = wrap(m.lab, avail);
        L[m.n] = { y: y, lines: ls, self: 1 }; y += 52 + ls.length * 20; return;
      }
      var dir = X[m.t] > X[m.f] ? 1 : -1;
      var near = gapEdge(m.f, dir);
      var room = Math.abs(near - X[m.f]) - 46;   // clear of both activation bars, with margin
      var ls2 = wrap(m.lab, room);
      y += (ls2.length - 1) * 20;
      L[m.n] = { y: y, lines: ls2, dir: dir };
      y += 46;
      frames.forEach(function (f) { if (f.b === m.n && !f.els) y += 10; });
    });
    return { L: L, H: y + 30 };
  }
  function active(part, key, n) { return (ACT[part] || []).some(function (a) { return a[0] === key && n >= a[1] && n <= a[2]; }); }

  function drawHeader(svg) {
    svg.setAttribute('viewBox', '0 0 ' + W + ' 96'); svg.setAttribute('width', W); svg.setAttribute('height', 96); svg.innerHTML = '';
    D.el('rect', { x: 0, y: 0, width: W, height: 70, fill: '#f7f6f2' }, svg);
    LIFE.forEach(function (l) {
      var k = l[0], cx = X[k];
      if (k === 'U') {
        D.el('circle', { cx: cx, cy: 9, r: 7, fill: 'none', stroke: '#161514', 'stroke-width': 1.5 }, svg);
        D.line(svg, [[cx, 16], [cx, 30]], { sw: 1.5 }); D.line(svg, [[cx - 10, 21], [cx + 10, 21]], { sw: 1.5 }); D.line(svg, [[cx - 9, 41], [cx, 30], [cx + 9, 41]], { sw: 1.5 });
        D.text(svg, cx, 46, 15, 'Registered User', { anchor: 'middle', w: 700 }); return;
      }
      var tw = D.measure(l[1], 17, 700), bw = Math.max(110, tw + 26);
      D.el('rect', { x: cx - bw / 2, y: 2, width: bw, height: 60, fill: '#ffffff', stroke: '#3a3835', 'stroke-width': 1.4 }, svg);
      D.text(svg, cx, 11, 17, l[1], { anchor: 'middle', w: 700 });
      D.text(svg, cx, 37, 14, l[2], { anchor: 'middle', fill: l[2] === 'Siraj' ? '#7a5326' : l[2] === 'Asas' ? '#1f4d3a' : '#5b564f' });
    });
    var defs = D.el('defs', {}, svg), lg = D.el('linearGradient', { id: 'sqhFade', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    D.el('stop', { offset: 0, 'stop-color': '#f7f6f2', 'stop-opacity': 1 }, lg); D.el('stop', { offset: 1, 'stop-color': '#f7f6f2', 'stop-opacity': 0 }, lg);
    D.el('rect', { x: 0, y: 70, width: W, height: 26, fill: 'url(#sqhFade)' }, svg);
    D.line(svg, [[0, 69], [W, 69]], { stroke: '#e3ded5', sw: 2 });
  }
  function drawUml(svg, part) {
    var lay = layout(part), L = lay.L, H = lay.H;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.__H = H; svg.__L = L;
    svg.innerHTML = '';
    var gF = D.el('g', { class: 'sq-frames' }, svg), gL = D.el('g', { class: 'sq-lines' }, svg), gA = D.el('g', { class: 'sq-acts' }, svg),
      gM = D.el('g', { class: 'sq-msgs' }, svg), gT = D.el('g', { class: 'sq-frame-labels' }, svg);
    var list = msgs(part);
    svg.__F = [];           // fragment boxes, used by the camera to frame a message with its loop / alt
    LIFE.forEach(function (l) {
      var k = l[0], cx = X[k];
      if (k === 'U') {
        var g = D.el('g', {}, gL);
        D.el('circle', { cx: cx, cy: 10, r: 8, fill: 'none', stroke: '#161514', 'stroke-width': 1.5 }, g);
        D.line(g, [[cx, 18], [cx, 34]], { sw: 1.5 }); D.line(g, [[cx - 11, 24], [cx + 11, 24]], { sw: 1.5 }); D.line(g, [[cx - 10, 46], [cx, 34], [cx + 10, 46]], { sw: 1.5 });
        D.text(g, cx, 50, 15, 'Registered User', { anchor: 'middle', w: 700 });
        D.line(gL, [[cx, 72], [cx, H - 16]], { dash: '5 5', stroke: '#9a948a', sw: 1.3 });
        return;
      }
      var tw = D.measure(l[1], 17, 700), bw = Math.max(110, tw + 26);
      D.el('rect', { x: cx - bw / 2, y: 0, width: bw, height: 62, fill: '#ffffff', stroke: '#3a3835', 'stroke-width': 1.4 }, gL);
      D.text(gL, cx, 10, 17, l[1], { anchor: 'middle', w: 700 });
      D.line(gL, [[cx - tw / 2, 31], [cx + tw / 2, 31]], { sw: 1 });
      D.text(gL, cx, 37, 14, l[2], { anchor: 'middle', fill: l[2] === 'Siraj' ? '#7a5326' : l[2] === 'Asas' ? '#1f4d3a' : '#5b564f' });
      D.line(gL, [[cx, 62], [cx, H - 16]], { dash: '5 5', stroke: '#9a948a', sw: 1.3 });
    });
    FR[part].forEach(function (f) {
      var fx = frameX(f), x1 = fx[0], x2 = fx[1], gd = guard(f), gx = (gd.lines.length - 1) * 20;
      var first = L[f.a], last = L[f.els || f.b];
      var top = first.y - (first.lines.length - 1) * 20 - (f.op === 'alt' ? 62 : 56) - gx;
      var bot = f.els ? last.y + 82 : last.y + (last.self ? 32 + (last.lines.length - 1) * 20 : 18);
      if (f.op === 'loop' && f.a === 15) { top = L[15].y - 54 - gx; bot = L[16].y + 34 + (L[16].lines.length - 1) * 20; }
      if (f.op === 'loop' && f.a === 11) { bot = L[16].y + 48 + (L[16].lines.length - 1) * 20; }
      D.el('rect', { x: x1, y: top, width: x2 - x1, height: bot - top, fill: 'none', stroke: '#161514', 'stroke-width': 1.4 }, gF);
      svg.__F.push({ op: f.op, a: f.a, b: f.b, x1: x1, x2: x2, top: top, bot: bot,
        lx2: gd.x + Math.max.apply(null, gd.lines.map(function (t) { return D.measure(t, 15, 700); })) });   // right end of the guard
      var tw = gd.tw, gt = D.el('g', { class: 'sq-frame' }, gT);
      D.el('path', { d: 'M' + x1 + ' ' + top + ' H' + (x1 + tw) + ' V' + (top + 15) + ' L' + (x1 + tw - 8) + ' ' + (top + 23) + ' H' + x1 + ' Z', fill: '#efebe4', stroke: '#161514', 'stroke-width': 1.4 }, gt);
      D.text(gt, x1 + 8, top + 4, 15, f.op, { w: 700 });
      gd.lines.forEach(function (t, i) { D.text(gt, gd.x, top + 3 + i * 20, 15, t, { w: 700, cls: 'sq-guard' }); });
      if (f.els) { var ey = L[f.els].y - 30 - (L[f.els].glines.length - 1) * 20; D.line(gF, [[x1, ey], [x2, ey]], { dash: '8 6', sw: 1.4 }); }
    });
    (ACT[part] || []).forEach(function (a) {
      var y1 = L[a[1]].y - 8, y2 = L[a[2]].y + (L[a[2]].self ? 32 : 10);
      if (a[0] === 'J' && part === 1) y2 = H - 30;
      if (a[0] === 'G' && part === 1) y2 = L[16].y + 40;
      D.el('rect', { x: X[a[0]] - 5, y: y1, width: 10, height: y2 - y1, fill: '#ffffff', stroke: '#3a3835', 'stroke-width': 1.3 }, gA);
    });
    list.forEach(function (m) {
      var g = D.el('g', { class: 'sq-msg sq-k-' + m.k, 'data-n': m.n }, gM), lab = L[m.n];
      if (m.note) {
        var gl = lab.glines; gl.forEach(function (t, i) { D.text(g, X.U + 14, lab.y - 24 - (gl.length - 1) * 20 + i * 20, 15, t, { w: 700, cls: 'sq-guard' }); });
        var nx = X.W - 40, ny = lab.y + 22, nw = 620, nh = 36;
        D.el('path', { d: 'M' + nx + ' ' + ny + ' H' + (nx + nw - 12) + ' L' + (nx + nw) + ' ' + (ny + 12) + ' V' + (ny + nh) + ' H' + nx + ' Z', fill: '#fdfcfa', stroke: '#3a3835', 'stroke-width': 1.3 }, g);
        D.text(g, nx + 12, ny + 10, FS, 'Entities built are deleted; job Failed (E3.2, E3.3) or Cancelled (E3.4, E3.5)', { cls: 'sq-lab' });
        D.el('rect', { x: 24, y: lab.y - 30 - (gl.length - 1) * 20, width: W - 40, height: 92 + (gl.length - 1) * 20, fill: 'transparent', class: 'sq-hit' }, g);
        return;
      }
      var col = m.r ? '#5b564f' : '#161514', y = lab.y;
      if (m.f === m.t) {
        var x0 = X[m.f] + (active(part, m.f, m.n) ? 5 : 0);
        D.line(g, [[x0, y], [x0 + 32, y], [x0 + 32, y + 20], [x0 + 14, y + 20]], { stroke: col, sw: 1.5, cls: 'sq-line' });
        D.head(g, [x0, y + 20], 'left', { filled: true, len: 14, wid: 11, stroke: col, cls: 'sq-head' });
        lab.lines.forEach(function (t, i) { D.text(g, x0 + 44, y - 1 + i * 20, FS, t, { fill: col, cls: 'sq-lab' }); });
        D.el('rect', { x: x0, y: y - 8, width: 300, height: 30 + lab.lines.length * 20, fill: 'transparent', class: 'sq-hit' }, g);
        return;
      }
      var dir = lab.dir, x1 = X[m.f] + dir * (active(part, m.f, m.n) ? 5 : 0), x2 = X[m.t] - dir * (active(part, m.t, m.n) ? 5 : 0);
      D.line(g, [[x1, y], [x2 - dir * (m.r ? 2 : 12), y]], { stroke: col, dash: m.r ? '7 5' : null, sw: 1.5, cls: 'sq-line' });
      D.head(g, [x2, y], dir > 0 ? 'right' : 'left', { filled: !m.r, len: 14, wid: 12, stroke: col, sw: 1.5, cls: 'sq-head' });
      var n = lab.lines.length;
      lab.lines.forEach(function (t, i) {
        var top = y - 26 - (n - 1 - i) * 20;
        if (dir > 0) D.text(g, x1 + 12, top, FS, t, { fill: col, cls: 'sq-lab' });
        else D.text(g, x1 - 12, top, FS, t, { fill: col, cls: 'sq-lab', anchor: 'end' });
      });
      D.el('rect', { x: Math.min(x1, x2), y: y - 8 - n * 20, width: Math.abs(x2 - x1), height: 16 + n * 20, fill: 'transparent', class: 'sq-hit' }, g);
    });
    return lay;
  }

  // ---------- example state (pure function of the number of messages applied) ----------
  function stateAt(idx) {
    var s = { job: null, rules: 0, plan: 0, life: 0, ids: 0, agg: 0, gen: 0, written: 0, val: 0, sql: 0, pass: 0, report: 0, stopped: 0 };
    M.forEach(function (m) {
      if (m.n > idx) return;
      if (m.stopped) { s.stopped = 1; s.job = 'Failed or Cancelled'; return; }
      if (idx === 30 && m.n > 16) return;
      ['rules', 'plan', 'life', 'ids', 'agg', 'gen', 'written', 'val', 'sql', 'pass', 'report'].forEach(function (k) { if (m[k]) s[k] = 1; });
      if (m.job) s.job = m.job;
    });
    return s;
  }
  var RULES = [['RT-3', 'A cancelled order has no delivered shipment'], ['RT-2', 'A shipment is not dated before its order'], ['RT-4', 'An order total equals its lines plus shipping']];
  function buildPanel(panel) {
    panel.innerHTML =
      '<div class="ex-explain"><p class="ex-msg"><b data-v="mlab"></b><span data-v="mkind"></span></p><p class="ex-x" data-v="mx"></p><p class="ex-cause" data-v="cause"></p></div>' +
      '<div class="ex-body"><div class="ex-top"><p class="ex-k">Example · one order entity (illustrative)</p><p class="ex-job" data-c="job"><span>Job</span><b data-v="job">—</b></p></div>' +
      '<div class="ex-rules" data-c="rules"><p class="ex-sub">Active rules<i class="ex-legend"><span>gen.</span><span>valid.</span><span>SQL</span></i></p><table>' +
      RULES.map(function (r, i) { return '<tr><td class="ex-id">' + r[0] + '</td><td>' + r[1] + '</td><td class="ex-chk" data-v="g' + i + '"></td><td class="ex-chk" data-v="v' + i + '"></td><td class="ex-sql" data-v="s' + i + '"></td></tr>'; }).join('') +
      '</table></div><p class="ex-plan"><span>Plan</span><b data-v="plan">—</b></p>' +
      '<p class="ex-tn">orders <em data-v="w1"></em></p><table class="ex-t"><colgroup><col style="width:17%"><col style="width:19%"><col style="width:18%"><col style="width:16%"><col style="width:30%"></colgroup><tr><th>order_id</th><th>status</th><th>placed_at</th><th>shipping</th><th>total</th></tr>' +
      '<tr><td data-v="o.id"></td><td data-v="o.status"></td><td data-v="o.placed"></td><td data-v="o.ship" class="is-ord"></td><td data-v="o.total"></td></tr></table>' +
      '<p class="ex-tn">order_lines <em data-v="w2"></em></p><table class="ex-t"><tr><th>line_id</th><th>order_id</th><th>amount</th></tr>' +
      '<tr><td data-v="l1.id"></td><td data-v="l1.fk"></td><td data-v="l1.amt" class="is-ord"></td></tr><tr><td data-v="l2.id"></td><td data-v="l2.fk"></td><td data-v="l2.amt" class="is-ord"></td></tr></table>' +
      '<p class="ex-tn">shipments <em data-v="w3"></em></p><table class="ex-t"><colgroup><col style="width:24%"><col style="width:19%"><col style="width:22%"><col style="width:35%"></colgroup><tr><th>shipment_id</th><th>order_id</th><th>status</th><th>shipped_at</th></tr>' +
      '<tr><td data-v="s.id"></td><td data-v="s.fk"></td><td data-v="s.status"></td><td data-v="s.date"></td></tr></table></div>';
  }
  function setV(panel, key, val, isNew, stage) {
    var e = panel.querySelector('[data-v="' + key + '"]'); if (!e) return;
    if (e.innerHTML !== val) e.innerHTML = val;
    e.classList.toggle('is-new', !!isNew && val !== '');
    e.classList.remove('st-2', 'st-3'); if (isNew && stage) e.classList.add('st-' + stage);
  }
  var KIND = { data: 'Data change', transfer: 'Transfer', control: 'Control', check: 'Check' };
  var CAUSE = {
    11: '<span>CHECK list allows</span>placed · paid · shipped · delivered · cancelled<br><span>Template order</span>placed → paid → shipped → delivered<br><span>Dates</span>placed_at 10 Nov (sampled); shipped_at + 2 days (offset ≥ 0)',
    12: '<span>Keys</span>orders.order_id = 101, then copied into order_lines.order_id and shipments.order_id',
    13: '<span>Ordinary values</span>100, 200 and shipping 20, sampled by the Generator (method not named in Figure 7)<br><span>Derived</span>total = 100 + 200 + 20 = 320'
  };
  function renderPanel(panel, idx, sel) {
    var s = stateAt(idx), prev = stateAt(Math.max(0, idx === 30 ? 16 : idx - 1));
    var chg = function (k) { return !!sel && s[k] && !prev[k]; };
    panel.classList.toggle('is-stopped', !!s.stopped);
    setV(panel, 'job', s.job || '—', !!sel && s.job !== prev.job);
    panel.querySelector('[data-c="job"]').classList.toggle('is-done', s.job === 'Completed');
    panel.querySelector('[data-c="rules"]').classList.toggle('is-empty', !s.rules);
    setV(panel, 'plan', s.plan ? 'orders → order_lines → shipments' : '—', chg('plan'));
    var L = s.life, I = s.ids, A = s.agg;
    setV(panel, 'o.status', L ? 'delivered' : '', chg('life'));
    setV(panel, 'o.placed', L ? '10 Nov' : '', chg('life'));
    setV(panel, 's.status', L ? 'delivered' : '', chg('life'));
    setV(panel, 's.date', L ? '12 Nov <small>+2 d</small>' : '', chg('life'), 2);
    setV(panel, 'o.id', I ? '101' : '', chg('ids'));
    ['l1.id', 'l2.id', 's.id'].forEach(function (k, i) { setV(panel, k, I ? ['201', '202', '301'][i] : '', chg('ids'), 2); });
    ['l1.fk', 'l2.fk', 's.fk'].forEach(function (k) { setV(panel, k, I ? '101' : '', chg('ids'), 3); panel.querySelector('[data-v="' + k + '"]').classList.toggle('is-fk', !!I); });
    setV(panel, 'o.ship', A ? '20' : '', chg('agg'));
    setV(panel, 'l1.amt', A ? '100' : '', chg('agg'));
    setV(panel, 'l2.amt', A ? '200' : '', chg('agg'));
    setV(panel, 'o.total', A ? '320' : '', chg('agg'), 3);
    RULES.forEach(function (r, i) {
      setV(panel, 'g' + i, s.gen ? '✓' : '', chg('gen'));
      setV(panel, 'v' + i, s.val ? '✓' : '', chg('val'));
      setV(panel, 's' + i, s.pass ? '1 / 1' : s.sql ? '0 rows' : '', chg('sql') || chg('pass'));
    });
    ['w1', 'w2', 'w3'].forEach(function (k) { setV(panel, k, s.stopped ? 'deleted' : s.written ? 'in session storage' : '', !!sel && (chg('written') || chg('stopped'))); });
    var m = sel ? M.filter(function (x) { return x.n === sel; })[0] : null;
    setV(panel, 'mlab', m ? m.lab : '', false);
    setV(panel, 'mkind', m ? KIND[m.k] : '', false);
    setV(panel, 'mx', m ? m.x : '', false);
    setV(panel, 'cause', m && CAUSE[m.n] ? CAUSE[m.n] : '', false);
    panel.querySelector('.ex-explain').setAttribute('data-kind', m ? m.k : '');
  }

  // ---------- view: the overview fits the whole diagram; a focused message is shown enlarged, across the full width ----------
  var VIEW = { w: 1664, h: 704, fw: 1664 };
  var K_MAX = 1.2;        // focused zoom ceiling (projector readability); wider framings scale down so they stay in view
  var K_CTX = 1.0;        // an outer fragment is added to the framing only while the zoom stays at least this large
  var PAD = { l: 72, r: 92, b: 40 };   // screen px kept clear: left fade (when panned), right fade, bottom fade
  var HEAD_H = 84;        // sticky lifeline header height (diagram units) covering the top of the view when scrolled
  function place(slide, sel) {
    var svg = slide.querySelector('svg.sq'), H = svg.__H, hd = slide.querySelector('svg.sqh');
    if (!sel) {
      hd.style.opacity = 0; slide.querySelector('.sq-view').classList.remove('is-panned');
      var s = Math.min(VIEW.w / W, VIEW.h / H);
      svg.style.transform = 'translate(' + Math.round((VIEW.w - W * s) / 2) + 'px,' + Math.round((VIEW.h - H * s) / 2) + 'px) scale(' + s.toFixed(4) + ')';
      return;
    }
    var m = M.filter(function (x) { return x.n === sel; })[0], L = svg.__L[sel];
    var xs = m.note ? [X.W - 40, X.W + 600] : [X[m.f], X[m.t] + (m.f === m.t ? 320 : 0)];
    var cy = L.y;
    // the label must be fully in view (it sits at the sending end); then show as much of the arrow as fits
    var lw = Math.max.apply(null, L.lines.map(function (t) { return D.measure(t, FS, 700); }));
    var lx = m.note ? [X.U, X.W + 600] : m.f === m.t ? [X[m.f], X[m.f] + 44 + lw] : L.dir > 0 ? [X[m.f], X[m.f] + 17 + lw] : [X[m.f] - 17 - lw, X[m.f]];
    // a message longer than the view (with its label) is shown slightly smaller so both ends and the arrowhead stay visible
    var lo = Math.min(lx[0], xs[0], xs[1]), hi = Math.max(lx[1], xs[0], xs[1]) + 14;
    // context: the message is framed together with the fragments that enclose it, innermost first, as long as the zoom
    // stays at or above K_CTX. A fragment too wide for that (the full-width alt) is background: its boundaries may
    // extend beyond the view, and only its operator and guard are added, when they fit without lowering the zoom.
    var avail = VIEW.fw - PAD.l - PAD.r, box = [lo, hi], used = [], bg = [];
    var zoomFor = function (b) { return Math.min(K_MAX, Math.max(avail / (b[1] - b[0]), (VIEW.fw - PAD.r) / b[1])); };
    (svg.__F || []).filter(function (F) { return sel >= F.a && sel <= F.b; })
      .sort(function (a, b) { return (a.x2 - a.x1) - (b.x2 - b.x1); })
      .forEach(function (F) {
        var nb = [Math.min(box[0], F.x1), Math.max(box[1], F.x2)];
        if (!bg.length && zoomFor(nb) >= K_CTX) { box = nb; used.push(F); } else bg.push(F);
      });
    var k = zoomFor(box), labels = [];
    var cyMsgBot = L.y + (m.f === m.t ? 32 + (L.lines.length - 1) * 20 : 14) + (m.note ? 80 : 0);
    bg.forEach(function (F) {
      var nb = [Math.min(box[0], F.x1), Math.max(box[1], F.lx2 + 8)];
      var fitsV = (cyMsgBot - F.top + HEAD_H + 8) * k <= VIEW.h - PAD.b;   // its top and the message fit in one view
      if (fitsV && zoomFor(nb) >= k - 1e-6) { box = nb; labels.push(F); }
    });
    svg.__used = used; svg.__labels = labels;
    // horizontal: centre the framed box; the diagram may pan as far as the right-hand lifelines need, inactive lifelines
    // leave the view; the box itself always stays clear of the edge fades
    var tx = PAD.l + (avail - (box[1] - box[0]) * k) / 2 - box[0] * k;
    tx = Math.max(Math.min(tx, 0), VIEW.fw - W * k);        // no empty band beyond either end of the diagram
    tx = Math.min(tx, VIEW.fw - PAD.r - box[1] * k);        // right end of the box clear of the right fade
    if (tx < -4) tx = Math.min(Math.max(tx, PAD.l - box[0] * k), 0);   // left end clear of the left fade once panned
    // vertical: the message just above centre; if an enclosing fragment's top (operator and guard) can be shown as well,
    // with the message still in view, move up to it (outermost first), below the sticky lifeline header
    var top0 = L.y - (L.lines.length + 1) * 20, tops = labels.concat(used.slice().reverse());   // outermost first
    var ty = VIEW.h * 0.45 - cy * k;
    for (var i = 0; i < tops.length; i++) {
      var t = (HEAD_H + 8) * k - tops[i].top * k;
      if (t <= ty) break;                                   // already visible
      if (cyMsgBot * k + t <= VIEW.h - PAD.b) { ty = t; break; }
    }
    ty = Math.max(Math.min(ty, 0), VIEW.h - H * k);
    if (top0 * k + ty < (ty < -10 ? HEAD_H * k : 0)) ty = Math.min(0, (ty < -10 ? HEAD_H * k : 0) - top0 * k);
    svg.style.transform = 'translate(' + Math.round(tx) + 'px,' + Math.round(ty) + 'px) scale(' + k.toFixed(4) + ')';
    hd.style.transform = 'translateX(' + Math.round(tx) + 'px) scale(' + k.toFixed(4) + ')';
    slide.querySelector('.sq-view').classList.toggle('is-panned', tx < -4);
    hd.style.opacity = ty < -10 ? 1 : 0;
  }

  // ---------- example view: an optional full-slide alternative to the diagram, opened with E (or the footer toggle) ----------
  // It starts at the message highlighted in the diagram and steps on its own; the deck step and the address stay where
  // they were, so closing (Esc) returns to the diagram exactly as it was left.
  var START = { 1: 'No data values exist yet. → steps through the messages.',
                2: 'Continues from part 1: the same order 101. → steps through the messages.' };
  function makeToggle(slide) {
    var foot = slide.querySelector('.slide-foot'), panel = slide.querySelector('.sq-ex');
    panel.id = panel.id || 'sq-ex-' + slide.id;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'sq-toggle';
    b.setAttribute('aria-controls', panel.id); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-keyshortcuts', 'E');
    b.innerHTML = '<span class="sq-toggle-t">Example</span><kbd>E</kbd>';
    // a pointer click never leaves focus on the button, so Space and Enter keep advancing the presentation
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    b.addEventListener('click', function () { toggleEx(slide); });
    // keyboard users can Tab to it; Enter and Space then toggle it once, without also stepping the presentation
    b.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); if (!e.repeat) toggleEx(slide); }
    });
    foot.appendChild(b);
  }
  function setToggle(slide, open) {
    var b = slide.querySelector('.sq-toggle'); if (!b) return;
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    b.querySelector('.sq-toggle-t').textContent = open ? 'Diagram' : 'Example';
    b.querySelector('kbd').textContent = open ? 'Esc' : 'E';
  }
  function showEx(slide) {
    var ex = slide.__ex, panel = slide.querySelector('.sq-ex'), list = msgs(ex.part);
    var sel = ex.step > 0 ? list[ex.step - 1].n : null;
    renderPanel(panel, sel || ex.base, sel);
    if (!sel) { setV(panel, 'mlab', 'Starting state', false); setV(panel, 'mx', START[ex.part], false); }
    panel.setAttribute('data-step', ex.step);
    replay(slide);
  }
  function openEx(slide) {
    var ex = slide.__ex; if (ex.open) return;
    ex.open = true; ex.at = window.Iyas.current.step; ex.step = ex.at;
    slide.classList.add('sq-ex-open'); setToggle(slide, true);
    showEx(slide);
  }
  function closeEx(slide) {
    var ex = slide.__ex; if (!ex || !ex.open) return;
    ex.open = false;
    slide.classList.remove('sq-ex-open'); setToggle(slide, false);
  }
  function toggleEx(slide) { if (slide.__ex.open) closeEx(slide); else openEx(slide); }

  function make(part) {
    var list = msgs(part), base = part === 1 ? 0 : 16;
    return {
      steps: list.length + 1,
      // while the example is open, next/prev step the example and never leave the slide
      nav: function (slide, dir) {
        var ex = slide.__ex; if (!ex || !ex.open) return false;
        var s = Math.max(0, Math.min(list.length, ex.step + dir));
        if (s !== ex.step) { ex.step = s; showEx(slide); }
        return true;
      },
      key: function (slide, k, e) {
        var ex = slide.__ex; if (!ex) return false;
        if (k === 'e' || k === 'E') { if (!e.repeat) toggleEx(slide); return true; }
        if (k === 'Escape' && ex.open) { closeEx(slide); return true; }
        return false;
      },
      render: function (slide, step, opts) {
        var svg = slide.querySelector('svg.sq'), panel = slide.querySelector('.sq-ex');
        if (!svg.firstChild) {
          drawUml(svg, part); drawHeader(slide.querySelector('svg.sqh')); buildPanel(panel);
          slide.__ex = { part: part, base: base, open: false, at: 0, step: 0 };
          makeToggle(slide);
          svg.addEventListener('click', function (ev) {
            var page = +slide.getAttribute('data-page') - 1, g = ev.target.closest('.sq-msg');
            if (!g) { window.Iyas.go(page, 0); return; }
            var i = list.map(function (m) { return m.n; }).indexOf(+g.getAttribute('data-n'));
            if (window.Iyas.current.page - 1 === page && window.Iyas.current.step === i + 1) replay(slide); else window.Iyas.go(page, i + 1);
          });
        }
        // arriving at the slide, or moving to another step (typed address, click), always shows the diagram
        if (slide.__ex.open && ((opts && opts.entering) || step !== slide.__ex.at)) closeEx(slide);
        var sel = step > 0 ? list[step - 1].n : null;
        slide.classList.toggle('sq-focused', !!sel);
        svg.classList.toggle('has-sel', !!sel);
        svg.querySelectorAll('.sq-msg').forEach(function (g) { g.classList.toggle('is-sel', +g.getAttribute('data-n') === sel); });
        place(slide, sel);
        if (slide.__ex.open) { showEx(slide); return; }   // a re-render of the same step (e.g. M) keeps the example where it was
        renderPanel(panel, sel || base, sel);
        replay(slide);
      }
    };
  }
  function replay(slide) {
    var news = slide.querySelectorAll('.sq-ex .is-new');
    news.forEach(function (e) { e.classList.remove('is-new'); });
    void slide.offsetWidth;
    news.forEach(function (e) { e.classList.add('is-new'); });
  }
  window.Iyas.register('seq1', make(1));
  window.Iyas.register('seq2', make(2));
  window.IyasSeq = { M: M, stateAt: stateAt, layout: layout };
})();
