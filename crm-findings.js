(function () {
  const host = document.getElementById('fd-chart');
  if (!host) return;
  // District values read from the district comparison chart (approximate).
  // [district, machines distributed 2022-23, % change in burnt area 2021-23; positive = burnt area rose]
  const D = [['SAS Nagar',500,26],['SBS Nagar',720,26.3],['Rupnagar',500,22],['Hoshiarpur',970,20],['Kapurthala',1000,18.8],['Malerkotla',120,15.8],['Fatehgarh Sahib',830,16.6],['Jalandhar',1600,16.2],['Barnala',1800,14.6],['Ludhiana',2300,14.6],['Patiala',2800,16.6],['Amritsar',1650,23.2],['Tarn Taran',2230,26.2],['Gurdaspur',2900,25.6],['Faridkot',1250,12.6],['Mansa',1180,8.4],['Moga',2280,8.3],['Fazilka',1960,5.8],['Pathankot',180,3.8],['Firozpur',4030,5.3],['Sangrur',4270,3],['Muktsar',1350,-4.4],['Bathinda',1760,-3.8]];
  const W = 640, H = 480, L = 64, R = 18, T = 22, B = 56, XMAX = 4500, YMIN = -10, YMAX = 30;
  const x = v => L + v / XMAX * (W - L - R), y = v => T + (YMAX - v) / (YMAX - YMIN) * (H - T - B);
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Scatter chart of 23 Punjab districts. Horizontal axis: machines distributed in 2022 and 2023. Vertical axis: change in burnt area from 2021 to 2023, where above zero means burnt area rose. Burnt area rose in 21 districts and fell in 2. Districts with similar machine numbers show very different changes.');
  const el = (t, a, p, txt) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); (p || svg).appendChild(e); if (txt != null) e.textContent = txt; return e; };

  // zones: fell (below zero) is shaded
  el('rect', { x: L, y: y(0), width: W - L - R, height: y(YMIN) - y(0), fill: '#e8f0f6' });
  // grid + y labels
  for (let v = YMIN; v <= YMAX; v += 10) {
    el('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), stroke: v === 0 ? '#16314a' : '#e3e9ed', 'stroke-width': v === 0 ? 1.6 : 1 });
    el('text', { x: L - 10, y: y(v) + 4, 'text-anchor': 'end', class: 'fd-ax' }, null, (v > 0 ? '+' : '') + v + '%');
  }
  for (let v = 0; v <= XMAX; v += 1000) el('text', { x: x(v), y: H - B + 20, 'text-anchor': 'middle', class: 'fd-ax' }, null, v.toLocaleString('en-IN'));
  el('text', { x: (L + W - R) / 2, y: H - 10, 'text-anchor': 'middle', class: 'fd-axt' }, null, 'Machines received, 2022–23 (Super Seeders + Surface Seeders) →');
  el('text', { x: 16, y: (T + H - B) / 2, 'text-anchor': 'middle', class: 'fd-axt', transform: `rotate(-90 16 ${(T + H - B) / 2})` }, null, 'Change in burnt area, 2021–23 (rise ↑ / fall ↓)');
  el('text', { x: L + 8, y: y(0) - 8, class: 'fd-zone' }, null, 'Burnt area rose ↑');
  el('text', { x: L + 8, y: y(0) + 18, class: 'fd-zone' }, null, 'Burnt area fell ↓');

  // trend line (least squares across all 23 districts)
  const n = D.length, mx = D.reduce((s, d) => s + d[1], 0) / n, my = D.reduce((s, d) => s + d[2], 0) / n;
  const sl = D.reduce((s, d) => s + (d[1] - mx) * (d[2] - my), 0) / D.reduce((s, d) => s + (d[1] - mx) ** 2, 0), ic = my - sl * mx;
  el('line', { x1: x(0), x2: x(XMAX), y1: y(ic), y2: y(ic + sl * XMAX), stroke: '#7a8a92', 'stroke-width': 1.8, 'stroke-dasharray': '6 4' });

  // pair: same machines, different result
  const tt = D.find(d => d[0] === 'Tarn Taran'), mg = D.find(d => d[0] === 'Moga'), bx = x(2060);
  el('line', { x1: bx, x2: bx, y1: y(tt[2]), y2: y(mg[2]), stroke: '#cb3200', 'stroke-width': 2 });
  el('line', { x1: bx, x2: bx + 10, y1: y(tt[2]), y2: y(tt[2]), stroke: '#cb3200', 'stroke-width': 2 });
  el('line', { x1: bx, x2: bx + 10, y1: y(mg[2]), y2: y(mg[2]), stroke: '#cb3200', 'stroke-width': 2 });
  const cx = x(2450), cy = y(4.8), g = el('g', {});
  el('path', { d: `M${cx + 14} ${cy} L${x(mg[1]) + 3} ${y(mg[2]) + 9}`, stroke: '#cb3200', 'stroke-width': 1.5, fill: 'none' }, g);
  el('rect', { x: cx, y: cy, width: 150, height: 42, rx: 4, fill: '#cb3200' }, g);
  el('text', { x: cx + 10, y: cy + 17, class: 'fd-ct' }, g, 'Same machines,');
  el('text', { x: cx + 10, y: cy + 33, class: 'fd-ct' }, g, '3× the difference');

  // most machines ring
  el('rect', { x: x(3800), y: y(5.3) - 17, width: x(4420) - x(3800), height: y(3) - y(5.3) + 34, rx: 16, fill: 'none', stroke: '#16314a', 'stroke-width': 1.4, 'stroke-dasharray': '3 3' });
  el('text', { x: x(4300), y: y(5.3) - 24, 'text-anchor': 'end', class: 'fd-lb fd-lb-st' }, null, 'Most machines');

  // dots
  const hi = { 'Tarn Taran': 1, 'Moga': 1 }, st = { 'Sangrur': 1, 'Firozpur': 1, 'Pathankot': 1 }, fell = { 'Muktsar': 1, 'Bathinda': 1 };
  const labelLeft = { 'Sangrur': 1, 'Firozpur': 1, 'Muktsar': 1, 'Tarn Taran': 0 };
  D.forEach(([name, a, b]) => {
    const key = hi[name] ? 'hi' : st[name] ? 'st' : fell[name] ? 'fl' : 'ot';
    const c = { hi: '#cb3200', st: '#16314a', fl: '#1d5f86', ot: '#8fb4d0' }[key];
    const dot = el('circle', { cx: x(a), cy: y(b), r: key === 'ot' ? 5.5 : 7, fill: c, stroke: '#fff', 'stroke-width': 1.5, tabindex: 0 });
    el('title', {}, dot, `${name}: ${a.toLocaleString('en-IN')} machines, burnt area ${b > 0 ? 'up' : 'down'} ${Math.abs(b)}%`);
    if (key !== 'ot') {
      const left = !!labelLeft[name];
      el('text', { x: x(a) + (left ? -11 : 11), y: y(b) + 4, 'text-anchor': left ? 'end' : 'start', class: 'fd-lb ' + (key === 'hi' ? 'fd-lb-hi' : key === 'st' ? 'fd-lb-st' : 'fd-lb-fl') }, null, name);
    }
  });
  host.appendChild(svg);
})();
