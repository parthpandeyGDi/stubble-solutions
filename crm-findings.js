(function () {
  const host = document.getElementById('fd-chart');
  if (!host) return;
  // District values read from the district comparison chart (approximate)
  const D = [['SAS Nagar',500,26],['SBS Nagar',720,26.3],['Rupnagar',500,22],['Hoshiarpur',970,20],['Kapurthala',1000,18.8],['Malerkotla',120,15.8],['Fatehgarh Sahib',830,16.6],['Jalandhar',1600,16.2],['Barnala',1800,14.6],['Ludhiana',2300,14.6],['Patiala',2800,16.6],['Amritsar',1650,23.2],['Tarn Taran',2230,26.2],['Gurdaspur',2900,25.6],['Faridkot',1250,12.6],['Mansa',1180,8.4],['Moga',2280,8.3],['Fazilka',1960,5.8],['Pathankot',180,3.8],['Firozpur',4030,5.3],['Sangrur',4270,3],['Muktsar',1350,-4.4],['Bathinda',1760,-3.8]];
  const W = 760, H = 540, L = 58, R = 24, T = 24, B = 54;
  const x = v => L + v / 4500 * (W - L - R), y = v => T + (30 - v) / 40 * (H - T - B);
  const NS = 'http://www.w3.org/2000/svg';
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; };
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Scatter chart of Punjab districts: machines distributed in 2022 and 2023 against change in burnt area from 2021 to 2023. Districts with similar machine numbers show very different changes.');
  // grid
  for (let v = -10; v <= 30; v += 10) { el('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), stroke: v === 0 ? '#9aa9b2' : '#e6ebee', 'stroke-width': v === 0 ? 1.4 : 1 }); const t = el('text', { x: L - 10, y: y(v) + 4, 'text-anchor': 'end', class: 'fd-ax' }); t.textContent = v + '%'; }
  for (let v = 0; v <= 4500; v += 1000) { const t = el('text', { x: x(v), y: H - B + 20, 'text-anchor': 'middle', class: 'fd-ax' }); t.textContent = v.toLocaleString('en-IN'); }
  let t = el('text', { x: (L + W - R) / 2, y: H - 10, 'text-anchor': 'middle', class: 'fd-axt' }); t.textContent = 'Super Seeders + Surface Seeders distributed, 2022–23 →';
  t = el('text', { x: 16, y: (T + H - B) / 2, 'text-anchor': 'middle', class: 'fd-axt', transform: `rotate(-90 16 ${(T + H - B) / 2})` }); t.textContent = 'Change in burnt area, 2021–23 →';
  // highlight band: same machines
  el('rect', { x: x(2150), y: T, width: x(2380) - x(2150), height: H - T - B, fill: '#cb3200', opacity: .07 });
  // bracket between Tarn Taran and Moga
  el('line', { x1: x(2110), x2: x(2110), y1: y(26.2), y2: y(8.3), stroke: '#cb3200', 'stroke-width': 2, 'stroke-dasharray': '4 3' });
  el('line', { x1: x(2110), x2: x(2190), y1: y(26.2), y2: y(26.2), stroke: '#cb3200', 'stroke-width': 2 });
  el('line', { x1: x(2110), x2: x(2190), y1: y(8.3), y2: y(8.3), stroke: '#cb3200', 'stroke-width': 2 });
  const g = el('g', { class: 'fd-callout' }); el('rect', { x: x(2650), y: y(12.2), width: 172, height: 42, rx: 4, fill: '#cb3200' }, g);
  el('path', { d: `M${x(2650)} ${y(12.2) + 21} L${x(2560)} ${y(8.3) - 2}`, stroke: '#cb3200', 'stroke-width': 1.5, fill: 'none' }, g);
  t = el('text', { x: x(2650) + 10, y: y(12.2) + 17, class: 'fd-ct' }, g); t.textContent = 'Same number of machines,';
  t = el('text', { x: x(2650) + 10, y: y(12.2) + 33, class: 'fd-ct' }, g); t.textContent = '~3× different result';
  // most machines callout
  el('rect', { x: x(3950), y: y(5.3) - 26, width: x(4330) - x(3950), height: y(3) - y(5.3) + 40, rx: 18, fill: 'none', stroke: '#16314a', 'stroke-dasharray': '3 3' });
  const hi = { 'Tarn Taran': 1, 'Moga': 1 }, strong = { 'Sangrur': 1, 'Firozpur': 1, 'Pathankot': 1 };
  D.forEach(([n, a, b]) => {
    const c = hi[n] ? '#cb3200' : strong[n] ? '#16314a' : '#5f95bd';
    el('circle', { cx: x(a), cy: y(b), r: hi[n] || strong[n] ? 7 : 5.5, fill: c, stroke: '#fff', 'stroke-width': 1.5 });
    const right = !(a > 3900 || n === 'SAS Nagar');
    const lt = el('text', { x: x(a) + (right ? 9 : -9), y: y(b) + 4, 'text-anchor': right ? 'start' : 'end', class: hi[n] ? 'fd-lb fd-lb-hi' : strong[n] ? 'fd-lb fd-lb-st' : 'fd-lb' }); lt.textContent = n;
  });
  t = el('text', { x: x(4140), y: y(5.3) - 34, 'text-anchor': 'middle', class: 'fd-lb fd-lb-st' }); t.textContent = 'Most machines';
  host.appendChild(svg);
})();
