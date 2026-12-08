/* Behavioural class diagram (report Figure 9), positions from the original deck slide.
   State 0: full diagram. States 1–9: one class and its dependencies in focus; the rest stays visible.
   SchemaReader, Profiler and Exporter are compact in the overview (as in the original slide); their
   methods from report Figure 9 are shown when each is in focus. */
(function () {
  'use strict';
  var C = {
    JobRunner: { x: 672, y: 268, w: 340, h: 190, st: '«control»', sub: 'application layer', m: ['+submit(job): GenerationJob', '+run(jobId): void', '+cancel(jobId): GenerationJob', '+status(jobId): String', '+purgeSession(sessionId): void'] },
    Generator: { x: 128, y: 476, w: 380, h: 238, st: '«control»', sub: 'Siraj', m: ['+generate(job): GeneratedDataset', '+planOrder(schema, rules): List of Table', '+sampleLifecycle(entity): Entity', '+constructIdentifiers(entity): Entity', '+deriveAggregates(entity): Entity', '+solveResidual(entity, rules): Entity', '+rebuild(entity, failedRules): Entity'] },
    RuleEvaluator: { x: 588, y: 572, w: 340, h: 118, st: '«control»', sub: 'Asas', m: ['+evaluate(rule, entity): Boolean', '+selectByDate(family, date): Rule'] },
    Reporter: { x: 1180, y: 476, w: 440, h: 94, st: '«control»', sub: 'Siraj', m: ['+report(job, dataset, sample): QualityReport'] },
    Validator: { x: 1008, y: 616, w: 510, h: 118, st: '«control»', sub: 'Asas', m: ['+validate(dataset, rules): List of RulePassRate', '+runSqlChecks(dataset, rules): List of RulePassRate'] },
    CatalogueStore: { x: 128, y: 742, w: 1230, h: 214, st: '«data access»', sub: 'Asas',
      m: ['+listRules(workspaceId): List of Rule', '+listBuiltInRules(): List of Rule', '+listCatalogueChanges(): List of CatalogueChange', '+getRule(ruleId): Rule', '+addUserRule(accountId, rule): Rule', '+editUserRule(ruleId, changes): Rule'],
      m2: ['+setWorkspaceRuleEnabled(workspaceId, ruleId, enabled): WorkspaceRuleSetting', '+addBuiltInRule(adminId, rule): Rule', '+editBuiltInRule(adminId, ruleId, changes): Rule', '+setRuleStatus(adminId, ruleId, status): Rule', '+activeRules(workspaceId, schemaId): List of Rule', '+listRuleTypes(): List of RuleFamily'] },
    SchemaReader: { x: 128, y: 286, w: 190, h: 54, st: '«control»', sub: 'Siraj', compact: true,
      m: ['+readDdl(file): Schema', '+readLive(connectionParameters): Schema', '+readTemplate(templateId): Schema', '+instantiateRules(schema): List of ProposedRule', '+proposeRules(metadata): List of ProposedRule', '+proposeBindings(schema, rules): List of ColumnBinding'] },
    Profiler: { x: 330, y: 286, w: 150, h: 54, st: '«control»', sub: 'Siraj', compact: true, m: ['+profile(sample, schema): List of ProposedRule'] },
    Exporter: { x: 492, y: 286, w: 150, h: 54, st: '«control»', sub: 'Siraj', compact: true, m: ['+toCsv(dataset): List of File', '+toSqlInserts(dataset, schema): File'] }
  };
  // dependencies (dashed, open arrowhead) — routes from the original slide
  var E = [
    { f: 'JobRunner', t: 'Generator', p: [[672, 399], [318, 399], [318, 476]], tip: [318, 476], dir: 'down' },
    { f: 'JobRunner', t: 'Reporter', p: [[1012, 343], [1400, 343], [1400, 476]], tip: [1400, 476], dir: 'down' },
    { f: 'JobRunner', t: 'CatalogueStore', p: [[1012, 303], [1748, 303], [1748, 849], [1358, 849]], tip: [1358, 849], dir: 'left' },
    { f: 'Generator', t: 'RuleEvaluator', p: [[508, 621], [588, 621]], tip: [588, 621], dir: 'right' },
    { f: 'Generator', t: 'CatalogueStore', p: [[318, 714], [318, 742]], tip: [318, 742], dir: 'down' },
    { f: 'Reporter', t: 'Validator', p: [[1300, 570], [1300, 616]], tip: [1300, 616], dir: 'down' },
    { f: 'Reporter', t: 'CatalogueStore', p: [[1584, 570], [1584, 806], [1358, 806]], tip: [1358, 806], dir: 'left' },
    { f: 'Validator', t: 'RuleEvaluator', p: [[1008, 663], [928, 663]], tip: [928, 663], dir: 'left' }
  ];
  var ORDER = ['JobRunner', 'Generator', 'RuleEvaluator', 'CatalogueStore', 'Reporter', 'Validator', 'SchemaReader', 'Profiler', 'Exporter'];
  var D = window.DG;

  function drawBox(g, n, c) {
    var bx = D.el('g', { class: 'cd-box', 'data-cls': n }, g);
    D.el('rect', { x: c.x, y: c.y, width: c.w, height: c.h, fill: '#ffffff', stroke: n === 'JobRunner' ? '#161514' : '#3a3835', 'stroke-width': 1.33, class: 'cd-frame' }, bx);
    D.el('rect', { x: c.x, y: c.y, width: c.w, height: 54, fill: '#ffffff', stroke: n === 'JobRunner' ? '#161514' : '#3a3835', 'stroke-width': 1.33, class: 'cd-head' }, bx);
    D.text(bx, c.x + c.w / 2, c.y + 8, 17, c.st, { anchor: 'middle', fill: '#5b564f' });
    D.text(bx, c.x + c.w / 2, c.y + 30, 20, n, { anchor: 'middle', w: 700 });
    if (!c.compact) {
      c.m.forEach(function (s, i) { D.text(bx, c.x + 14, c.y + 67 + i * 24, 17, s); });
      (c.m2 || []).forEach(function (s, i) { D.text(bx, c.x + 474, c.y + 67 + i * 24, 17, s); });
    }
    return bx;
  }
  // methods of a compact class (report Figure 9), drawn in clear canvas space right of JobRunner so nothing is covered
  function drawDetail(g, n, c) {
    var size = c.m.length > 3 ? 15 : 16, cols = c.m.length > 3 ? [c.m.slice(0, 3), c.m.slice(3)] : [c.m];
    var colW = cols.map(function (col) { return Math.max.apply(null, col.map(function (s) { return D.measure(s, size, 400); })); });
    var title = c.st + ' ' + n + ' — methods (Figure 9)';
    var w = Math.max(colW.reduce(function (a, b) { return a + b; }, 0) + 28 + (cols.length - 1) * 26, D.measure(title, 17, 700) + 26), rows = cols[0].length;
    var x = c.m.length > 3 ? 1028 : 1032, y = 352, h = 40 + rows * 21 + 10;
    var bx = D.el('g', { class: 'cd-detail' }, g);
    D.el('rect', { x: x, y: y, width: w, height: h, fill: '#ffffff', stroke: '#161514', 'stroke-width': 2.4 }, bx);
    D.el('rect', { x: x, y: y, width: w, height: 34, fill: '#efebe4', stroke: '#161514', 'stroke-width': 2.4 }, bx);
    D.text(bx, x + 12, y + 8, 17, title, { w: 700 });
    var cx = x + 14;
    cols.forEach(function (col, ci) { col.forEach(function (s, i) { D.text(bx, cx, y + 44 + i * 21, size, s); }); cx += colW[ci] + 26; });
  }
  function build(slide) {
    var svg = slide.querySelector('svg.cd');
    svg.innerHTML = '';
    var gE = D.el('g', { class: 'cd-edges' }, svg), gB = D.el('g', { class: 'cd-boxes' }, svg);
    E.forEach(function (e, i) {
      var g = D.el('g', { class: 'cd-edge', 'data-f': e.f, 'data-t': e.t }, gE);
      D.line(g, e.p, { dash: '7 5' });
      D.head(g, e.tip, e.dir, { len: 14, wid: 13 });
    });
    Object.keys(C).forEach(function (n) { drawBox(gB, n, C[n]); });
    svg.__exp = D.el('g', { class: 'cd-expanded' }, svg);
    svg.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-cls]'); if (!b) return;
      var i = ORDER.indexOf(b.getAttribute('data-cls')); if (i >= 0) window.Iyas.go(+slide.getAttribute('data-page') - 1, i + 1);
    });
  }

  function render(slide, step) {
    var svg = slide.querySelector('svg.cd');
    if (!svg.firstChild) build(slide);
    var sel = step > 0 ? ORDER[step - 1] : null;
    svg.classList.toggle('has-focus', !!sel);
    var deps = {}, users = {};
    E.forEach(function (e) { if (e.f === sel) deps[e.t] = 1; if (e.t === sel) users[e.f] = 1; });
    svg.querySelectorAll('.cd-boxes .cd-box').forEach(function (b) {
      var n = b.getAttribute('data-cls');
      b.classList.toggle('is-sel', n === sel); b.classList.toggle('is-dep', !!deps[n]); b.classList.toggle('is-user', !!users[n]);
    });
    svg.querySelectorAll('.cd-edge').forEach(function (g) {
      g.classList.toggle('is-out', g.getAttribute('data-f') === sel); g.classList.toggle('is-in', g.getAttribute('data-t') === sel);
    });
    svg.__exp.innerHTML = '';
    if (sel && C[sel].compact) drawDetail(svg.__exp, sel, C[sel]);
    var cap = slide.querySelector('.cd-focus');
    cap.textContent = sel ? sel + ' · ' + C[sel].sub : '';
  }

  window.Iyas.register('classdiagram', { steps: ORDER.length + 1, render: render });
})();
