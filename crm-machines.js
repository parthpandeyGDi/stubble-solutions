(function () {
  const host = document.querySelector('.mf');
  if (!host) return;
  const JOBS = [
    { n: 1, t: 'Spread It', when: 'During and just after harvest', c: '#204b75', d: 'Prepare the straw so the next machine can work.', aff: ['l'], done: 'The combine leaves loose straw in heaps. It is chopped and spread evenly, so the sowing machine does not clog. The Super Seeder does this itself.' },
    { n: 2, t: 'Sow Through It', when: 'At wheat sowing', c: '#348e85', d: 'Sow wheat while the straw stays on top as mulch.', aff: ['l', 's'], done: 'Wheat is sown straight into the field with the stubble and straw still on it. Nothing is removed. The straw is either dropped back on top as a mulch cover or partly mixed in.' },
    { n: 3, t: 'Mix It In', when: 'Before or at wheat sowing', c: '#8f3f4f', d: 'Work the straw into the soil.', aff: ['l', 's'], done: 'The soil is tilled or turned over, so both the stubble and the loose straw end up inside the soil. Super and Smart Seeders sow in the same pass; a plough needs a separate sowing pass.' }
  ];
  const M = [
    { j: 0, name: 'Super SMS', spec: {hp:'10–12 hp extra from the combine',rate:'1 acre/hr',sub:'₹54,290',hire:'+₹300–500/acre',fuel:'2–3 l/hr',units:'5,972'}, pros: ['Spreads straw evenly as the paddy is cut', 'Lets Happy, Smart and Surface Seeders work well'], cons: ['An added cost for combine owners', 'Cannot sow; another machine must follow', 'Some farmers wrongly believe it causes grain loss'], tag: 'Fitted on the combine', v: 'combine', imp: 'sms', out: 'spread', ph:[0], what: 'Chops and spreads loose straw as the paddy is harvested.', stage: 'During paddy harvest', plan: 'Must be followed by a sowing machine.', result: 'Straw spread evenly' },
    { j: 0, name: 'Straw chopper / mulcher', spec: {hp:'45–50 hp',rate:'0.75–1 acre/hr',sub:'₹74,000–1,34,000',hire:'₹1,200/acre',fuel:'6–7 l/hr',units:'14,002'}, pros: ['Leaves fine, evenly spread straw', 'Works where the combine had no Super SMS'], cons: ['An extra pass: more diesel and time', 'Cannot sow; another machine must follow'], tag: 'Tractor-drawn', v: 'tractor', imp: 'mulcher', out: 'spread', ph:[1], n:'1,721', what: 'Cuts the straw into small pieces and spreads it evenly.', stage: 'After harvest, before sowing', plan: 'Plan the sowing machine that follows.', result: 'Straw chopped and spread' },
    { j: 1, name: 'Happy Seeder', spec: {hp:'45–50 hp',rate:'0.9 acre/hr',sub:'₹74,000–82,000',hire:'₹1,300/acre',fuel:'5–6 l/hr',units:'13,540'}, pros: ['Sows in one pass, with no burning or tillage', 'Mulch keeps moisture in and weeds down'], cons: ['Clogs if straw is wet, heavy or uneven', 'Demand is falling, and many units went out of use early', 'Can bring rodent and pest problems under the mulch'], tag: 'Tractor-drawn', v: 'tractor', imp: 'tines', out: 'mulch', ph:[2], what: 'Cuts and lifts the straw, sows wheat into the bare soil and drops the straw back over the seed as mulch.', stage: 'At wheat sowing', plan: 'Needs evenly spread straw.', result: 'Seed in soil, straw on top' },
    { j: 1, name: 'Surface Seeder', pros: ['Lowest cost per acre of the sowing options', 'Runs on a 40 hp tractor'], cons: ['Needs irrigation straight after sowing', 'Still new, with limited field data'], tag: 'Tractor-drawn, 40 hp', v: 'tractor', imp: 'surface', out: 'surface', ph:[1,2], what: 'Broadcasts seed and fertiliser, then cuts and spreads straw over it.', stage: 'At wheat sowing', plan: 'Irrigate straight after sowing.', result: 'Seed on surface, under straw' },
    { j: 1, name: 'Zero Till Drill', spec: {hp:'40–45 hp',rate:'0.8–0.9 acre/hr',sub:'₹22,500–30,000',hire:'₹600/acre',fuel:'4–5 l/hr',units:'16,109'}, pros: ['Sows with no tillage, so the soil is left undisturbed', 'Simpler and cheaper than the combined seeders'], cons: ['Does not cut or lift straw, so it relies on a Super SMS having spread it', 'Not suited to heavy or uneven straw'], tag: 'Tractor-drawn', v: 'tractor', imp: 'tines', out: 'mulch', ph:[2], what: 'Drills wheat seed and fertiliser straight into untilled soil, through straw that has already been spread.', stage: 'At wheat sowing', plan: 'Needs a Super SMS combine to spread the straw first.', result: 'Seed in untilled soil, straw left on top' },
    { j: 1, js: [1, 2], name: 'Smart Seeder', pros: ['Copes with a heavy straw load', 'Mixes in and mulches in one pass: both Happy and Super Seeder benefits'], cons: ['Newer machine (PAU, 2022), with less field track record', 'Needs evenly spread straw'], tag: 'Tractor-drawn', v: 'tractor', imp: 'strip', out: 'strip', ph:[1,2], what: 'Sows wheat in narrow, tilled strips. It mixes part of the straw in shallowly and leaves the rest on top as mulch.', stage: 'At wheat sowing', plan: 'Best for heavy straw loads.', result: 'Seed in tilled strips, straw part mixed in, part mulch' },
    { j: 2, js: [0, 1, 2], name: 'Super Seeder', spec: {hp:'55 hp',rate:'0.66 acre/hr',sub:'₹1,05,000',hire:'₹1,600–2,000/acre',fuel:'7–9 l/hr',units:'26,305'}, pros: ['Does all three jobs in one pass: spreads, mixes and sows', 'Leaves a clean field, which farmers prefer'], cons: ['Needs a high-hp tractor and a lot of diesel', 'Pays off only above ~105 acres a year', 'Wheat can germinate late'], tag: 'High-hp tractor', v: 'tractor', imp: 'rotor', out: 'mixed', ph:[1,2], n:'14,274', what: 'Chops and spreads the straw, mixes it into the soil and sows wheat, all in one pass.', stage: 'At wheat sowing', plan: 'Check tractor power and running cost.', result: 'Straw spread and mixed in, seed sown' },
    { j: 2, name: 'Hydraulic reversible MB plough', spec: {hp:'50 hp',rate:'0.75–1 acre/hr',sub:'₹71,250–1,14,250',hire:'₹1,200/acre',fuel:'6–7 l/hr',units:'8,125'}, pros: ['Buries even a heavy straw load', 'Leaves a clean seedbed'], cons: ['Needs a high-hp tractor', 'Extra passes to sow add cost and time'], tag: 'High-hp tractor', v: 'tractor', imp: 'plough', out: 'buried', ph:[1], n:'1,346', what: 'Turns the soil over and buries the straw under it.', stage: 'After harvest, before sowing', plan: 'Sow wheat in a separate pass.', result: 'Straw buried deep' }
  ];
  const NS = 'http://www.w3.org/2000/svg';
  const W = 560, H = 270, G = 196;
  function el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  function rnd(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }

  function scene(m, col) {
    const svg = el('svg', { style: 'overflow:visible', viewBox: `0 62 ${W} ${H - 62}`, role: 'img', 'aria-label': m.name + ': ' + m.result });
    const defs = el('defs', {}, svg);
    const sky = el('linearGradient', { id: 'mxsky', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    el('stop', { offset: 0, 'stop-color': '#e6eff4' }, sky); el('stop', { offset: 1, 'stop-color': '#f7f3ea' }, sky);
    el('rect', { x: -1200, y: 0, width: W + 2400, height: H, fill: 'url(#mxsky)' }, svg);
    el('circle', { cx: 300, cy: 96, r: 13, fill: '#f2c96b', opacity: .6 }, svg);
    // soil
    el('rect', { x: -1200, y: G, width: W + 2400, height: H - G, fill: '#8b6a45' }, svg);
    el('rect', { x: -1200, y: G, width: W + 2400, height: 6, fill: '#6f5233' }, svg);
    const r = rnd(m.name.length * 7 + 3);
    const split = m.v === 'combine' ? 205 : 215; // treated field to the left of this x
    // untreated field ahead (right): standing stubble + loose straw
    for (let x = split + 150; x < W + 700; x += 11) {
      el('line', { x1: x, y1: G, x2: x + (r() - .5) * 3, y2: G - 16 - r() * 8, stroke: '#c79a3c', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
      if (r() > .4) el('line', { x1: x - 6, y1: G - 3 - r() * 4, x2: x + 10, y2: G - 6 - r() * 5, stroke: '#e3c477', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, svg);
    }
    // treated field behind (left)
    const T = el('g', {}, svg);
    const straw = (x, y, len, ang, w) => el('line', { x1: x, y1: y, x2: x + Math.cos(ang) * len, y2: y + Math.sin(ang) * len, stroke: '#e0bd68', 'stroke-width': w || 2.4, 'stroke-linecap': 'round' }, T);
    const seed = (x, y) => el('ellipse', { cx: x, cy: y, rx: 3.2, ry: 2.2, fill: '#f4e2a6', stroke: '#9b7a2c', 'stroke-width': .8 }, T);
    const sprout = (x) => { el('path', { d: `M${x} ${G} q-1 -10 -6 -16 M${x} ${G} q2 -12 7 -18`, stroke: '#4f9a4a', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' }, T); };
    const o = m.out;
    if (o === 'spread') {
      for (let x = -700; x < split; x += 6) straw(x, G - 1 - r() * 4, 7 + r() * 5, (r() - .5) * .7, 2.2);
    } else if (o === 'mulch' || o === 'surface') {
      for (let x = -700; x < split; x += 26) { seed(x + 6, o === 'mulch' ? G + 14 : G + 2); if (x < split - 60) sprout(x + 6); }
      for (let x = -700; x < split; x += 7) straw(x, G - 3 - r() * 5, 12 + r() * 8, (r() - .5) * .5, 2.6);
    } else if (o === 'strip') {
      for (let x = -712; x < split; x += 40) {
        el('rect', { x: x, y: G, width: 14, height: 22, fill: '#a07b50' }, T);
        for (let k = 0; k < 4; k++) straw(x + 1 + r() * 11, G + 4 + r() * 14, 4 + r() * 3, r() * 3, 1.8);
        seed(x + 7, G + 14); if (x < split - 60) sprout(x + 7);
        for (let k = x + 16; k < x + 38 && k < split; k += 6) straw(k, G - 3 - r() * 4, 9 + r() * 5, (r() - .5) * .5, 2.4);
      }
    } else if (o === 'mixed') {
      el('rect', { x: -700, y: G, width: split + 700, height: 34, fill: '#a07b50' }, T);
      for (let k = 0; k < (split + 700) / 3.2; k++) straw(-700 + r() * (split + 700), G + 4 + r() * 26, 4 + r() * 6, r() * 3.1, 1.9);
      for (let x = -686; x < split; x += 28) { seed(x, G + 12); if (x < split - 60) sprout(x); }
    } else if (o === 'buried') {
      for (let x = -714; x < split; x += 34) el('path', { d: `M${x} ${G + 2} q17 -12 34 0`, fill: '#a07b50', stroke: '#6f5233', 'stroke-width': 1.5 }, T);
      el('rect', { x: -700, y: G + 2, width: split + 700, height: 26, fill: '#a07b50' }, T);
      for (let k = 0; k < (split + 700) / 5; k++) straw(-700 + r() * (split + 700), G + 36 + r() * 12, 6 + r() * 7, (r() - .5) * .6, 2);
    }
    // vehicle
    const V = el('g', {}, svg);
    const wheel = (cx, cy, rr) => { el('circle', { cx, cy, r: rr, fill: '#26323a' }, V); el('circle', { cx, cy, r: rr * .45, fill: '#9aa6ad' }, V); };
    if (m.v === 'combine') {
      el('rect', { x: 220, y: 108, width: 160, height: 66, rx: 6, fill: col }, V);
      el('rect', { x: 320, y: 70, width: 56, height: 44, rx: 5, fill: col }, V);
      el('rect', { x: 330, y: 78, width: 38, height: 24, rx: 3, fill: '#cfe3ee' }, V);
      el('rect', { x: 236, y: 92, width: 60, height: 18, rx: 3, fill: '#17395b' }, V);
      el('rect', { x: 380, y: 160, width: 74, height: 14, fill: '#3b4b55' }, V);
      el('circle', { cx: 430, cy: 150, r: 15, fill: 'none', stroke: '#3b4b55', 'stroke-width': 3 }, V);
      wheel(352, 172, 26); wheel(250, 180, 17);
      // SMS at rear
      el('rect', { x: 196, y: 140, width: 26, height: 36, rx: 3, fill: '#cb3600' }, V);
      for (let k = 0; k < 7; k++) straw(160 + r() * 34, 150 + r() * 34, 6 + r() * 5, (r() - .5) * 2, 2);
    } else {
      el('rect', { x: 330, y: 132, width: 106, height: 46, rx: 6, fill: col }, V);
      el('rect', { x: 352, y: 90, width: 56, height: 46, rx: 5, fill: col }, V);
      el('rect', { x: 360, y: 98, width: 40, height: 28, rx: 3, fill: '#cfe3ee' }, V);
      el('rect', { x: 420, y: 112, width: 5, height: 22, fill: '#26323a' }, V);
      wheel(362, 172, 30); wheel(420, 182, 18);
      el('rect', { x: 296, y: 160, width: 36, height: 6, fill: '#26323a' }, V);
      const I = m.imp, ix = 222;
      if (I === 'mulcher') { el('rect', { x: ix, y: 148, width: 76, height: 34, rx: 4, fill: '#cb3600' }, V); for (let k = 0; k < 5; k++) el('line', { x1: ix + 8 + k * 14, y1: 184, x2: ix + 12 + k * 14, y2: 192, stroke: '#26323a', 'stroke-width': 3 }, V); }
      if (I === 'tines') { el('rect', { x: ix, y: 140, width: 76, height: 24, rx: 4, fill: '#cb3600' }, V); el('rect', { x: ix + 8, y: 124, width: 40, height: 18, rx: 3, fill: '#e3c477' }, V); for (let k = 0; k < 5; k++) el('line', { x1: ix + 8 + k * 15, y1: 164, x2: ix + 6 + k * 15, y2: G + 12, stroke: '#26323a', 'stroke-width': 3 }, V); }
      if (I === 'surface') { el('rect', { x: ix, y: 150, width: 76, height: 32, rx: 4, fill: '#cb3600' }, V); el('rect', { x: ix + 6, y: 124, width: 30, height: 26, rx: 3, fill: '#e3c477' }, V); el('rect', { x: ix + 40, y: 124, width: 30, height: 26, rx: 3, fill: '#d9d4c6' }, V); for (let k = 0; k < 6; k++) seed(ix + 6 + r() * 60, 186 + r() * 8); }
      if (I === 'strip') { el('rect', { x: ix, y: 140, width: 76, height: 26, rx: 4, fill: '#cb3600' }, V); el('rect', { x: ix + 8, y: 122, width: 40, height: 18, rx: 3, fill: '#e3c477' }, V); for (let k = 0; k < 3; k++) el('circle', { cx: ix + 14 + k * 24, cy: 180, r: 10, fill: 'none', stroke: '#26323a', 'stroke-width': 3, 'stroke-dasharray': '4 3' }, V); }
      if (I === 'rotor') { el('rect', { x: ix - 4, y: 136, width: 84, height: 30, rx: 4, fill: '#cb3600' }, V); el('rect', { x: ix + 8, y: 118, width: 40, height: 20, rx: 3, fill: '#e3c477' }, V); el('circle', { cx: ix + 38, cy: 182, r: 16, fill: 'none', stroke: '#26323a', 'stroke-width': 4, 'stroke-dasharray': '6 4' }, V); }
      if (I === 'plough') { el('rect', { x: ix + 10, y: 140, width: 66, height: 10, fill: '#26323a' }, V); for (let k = 0; k < 3; k++) el('path', { d: `M${ix + 14 + k * 22} 150 q14 10 4 ${G + 18 - 150}`, fill: 'none', stroke: '#cb3600', 'stroke-width': 6, 'stroke-linecap': 'round' }, V); }
    }
    // labels
    const lab = (x, txt, anchor) => { const t = el('text', { x, y: 80, 'text-anchor': anchor, fill: '#5a6b76', 'font-size': 10, 'font-family': 'Calibri, Carlito, Arial, sans-serif', 'letter-spacing': '.06em' }, svg); t.textContent = txt; };
    lab(14, '← FIELD AFTER', 'start'); lab(W - 14, 'FIELD BEFORE →', 'end');
    
    return svg;
  }

  const PH = [['Paddy harvest','Oct'],['Straw handling','Oct–Nov'],['Wheat sowing','Nov'],['Wheat grows','Dec–Apr']];
  const AFF = { l: '<span class="aff aff-l"><svg viewBox="0 0 24 24"><path d="M2 18l7-3M7 20l9-4M13 18l8-3M4 14l6-2"/></svg>Loose straw</span>', s: '<span class="aff aff-s"><svg viewBox="0 0 24 24"><path d="M5 20V9M9 20V7M13 20V8M17 20V10M2 20h20"/></svg>Standing stubble</span>' };
  const root = document.createElement('div'); root.className = 'mx mx3';
  const steps = document.createElement('div'); steps.className = 'mx-steps';
  const buttons = [], cards = [];
  JOBS.forEach((job, ji) => {
    const card = document.createElement('div'); card.className = 'mx-step'; card.style.setProperty('--c', job.c);
    const ms = M.map((m, i) => [m, i]).filter(x => (x[0].js || [x[0].j]).includes(ji));
    card.innerHTML = `<button type="button" class="mx-step-top"><i>${job.n}</i><span><b>${job.t}</b><small>${job.when}</small></span></button>
      <p class="mx-done">${job.done}</p>
      <div class="mx-aff"><span class="mx-aff-lab">Deals with</span>${job.aff.map(a => AFF[a]).join('')}</div>
      <div class="mx-mlab">Machines <span>· click to see each at work</span></div><div class="mx-chips2" role="tablist" aria-label="${job.t} machines"></div>`;
    const chips = card.querySelector('.mx-chips2');
    ms.forEach(([m, i]) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.id = 'mx-tab-' + i + '-' + ji; b.textContent = m.name; b.addEventListener('click', () => show(i, ji)); chips.appendChild(b); buttons.push({ b, i, ji }); });
    card.querySelector('.mx-step-top').addEventListener('click', () => show(ms[0][1], ji));
    steps.appendChild(card); cards.push(card);
  });
  const panel = document.createElement('div'); panel.className = 'mx-panel'; panel.setAttribute('role', 'tabpanel'); panel.tabIndex = 0;
  root.append(steps, panel);
  function show(i, step) {
    const m = M[i], sj = step == null ? m.j : step, job = JOBS[sj];
    buttons.forEach(o => { const on = o.i === i && o.ji === sj; o.b.setAttribute('aria-selected', String(on)); o.b.tabIndex = on ? 0 : -1; });
    cards.forEach((c, k) => c.classList.toggle('is-active', k === sj));
    root.style.setProperty('--c', job.c); panel.setAttribute('aria-labelledby', 'mx-tab-' + i + '-' + sj);
    panel.innerHTML = '';
    const left = document.createElement('div'); left.className = 'mx-left';
    const art = document.createElement('div'); art.className = 'mx-art'; art.appendChild(scene(m, job.c));
    const cyc = document.createElement('div'); cyc.className = 'mx-cycle';
    cyc.innerHTML = '<span class="mx-lab">When it is used in the crop cycle</span><ol>' + PH.map((p, k) => `<li class="${m.ph.includes(k) ? 'on' : ''}"><b>${p[0]}</b><small>${p[1]}</small></li>`).join('') + '</ol>';
    left.append(art, cyc);
    const right = document.createElement('div'); right.className = 'mx-right';
    const ic = { r: '<svg viewBox="0 0 20 20"><path d="M3 15h14M5 15c1-4 3-6 5-9 2 3 4 5 5 9"/></svg>', p: '<svg viewBox="0 0 20 20"><circle cx="7" cy="13" r="4"/><circle cx="15" cy="14" r="2.5"/><path d="M7 9V4h6v6"/></svg>', a: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="7.5"/><path d="M10 6v5M10 14h.01"/></svg>' };
    right.innerHTML = `<span class="mx-job">Step ${job.n} · ${job.t}</span><h3>${m.name}</h3><p class="mx-what">${m.what}</p>
      <dl class="mx-facts"><div><i>${ic.r}</i><dt>Result in the field</dt><dd>${m.result}</dd></div><div><i>${ic.p}</i><dt>What pulls it</dt><dd>${m.tag}</dd></div><div><i>${ic.a}</i><dt>Plan for</dt><dd>${m.plan}</dd></div></dl>
      <div class="mx-pc"><div class="mx-pros"><h4>Pros</h4><ul>${m.pros.map(x => `<li>${x}</li>`).join('')}</ul></div><div class="mx-cons"><h4>Cons</h4><ul>${m.cons.map(x => `<li>${x}</li>`).join('')}</ul></div></div>`
      + (m.spec ? `<div class="mx-spec"><dl><div><dt>Tractor</dt><dd>${m.spec.hp}</dd></div><div><dt>Work rate</dt><dd>${m.spec.rate}</dd></div><div><dt>Max subsidy (50%)</dt><dd>${m.spec.sub}</dd></div><div><dt>Hire charge, 2020</dt><dd>${m.spec.hire}</dd></div><div><dt>Diesel</dt><dd>${m.spec.fuel}</dd></div></dl><p>${m.spec.units} units in Punjab, 2018–22 · Source: GDi internal analysis</p></div>` : '');
    const grid = document.createElement('div'); grid.className = 'mx-grid'; grid.append(left, right);
    panel.append(grid);
  }
  buttons.forEach((o, idx) => o.b.addEventListener('keydown', e => {
    const n = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!n) return; e.preventDefault(); const k = (idx + n + buttons.length) % buttons.length; show(buttons[k].i, buttons[k].ji); buttons[k].b.focus();
  }));
  host.after(root); host.remove(); show(0);
})();
