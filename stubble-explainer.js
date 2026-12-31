/* "What is stubble?" animated explainer – no external assets */
(function () {
  var root = document.getElementById('se-player');
  if (!root) return;
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var H = 440, GROUND = 340;
  /* wide stage: width follows the screen so the scene fills the page horizontally */
  var cw = root.clientWidth || 960, th = Math.max(260, Math.min(460, (window.innerHeight || 900) - 500));
  var W = Math.max(960, Math.round(H * cw / th)), CX = W / 2, K = W / 960;
  var SCENES = [
    { t: 0, name: '1 Oct · Harvest opens', cap: '1 October: paddy procurement opens in Punjab, and the harvest begins.' },
    { t: 5, name: 'Mid-Oct · Combines', cap: 'From mid-October, combine harvesters cut the crop and keep only the grain. Mandi arrivals pick up.' },
    { t: 12, name: 'Late Oct · Straw left', cap: 'Late October: stubble is left behind, short stalks still rooted in the soil plus loose straw spread by the combine.' },
    { t: 18, name: '25 Oct–15 Nov · Sow wheat', cap: 'Wheat sowing runs from 25 October to 15 November. After 15 November, yield falls by about 1.5 quintals an acre for each week of delay.' },
    { t: 24, name: 'By 15 Nov · Decide', cap: 'With days left, the farmer has three choices: A. mix the straw into the soil (in-situ), B. cut it and take it out of the field (ex-situ), or C. burn it.' }
  ];
  var T = 31;

  var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'se-stage', role: 'img', 'aria-label': 'Animated explainer: what is paddy stubble' });
  root.insertBefore(svg, root.firstChild);
  var defs = el('defs', {}, svg);
  var sky = el('linearGradient', { id: 'se-sky', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el('stop', { offset: 0, 'stop-color': '#bcd9ea' }, sky); el('stop', { offset: .75, 'stop-color': '#f7e9cf' }, sky);
  var soil = el('linearGradient', { id: 'se-soil', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el('stop', { offset: 0, 'stop-color': '#8d6b3c' }, soil); el('stop', { offset: 1, 'stop-color': '#5f4524' }, soil);
  var haze = el('linearGradient', { id: 'se-haze', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el('stop', { offset: 0, 'stop-color': '#8f9599', 'stop-opacity': .0 }, haze); el('stop', { offset: 1, 'stop-color': '#8f9599', 'stop-opacity': .55 }, haze);
  var clip = el('clipPath', { id: 'se-left' }, defs); el('rect', { x: 0, y: 0, width: W / 2, height: H }, clip);
  var clip2 = el('clipPath', { id: 'se-right' }, defs); el('rect', { x: W / 2, y: 0, width: W / 2, height: H }, clip2);

  el('rect', { width: W, height: H, fill: 'url(#se-sky)' }, svg);
  var sun = el('circle', { cx: W * .82, cy: 120, r: 38, fill: '#f2a07b', opacity: .9 }, svg);
  var hills = el('path', { d: 'M0 300 Q120 255 250 290 T520 280 T780 285 T960 270 V340 H0Z', fill: '#c9d6b0', opacity: .7, transform: 'scale(' + K + ' 1)' }, svg);

  /* ---------- field (zoomable) ---------- */
  var field = el('g', {}, svg);
  el('rect', { x: -200, y: GROUND, width: W + 400, height: H - GROUND + 40, fill: 'url(#se-soil)' }, field);
  el('rect', { x: -200, y: GROUND, width: W + 400, height: 6, fill: '#4f391d', opacity: .5 }, field);
  var strawLayer = el('g', {}, field);
  var stalks = [];
  var N = Math.round(46 * K);
  for (var i = 0; i < N; i++) {
    var x = 14 + i * (W - 28) / (N - 1) + (i % 2 ? 4 : -4);
    var h = 120 + ((i * 37) % 26);
    var g = el('g', {}, field);
    var stem = el('path', { stroke: '#b98c2c', 'stroke-width': 3.2, fill: 'none', 'stroke-linecap': 'round' }, g);
    var leaf = el('path', { stroke: '#a7a34b', 'stroke-width': 2.4, fill: 'none', 'stroke-linecap': 'round' }, g);
    var head = el('ellipse', { rx: 5, ry: 15, fill: '#e3b545' }, g);
    stalks.push({ x: x, h: h, g: g, stem: stem, leaf: leaf, head: head, phase: i * .7, cut: false, straw: null });
  }

  /* ---------- combine harvester ---------- */
  var combine = el('g', {}, field);
  el('rect', { x: 0, y: 214, width: 170, height: 84, rx: 10, fill: '#c63f25' }, combine);
  el('rect', { x: 70, y: 160, width: 74, height: 58, rx: 6, fill: '#d85a3e' }, combine);
  el('rect', { x: 80, y: 170, width: 54, height: 34, rx: 4, fill: '#cde7f2' }, combine);
  el('rect', { x: 8, y: 186, width: 50, height: 30, rx: 4, fill: '#a83420' }, combine);
  el('path', { d: 'M20 186 L-20 168 L-26 176 L14 196Z', fill: '#8d2b19' }, combine); // spout
  el('rect', { x: 168, y: 250, width: 70, height: 34, fill: '#6f7c82' }, combine); // header
  var reel = el('g', { transform: 'translate(214 252)' }, combine);
  el('circle', { r: 26, fill: 'none', stroke: '#e2e6e8', 'stroke-width': 3 }, reel);
  for (var r = 0; r < 6; r++) el('line', { x1: 0, y1: 0, x2: 0, y2: -26, stroke: '#e2e6e8', 'stroke-width': 3, transform: 'rotate(' + r * 60 + ')' }, reel);
  var w1 = el('g', { transform: 'translate(40 304)' }, combine);
  el('circle', { r: 34, fill: '#222' }, w1); el('circle', { r: 13, fill: '#8a8a8a' }, w1);
  for (r = 0; r < 4; r++) el('rect', { x: -3, y: -33, width: 6, height: 12, fill: '#444', transform: 'rotate(' + r * 90 + ')' }, w1);
  var w2 = el('g', { transform: 'translate(136 312)' }, combine);
  el('circle', { r: 26, fill: '#222' }, w2); el('circle', { r: 10, fill: '#8a8a8a' }, w2);
  var dust = el('g', {}, field);

  /* ---------- zoom labels (not scaled, anchors follow the zoom) ---------- */
  var labels = el('g', { opacity: 0 }, svg);
  function tag(text, sub, fill, tx, ty) {
    var g = el('g', {}, labels);
    var line = el('path', { stroke: '#17395b', 'stroke-width': 2, 'stroke-dasharray': '5 5', fill: 'none' }, g);
    var ring = el('circle', { r: 9, fill: 'none', stroke: fill, 'stroke-width': 3 }, g);
    var dot = el('circle', { r: 4, fill: fill }, g);
    var w = Math.max(text.length * 10.2, sub.length * 7.4) + 36;
    el('rect', { x: tx - w / 2, y: ty - 26, width: w, height: 54, rx: 8, fill: fill }, g);
    var t1 = el('text', { x: tx, y: ty - 2, 'text-anchor': 'middle', class: 'se-t' }, g); t1.textContent = text;
    var t2 = el('text', { x: tx, y: ty + 18, 'text-anchor': 'middle', class: 'se-sub' }, g); t2.textContent = sub;
    return { g: g, line: line, ring: ring, dot: dot, tx: tx, ty: ty };
  }
  var tagA = tag('Stubble', 'straw stalks still rooted in the soil', '#17395b', CX - 230, 120);
  var tagB = tag('Loose paddy straw', 'cut and spread by the combine', '#cb3600', CX + 220, 120);
  function placeTag(tg, x, y, s, z) {
    var X = CX + (x - CX) * s, Y = (GROUND - GROUND * s + z * 30) + y * s;
    tg.ring.setAttribute('cx', X); tg.ring.setAttribute('cy', Y);
    tg.dot.setAttribute('cx', X); tg.dot.setAttribute('cy', Y);
    tg.line.setAttribute('d', 'M' + tg.tx + ' ' + (tg.ty + 28) + ' L' + X + ' ' + (Y - 10));
  }

  /* ---------- deadline overlay ---------- */
  var dlWrap = el('g', { transform: 'translate(' + (CX - 480) + ' 0)' }, svg);
  var dl = el('g', { opacity: 0 }, dlWrap);
  el('rect', { x: 110, y: 90, width: 740, height: 230, rx: 14, fill: '#fff', opacity: .96 }, dl);
  var dlt = el('text', { x: 480, y: 140, 'text-anchor': 'middle', class: 'se-h' }, dl); dlt.textContent = 'The clock is ticking';
  el('rect', { x: 160, y: 190, width: 640, height: 18, rx: 9, fill: '#eef1f3' }, dl);
  var dlFill = el('rect', { x: 160, y: 190, width: 0, height: 18, rx: 9, fill: '#cb3600' }, dl);
  var a = el('text', { x: 160, y: 245, class: 'se-s' }, dl); a.textContent = 'Paddy harvest';
  var b = el('text', { x: 800, y: 245, 'text-anchor': 'end', class: 'se-s' }, dl); b.textContent = 'Wheat sowing';
  var mid = el('text', { x: 480, y: 290, 'text-anchor': 'middle', class: 'se-r' }, dl); mid.textContent = 'Only a few weeks to clear the field';
  var clock = el('g', { transform: 'translate(480 245)' }, dl);
  el('circle', { r: 22, fill: '#fff', stroke: '#17395b', 'stroke-width': 3 }, clock);
  var hand = el('line', { x1: 0, y1: 0, x2: 0, y2: -15, stroke: '#cb3600', 'stroke-width': 3, 'stroke-linecap': 'round' }, clock);

  /* ---------- choice: three options ---------- */
  var choice = el('g', { opacity: 0 }, svg);
  var P = W / 3, KP = P / 320;
  [0, 1, 2].forEach(function (k) { var c = el('clipPath', { id: 'se-c' + k }, defs); el('rect', { x: k * P, y: 0, width: P, height: H }, c); });
  /* A: mix into soil (in-situ) */
  var A = el('g', { 'clip-path': 'url(#se-c0)' }, choice);
  el('rect', { x: 0, y: 0, width: P, height: GROUND, fill: '#d6ebf2' }, A);
  el('rect', { x: 0, y: GROUND, width: P, height: H - GROUND, fill: '#6e5230' }, A);
  var mixed = [];
  for (i = 0; i < Math.round(18 * KP); i++) mixed.push({ p: el('path', { stroke: '#d8b35a', 'stroke-width': 3, 'stroke-linecap': 'round' }, A), k: i });
  var sprouts = [];
  for (i = 0; i < Math.round(13 * KP); i++) sprouts.push(el('path', { stroke: '#4f9a3a', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }, A));
  /* B: cut and take out (ex-situ) */
  var B = el('g', { 'clip-path': 'url(#se-c1)' }, choice);
  el('rect', { x: P, y: 0, width: P, height: GROUND, fill: '#e3edf2' }, B);
  el('rect', { x: P, y: GROUND, width: P, height: H - GROUND, fill: '#7a5c35' }, B);
  for (i = 0; i < Math.round(14 * KP); i++) el('path', { d: 'M' + (P + 10 + i * 22) + ' ' + GROUND + ' l2 -10', stroke: '#b98c2c', 'stroke-width': 3 }, B);
  var bales = [];
  for (i = 0; i < 3; i++) { var bg = el('g', {}, B); el('rect', { x: 0, y: -34, width: 46, height: 34, rx: 5, fill: '#e2b546', stroke: '#b98c2c', 'stroke-width': 2 }, bg); el('line', { x1: 0, y1: -17, x2: 46, y2: -17, stroke: '#b98c2c', 'stroke-width': 2 }, bg); bales.push(bg); }
  var truck = el('g', {}, B);
  el('rect', { x: 0, y: 270, width: 120, height: 40, rx: 4, fill: '#2f5f86' }, truck);
  for (i = 0; i < 2; i++) { el('rect', { x: 8 + i * 54, y: 236, width: 48, height: 34, rx: 5, fill: '#e2b546', stroke: '#b98c2c', 'stroke-width': 2 }, truck); }
  el('rect', { x: 124, y: 262, width: 52, height: 48, rx: 6, fill: '#c63f25' }, truck);
  el('rect', { x: 140, y: 270, width: 28, height: 18, rx: 3, fill: '#cde7f2' }, truck);
  el('circle', { cx: 30, cy: 318, r: 14, fill: '#222' }, truck); el('circle', { cx: 150, cy: 318, r: 14, fill: '#222' }, truck);
  var arrow = el('g', {}, B); el('path', { d: 'M' + (P * 1.5 - 85) + ' 205 h170 l-12 -10 M' + (P * 1.5 + 85) + ' 205 l-12 10', stroke: '#2f5f86', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }, arrow);
  var at = el('text', { x: P * 1.5, y: 192, 'text-anchor': 'middle', class: 'se-s' }, arrow); at.textContent = 'to industry and fuel';
  /* C: burn */
  var C = el('g', { 'clip-path': 'url(#se-c2)' }, choice);
  el('rect', { x: 2 * P, y: 0, width: P, height: H, fill: '#d9d4c9' }, C);
  el('rect', { x: 2 * P, y: GROUND, width: P, height: H - GROUND, fill: '#3e2d18' }, C);
  var hazeR = el('rect', { x: 2 * P, y: 0, width: P, height: GROUND, fill: 'url(#se-haze)', opacity: 0 }, C);
  var flames = [], smoke = [];
  for (i = 0; i < Math.round(6 * KP); i++) flames.push(el('path', { fill: i % 2 ? '#f08a2c' : '#e2531f', opacity: .95 }, C));
  for (i = 0; i < 12; i++) smoke.push({ c: el('circle', { fill: '#7f878b', opacity: 0 }, C), seed: i * 1.37 });
  [1, 2].forEach(function (k) { el('line', { x1: k * P, y1: 0, x2: k * P, y2: H, stroke: '#fff', 'stroke-width': 4 }, choice); });
  function badge(cx, letter, title, sub, fill) {
    var g = el('g', {}, choice);
    el('rect', { x: cx - 138, y: 26, width: 276, height: 62, rx: 10, fill: fill }, g);
    el('circle', { cx: cx - 106, cy: 57, r: 17, fill: '#fff' }, g);
    var l = el('text', { x: cx - 106, y: 63, 'text-anchor': 'middle', class: 'se-letter' }, g); l.textContent = letter; l.setAttribute('fill', fill);
    var t = el('text', { x: cx - 78, y: 53, class: 'se-t' }, g); t.textContent = title;
    var u = el('text', { x: cx - 78, y: 74, class: 'se-sub' }, g); u.textContent = sub;
    return g;
  }
  var bA = badge(P / 2, 'A', 'Mix it into the soil', 'In-situ management', '#348e85');
  var bB = badge(P * 1.5, 'B', 'Cut and take it out', 'Ex-situ management', '#204b75');
  var bC = badge(P * 2.5, 'C', 'Burn it', 'Fast, but costly for everyone', '#cb3600');

  /* ---------- UI ---------- */
  var cap = root.querySelector('.se-caption'), btn = root.querySelector('.se-play');
  var track = root.querySelector('.se-track'), fill = root.querySelector('.se-fill'), marks = root.querySelector('.se-marks');
  SCENES.forEach(function (s, k) {
    var m = document.createElement('button'); m.type = 'button'; var parts = s.name.split(' · '); m.innerHTML = '<b>' + parts[0] + '</b><span>' + (parts[1] || '') + '</span>';
    m.style.left = (s.t / T * 100) + '%';
    m.onclick = function () { seek(s.t + .01); };
    marks.appendChild(m);
  });

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ease(v) { v = clamp(v, 0, 1); return v < .5 ? 2 * v * v : 1 - Math.pow(-2 * v + 2, 2) / 2; }
  function seg(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }

  var t = 0, playing = !reduce, last = null, started = false;
  function render(time) {
    /* sun */
    sun.setAttribute('cy', 150 - ease(seg(time, 0, 5)) * 40);
    /* combine position */
    var cx = -260 + ease(seg(time, 5, 11.5)) * (W + 340);
    combine.setAttribute('transform', 'translate(' + cx + ' 0)');
    var spin = time * 260;
    reel.setAttribute('transform', 'translate(214 252) rotate(' + spin + ')');
    w1.setAttribute('transform', 'translate(40 304) rotate(' + spin + ')');
    w2.setAttribute('transform', 'translate(136 312) rotate(' + spin * 1.3 + ')');
    var cutX = cx + 236;
    /* stalks */
    stalks.forEach(function (s, k) {
      var cut = time >= 5 && s.x < cutX;
      var sway = Math.sin(time * 1.6 + s.phase) * (cut ? 0 : 5);
      var hh = cut ? 30 : s.h;
      var top = GROUND - hh;
      s.stem.setAttribute('d', 'M' + s.x + ' ' + GROUND + ' Q' + (s.x + sway * .3) + ' ' + (GROUND - hh / 2) + ' ' + (s.x + sway) + ' ' + top);
      s.leaf.setAttribute('d', cut ? '' : 'M' + s.x + ' ' + (GROUND - hh * .45) + ' q' + (14 + sway) + ' -18 ' + (28 + sway) + ' -16');
      s.head.setAttribute('cx', s.x + sway + 4); s.head.setAttribute('cy', top - 4);
      s.head.setAttribute('transform', 'rotate(' + (18 + sway) + ' ' + (s.x + sway + 4) + ' ' + (top - 4) + ')');
      s.head.setAttribute('opacity', cut ? 0 : 1);
      if (cut && !s.straw) {
        s.straw = el('path', { stroke: '#e6c46c', 'stroke-width': 3.4, 'stroke-linecap': 'round', d: 'M' + (s.x + 3) + ' ' + (GROUND - 2 - (k % 2) * 2) + ' l' + (14 + (k % 3) * 2) + ' ' + (-(1 + k % 2)) }, strawLayer);
      }
      if (!cut && s.straw) { strawLayer.removeChild(s.straw); s.straw = null; }
    });
    /* dust/straw spray behind combine */
    while (dust.firstChild) dust.removeChild(dust.firstChild);
    if (time > 5 && time < 11.5) {
      for (var p = 0; p < 10; p++) {
        var ph = (time * 3 + p * .37) % 1;
        el('line', { x1: cx - 20 - ph * 70, y1: 180 + ph * 150 + (p % 3) * 6, x2: cx - 10 - ph * 70, y2: 176 + ph * 150 + (p % 3) * 6, stroke: '#e1c06a', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 1 - ph }, dust);
      }
    }
    /* zoom on stubble */
    var z = ease(seg(time, 12, 13.5)) * (1 - ease(seg(time, 17.2, 18)));
    var s = 1 + z * 2.2;
    field.setAttribute('transform', 'translate(' + (CX - CX * s) + ' ' + (GROUND - GROUND * s + z * 30) + ') scale(' + s + ')');
    hills.setAttribute('opacity', .7 * (1 - z));
    labels.setAttribute('opacity', ease(seg(time, 13.4, 14.2)) * (1 - seg(time, 17.2, 17.8)));
    var ia = Math.round((CX - 54 - 14) / ((W - 28) / (N - 1))), sa = stalks[ia], sb = stalks[ia + 4];
    placeTag(tagA, sa.x, GROUND - 18, s, z);
    placeTag(tagB, sb.x + 11, GROUND - 4, s, z);
    tagA.g.setAttribute('opacity', ease(seg(time, 13.4, 14)));
    tagB.g.setAttribute('opacity', ease(seg(time, 14.6, 15.2)));
    /* deadline */
    var dlo = ease(seg(time, 18, 18.7)) * (1 - ease(seg(time, 23.3, 24)));
    dl.setAttribute('opacity', dlo);
    dl.setAttribute('transform', 'translate(0 ' + (1 - dlo) * 20 + ')');
    var prog = ease(seg(time, 18.6, 22.5));
    dlFill.setAttribute('width', 640 * prog);
    hand.setAttribute('transform', 'rotate(' + prog * 720 + ')');
    /* choice */
    var co = ease(seg(time, 24, 24.8));
    choice.setAttribute('opacity', co);
    var ct = time - 24;
    [bA, bB, bC].forEach(function (g, k) { var v = ease(seg(time, 24.4 + k * .5, 25 + k * .5)); g.setAttribute('opacity', v); g.setAttribute('transform', 'translate(0 ' + (1 - v) * -14 + ')'); });
    var sink = ease(seg(time, 25, 27));
    mixed.forEach(function (m) {
      var x = 14 + m.k * 17, y = GROUND - 3 + sink * (16 + (m.k % 4) * 9);
      m.p.setAttribute('d', 'M' + x + ' ' + y + ' l14 ' + (-2 - (m.k % 3)));
    });
    sprouts.forEach(function (sp, k) {
      var x = 18 + k * 23, gh = 6 + 30 * ease(seg(time, 26.5 + (k % 5) * .2, 29 + (k % 5) * .2));
      sp.setAttribute('d', 'M' + x + ' ' + GROUND + ' q-3 ' + (-gh / 2) + ' 2 ' + (-gh) + ' M' + x + ' ' + (GROUND - gh * .4) + ' q8 -6 12 -4');
    });
    var load = ease(seg(time, 25, 27.2));
    bales.forEach(function (bg, k) { bg.setAttribute('transform', 'translate(' + (P + (P - 218) / 2 + k * 86) + ' ' + GROUND + ')'); bg.setAttribute('opacity', 1 - ease(seg(time, 26.2 + k * .25, 26.8 + k * .25))); });
    truck.setAttribute('transform', 'translate(' + (P - 190 + load * (P / 2 + 61) + ease(seg(time, 27.4, 30)) * (P / 2 + 120)) + ' 0)');
    arrow.setAttribute('opacity', ease(seg(time, 27.4, 28)));
    flames.forEach(function (f, k) {
      var fx = 2 * P + 34 + k * 52, fh = 40 + 26 * Math.abs(Math.sin(time * 5 + k)) + (k % 3) * 8;
      f.setAttribute('d', 'M' + (fx - 18) + ' ' + GROUND + ' Q' + (fx - 12) + ' ' + (GROUND - fh * .6) + ' ' + (fx + Math.sin(time * 6 + k) * 6) + ' ' + (GROUND - fh) + ' Q' + (fx + 12) + ' ' + (GROUND - fh * .6) + ' ' + (fx + 18) + ' ' + GROUND + 'Z');
    });
    smoke.forEach(function (sm) {
      var ph = ((ct * .35 + sm.seed) % 1 + 1) % 1;
      sm.c.setAttribute('cx', 2 * P + 30 + (sm.seed * 97) % (P - 60) + ph * 40);
      sm.c.setAttribute('cy', GROUND - 40 - ph * 200);
      sm.c.setAttribute('r', 12 + ph * 30);
      sm.c.setAttribute('opacity', ct > 0 ? .5 * (1 - ph) : 0);
    });
    hazeR.setAttribute('opacity', clamp(ct / 4, 0, 1));
    /* ui */
    var idx = 0; SCENES.forEach(function (sc, k) { if (time >= sc.t) idx = k; });
    if (cap.dataset.i !== String(idx)) { cap.dataset.i = idx; cap.classList.remove('in'); void cap.offsetWidth; cap.textContent = SCENES[idx].cap; cap.classList.add('in'); }
    [].forEach.call(marks.children, function (m, k) { m.classList.toggle('on', k === idx); });
    fill.style.width = (time / T * 100) + '%';
  }
  function loop(now) {
    if (last === null) last = now;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (playing) { t += dt; if (t >= T) t = 0; render(t); }
    requestAnimationFrame(loop);
  }
  function seek(v) { t = clamp(v, 0, T - .01); render(t); }
  function setPlay(v) { playing = v; btn.textContent = v ? '❚❚' : '▶'; btn.setAttribute('aria-label', v ? 'Pause' : 'Play'); }
  btn.onclick = function () { setPlay(!playing); };
  var dragging = false;
  function fromEvent(e) { var r = track.getBoundingClientRect(); var x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left; seek(x / r.width * T); }
  track.addEventListener('pointerdown', function (e) { dragging = true; fromEvent(e); track.setPointerCapture(e.pointerId); });
  track.addEventListener('pointermove', function (e) { if (dragging) fromEvent(e); });
  track.addEventListener('pointerup', function () { dragging = false; });

  if (reduce) { seek(14.8); setPlay(false); }
  else render(0);
  /* start when visible */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting && !started) { started = true; last = null; requestAnimationFrame(loop); } });
  }, { threshold: .35 }) : null;
  if (io) io.observe(root); else requestAnimationFrame(loop);
  root.seTime = function (v) { setPlay(false); seek(v); }; /* used for testing */
})();
