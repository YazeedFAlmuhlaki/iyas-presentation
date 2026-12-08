/* Data model: entity-relationship diagram adapted from report Figure 8 (crow's-foot, primary keys only, three panels).
   Panel coordinates follow Figure 8 (panel-local units); the overview places all three panels at once and each focus
   view enlarges one panel while the other two stay visible in a context column. Entities, keys, stereotypes,
   relationship names and cardinalities are those of Figure 8 / Table 19. */
(function () {
  'use strict';
  var D = window.DG;
  // entity: [x, y, w, h], pk text, stereotype, dashed (drawn in full in another panel)
  var P = {
    a: { title: '(a) Accounts and catalogue', w: 1840, h: 720, E: {
      Workspace: { b: [431, 73, 308, 102], pk: 'workspace_id' },
      WorkspaceRuleSetting: { b: [957, 73, 344, 127], pk: 'workspace_id «FK»', st: '«weak»' },
      RuleFamily: { b: [1501, 73, 308, 102], pk: 'family_id' },
      PasswordResetToken: { b: [33, 309, 325, 102], pk: 'token_id' },
      Account: { b: [431, 309, 308, 102], pk: 'account_id' },
      Rule: { b: [1410, 309, 308, 102], pk: 'rule_id' },
      CatalogueChange: { b: [957, 545, 326, 102], pk: 'change_id' },
      RuleSource: { b: [1501, 545, 308, 102], pk: 'source_id' } },
      R: [
        { n: 'sets', p: [[739, 125], [957, 125]], e: ['one', 'zeroMany'], l: [848, 112, 'middle'] },
        { n: 'is set for', p: [[1301, 150], [1482, 150], [1482, 309]], e: ['zeroMany', 'one'], l: [1468, 188, 'end'] },
        { n: 'belongs to family', p: [[1591, 175], [1591, 309]], e: ['one', 'zeroMany'], l: [1606, 246] },
        { n: 'owns', p: [[585, 309], [585, 175]], e: ['one', 'zeroMany'], l: [600, 268] },
        { n: 'issues', p: [[431, 360], [358, 360]], e: ['one', 'zeroMany'], l: [394, 396, 'middle'] },
        { n: 'owns user rule', p: [[739, 360], [1410, 360]], e: ['zeroOne', 'zeroMany'], l: [1074, 346, 'middle'] },
        { n: 'is backed by', p: [[1655, 410], [1655, 545]], e: ['zeroMany', 'one'], l: [1670, 474] },
        { n: 'makes change', p: [[585, 410], [585, 596], [957, 596]], e: ['one', 'zeroMany'], l: [602, 582] },
        { n: 'records change of', p: [[1464, 410], [1464, 596], [1283, 596]], e: ['one', 'zeroMany'], l: [1298, 632] }
      ] },
    b: { title: '(b) Schema, bindings and proposals', w: 1840, h: 710, E: {
      Schema: { b: [467, 70, 308, 102], pk: 'schema_id' },
      Table: { b: [957, 70, 308, 102], pk: 'table_id' },
      Constraint: { b: [1483, 70, 308, 102], pk: 'constraint_id' },
      Workspace: { b: [33, 306, 307, 102], pk: 'workspace_id', ref: 1 },
      Column: { b: [957, 306, 308, 102], pk: 'column_id' },
      ColumnBinding: { b: [1483, 306, 308, 102], pk: 'binding_id' },
      Sample: { b: [467, 517, 308, 127], pk: 'sample_id', st: '«session-scoped»' },
      ProposedRule: { b: [957, 542, 308, 102], pk: 'proposed_rule_id' },
      Rule: { b: [1483, 542, 308, 102], pk: 'rule_id', ref: 1 } },
      R: [
        { n: 'holds schema', p: [[186, 306], [186, 122], [467, 122]], e: ['one', 'zeroOne'], l: [201, 104] },
        { n: 'contains', p: [[775, 122], [957, 122]], e: ['one', 'oneMany'], l: [866, 108, 'middle'] },
        { n: 'declares', p: [[1265, 106], [1483, 106]], e: ['one', 'zeroMany'], l: [1374, 92, 'middle'] },
        { n: 'references', p: [[1265, 150], [1483, 150]], e: ['zeroOne', 'zeroMany'], l: [1374, 136, 'middle'] },
        { n: 'has column', p: [[1110, 172], [1110, 306]], e: ['one', 'oneMany'], l: [1125, 242] },
        { n: 'is bound by', p: [[1265, 357], [1483, 357]], e: ['one', 'zeroMany'], l: [1374, 343, 'middle'] },
        { n: 'binds', p: [[1637, 407], [1637, 542]], e: ['zeroMany', 'one'], l: [1652, 478] },
        { n: 'receives', p: [[340, 357], [866, 357], [866, 567], [957, 567]], e: ['one', 'zeroMany'], l: [560, 343, 'middle'] },
        { n: 'uploads', p: [[186, 408], [186, 593], [467, 593]], e: ['one', 'zeroMany'], l: [201, 580] },
        { n: 'yields', p: [[775, 593], [957, 593]], e: ['zeroOne', 'zeroMany'], l: [866, 630, 'middle'] },
        { n: 'becomes', p: [[1265, 593], [1483, 593]], e: ['zeroOne', 'zeroOne'], l: [1374, 579, 'middle'] }
      ] },
    c: { title: '(c) Generation jobs and quality reports', w: 1840, h: 930, E: {
      Workspace: { b: [33, 78, 307, 102], pk: 'workspace_id', ref: 1 },
      GeneratedDataset: { b: [467, 78, 308, 127], pk: 'dataset_id', st: '«session-scoped»' },
      Constraint: { b: [957, 78, 308, 102], pk: 'constraint_id', ref: 1 },
      Rule: { b: [1483, 78, 308, 102], pk: 'rule_id', ref: 1 },
      Schema: { b: [33, 336, 307, 102], pk: 'schema_id', ref: 1 },
      GenerationJob: { b: [467, 336, 308, 102], pk: 'job_id' },
      QualityReport: { b: [957, 336, 308, 102], pk: 'report_id' },
      RulePassRate: { b: [1483, 336, 308, 102], pk: 'pass_rate_id' },
      Sample: { b: [33, 593, 307, 102], pk: 'sample_id', ref: 1 },
      Export: { b: [558, 593, 308, 127], pk: 'export_id', st: '«session-scoped»' },
      ColumnDistance: { b: [1483, 568, 308, 127], pk: 'report_id «FK»', st: '«weak»' },
      Column: { b: [1483, 785, 308, 102], pk: 'column_id', ref: 1 } },
      R: [
        { n: 'runs generation', p: [[340, 128], [398, 128], [398, 357], [467, 357]], e: ['one', 'zeroMany'], l: [412, 256] },
        { n: 'generates against', p: [[340, 389], [467, 389]], e: ['one', 'zeroMany'], l: [403, 424, 'middle'], l2: 'against' },
        { n: 'follows', p: [[340, 644], [503, 644], [503, 438]], e: ['zeroOne', 'zeroMany'], l: [356, 630] },
        { n: 'produces', p: [[685, 336], [685, 205]], e: ['one', 'zeroOne'], l: [700, 272] },
        { n: 'exports', p: [[739, 438], [739, 593]], e: ['one', 'zeroMany'], l: [754, 528] },
        { n: 'is reported by', p: [[775, 389], [957, 389]], e: ['one', 'zeroOne'], l: [866, 375, 'middle'] },
        { n: 'rates', p: [[1265, 368], [1483, 368]], e: ['one', 'zeroMany'], l: [1300, 354] },
        { n: 'constraint is rated', p: [[1265, 128], [1373, 128], [1373, 414], [1483, 414]], e: ['zeroOne', 'zeroMany'], l: [1358, 214, 'end'] },
        { n: 'rule is rated', p: [[1637, 180], [1637, 336]], e: ['zeroOne', 'zeroMany'], l: [1652, 268] },
        { n: 'measures', p: [[1110, 438], [1110, 644], [1483, 644]], e: ['one', 'zeroMany'], l: [1127, 630] },
        { n: 'is measured', p: [[1637, 695], [1637, 785]], e: ['zeroMany', 'one'], l: [1652, 746] }
      ] }
  };
  var INK = '#161514', MUTE = '#8e887e';

  // crow's-foot end marker at point `pt`, on a segment coming from `from` (marker sits next to the entity at `pt`)
  function marker(g, pt, from, kind, col) {
    var dx = Math.sign(pt[0] - from[0]), dy = Math.sign(pt[1] - from[1]); // direction toward the entity
    function at(d, o) { return [pt[0] - dx * d + (dy ? o : 0), pt[1] - dy * d + (dx ? o : 0)]; }
    var sw = 2.2, o = { stroke: col, sw: sw };
    function bar(d) { var a = at(d, -12), b = at(d, 12); D.line(g, [a, b], o); }
    function circle(d) { var c = at(d, 0); D.el('circle', { cx: c[0], cy: c[1], r: 8, fill: '#ffffff', stroke: col, 'stroke-width': sw }, g); }
    function crow() { var t = at(22, 0); D.line(g, [t, at(0, -13)], o); D.line(g, [t, at(0, 0)], o); D.line(g, [t, at(0, 13)], o); }
    if (kind === 'one') { bar(10); bar(18); }
    else if (kind === 'zeroOne') { bar(10); circle(26); }
    else if (kind === 'oneMany') { crow(); bar(30); }
    else { crow(); circle(34); }
  }
  function drawPanel(root, key) {
    var pn = P[key], g = D.el('g', { class: 'erd-panel', 'data-p': key }, root);
    D.el('rect', { x: 0, y: 0, width: pn.w, height: pn.h, rx: 22, fill: '#fdfcfa', stroke: '#d8d1c5', 'stroke-width': 3, class: 'erd-frame' }, g);
    var tw = D.measure(pn.title, 30, 700);
    D.el('rect', { x: 26, y: -22, width: tw + 28, height: 44, fill: '#f7f6f2' }, g);
    D.text(g, 40, -14, 30, pn.title, { w: 700 });
    pn.R.forEach(function (r) {
      var rg = D.el('g', { class: 'erd-rel' }, g);
      D.line(rg, r.p, { stroke: INK, sw: 2.2 });
      marker(rg, r.p[0], r.p[1], r.e[0], INK);
      marker(rg, r.p[r.p.length - 1], r.p[r.p.length - 2], r.e[1], INK);
      var lab = r.l2 ? r.n.replace(' ' + r.l2, '') : r.n;
      D.text(rg, r.l[0], r.l[1] - 22, 24, lab, { fill: '#6b655c', anchor: r.l[2] === 'middle' ? 'middle' : r.l[2] === 'end' ? 'end' : null, cls: 'erd-lab' });
      if (r.l2) D.text(rg, r.l[0], r.l[1] + 4, 24, r.l2, { fill: '#6b655c', anchor: 'middle', cls: 'erd-lab' });
    });
    Object.keys(pn.E).forEach(function (n) {
      var e = pn.E[n], b = e.b, eg = D.el('g', { class: 'erd-ent' + (e.ref ? ' is-ref' : '') }, g);
      var hh = e.st ? 72 : 48, col = e.ref ? MUTE : INK;
      D.el('rect', { x: b[0], y: b[1], width: b[2], height: b[3], fill: e.ref ? '#f3f0ea' : '#ffffff', stroke: col, 'stroke-width': 2.4, 'stroke-dasharray': e.ref ? '9 7' : null, rx: 3 }, eg);
      D.el('rect', { x: b[0], y: b[1], width: b[2], height: hh, fill: e.ref ? '#ece8e0' : '#f1ede5', stroke: col, 'stroke-width': 2.4, 'stroke-dasharray': e.ref ? '9 7' : null }, eg);
      if (e.st) D.text(eg, b[0] + b[2] / 2, b[1] + 6, 21, e.st, { anchor: 'middle', fill: '#6b655c', italic: 1 });
      D.text(eg, b[0] + b[2] / 2, b[1] + (e.st ? 34 : 11), 29, n, { anchor: 'middle', w: 700, fill: e.ref ? '#6b655c' : INK });
      var pk = D.text(eg, b[0] + 18, b[1] + hh + 14, 25, e.pk, { fill: e.ref ? '#6b655c' : INK, cls: 'erd-pk' });
      pk.setAttribute('text-decoration', 'underline');
    });
    return g;
  }

  // layouts (canvas px): overview and three focus views
  var L = {
    0: { a: [128, 286, 0.455], b: [128, 634, 0.455], c: [995, 286, 0.4332] },
    1: { a: [128, 290, 0.7228], b: [1508, 300, 0.1543], c: [1508, 452, 0.1543] },
    2: { b: [128, 290, 0.7228], a: [1508, 300, 0.1543], c: [1508, 452, 0.1543] },
    3: { c: [128, 286, 0.7228], a: [1508, 300, 0.1543], b: [1508, 452, 0.1543] }
  };
  function render(slide, step) {
    var svg = slide.querySelector('svg.erd');
    if (!svg.firstChild) {
      ['a', 'b', 'c'].forEach(function (k) { drawPanel(svg, k); });
      svg.addEventListener('click', function (ev) {
        var p = ev.target.closest('.erd-panel'); if (!p) return;
        var i = ['a', 'b', 'c'].indexOf(p.getAttribute('data-p')) + 1;
        var page = +slide.getAttribute('data-page') - 1, cur = window.Iyas.current;
        window.Iyas.go(page, cur.step === i ? 0 : i);
      });
    }
    var lay = L[step] || L[0];
    svg.querySelectorAll('.erd-panel').forEach(function (g) {
      var k = g.getAttribute('data-p'), t = lay[k];
      g.style.transform = 'translate(' + t[0] + 'px,' + t[1] + 'px) scale(' + t[2] + ')';
      g.classList.toggle('is-focus', step > 0 && ['a', 'b', 'c'][step - 1] === k);
      g.classList.toggle('is-context', step > 0 && ['a', 'b', 'c'][step - 1] !== k);
    });
    slide.classList.toggle('erd-focused', step > 0);
  }
  window.Iyas.register('erd', { steps: 4, render: render });
})();
