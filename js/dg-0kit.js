/* Shared helpers for data-driven SVG diagrams (no dependencies). */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]); });
    if (text !== undefined) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  // baseline from a text-box top (extracted coordinates use top + 0.77 × size)
  function bl(top, size) { return top + 0.77 * size; }
  function text(parent, x, top, size, str, o) {
    o = o || {};
    return el('text', { x: x, y: bl(top, size).toFixed(1), 'font-size': size, 'font-weight': o.w || 400, fill: o.fill || '#161514',
      'text-anchor': o.anchor || null, 'font-family': o.serif ? 'Thmanyah Serif Display, serif' : 'Thmanyah Sans, sans-serif',
      class: o.cls || null, 'font-style': o.italic ? 'italic' : null }, parent, str);
  }
  function pts(a) { return a.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L'); }
  function line(parent, points, o) {
    o = o || {};
    return el('path', { d: 'M' + pts(points), fill: 'none', stroke: o.stroke || '#161514', 'stroke-width': o.sw || 1.33,
      'stroke-dasharray': o.dash || null, class: o.cls || null, 'stroke-linejoin': 'round' }, parent);
  }
  // arrowheads: open "V" (UML dependency / reply) or filled triangle (synchronous message / transition)
  function head(parent, tip, dir, o) {
    o = o || {};
    var L = o.len || 14, W = (o.wid || 13) / 2, x = tip[0], y = tip[1], a, b;
    if (dir === 'down') { a = [x - W, y - L]; b = [x + W, y - L]; }
    else if (dir === 'up') { a = [x - W, y + L]; b = [x + W, y + L]; }
    else if (dir === 'left') { a = [x + L, y - W]; b = [x + L, y + W]; }
    else { a = [x - L, y - W]; b = [x - L, y + W]; }
    if (o.filled) return el('path', { d: 'M' + pts([a, tip, b]) + 'Z', fill: o.stroke || '#161514', stroke: o.stroke || '#161514', 'stroke-width': 1, class: o.cls || null }, parent);
    return el('path', { d: 'M' + pts([a, tip, b]), fill: 'none', stroke: o.stroke || '#161514', 'stroke-width': o.sw || 1.33, class: o.cls || null }, parent);
  }
  function measure(str, size, weight) {
    var c = measure.c || (measure.c = document.createElement('canvas').getContext('2d'));
    c.font = (weight || 400) + ' ' + size + 'px "Thmanyah Sans"';
    return c.measureText(str).width;
  }
  window.DG = { NS: NS, el: el, text: text, line: line, head: head, bl: bl, measure: measure };
})();
