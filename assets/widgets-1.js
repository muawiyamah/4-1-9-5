// Interactive figures, added for the web page
(() => {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  const sv = (tag, a, text) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in a) e.setAttribute(k, a[k]); if (text !== undefined) e.textContent = text; return e; };
  const fix = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d).replace('-', '−');
  const gbp = (v, d = 2) => (v < -0.005 ? '−£' : '£') + Math.round(Math.abs(v) * 10 ** d) / 10 ** d;

  // Where a figure goes: a placeholder left by the build, the end of a subsection, or before a section's first question
  function place(where, box) {
    const slot = document.querySelector(`[data-widget="${where}"]`);
    if (slot) return slot.replaceWith(box);
    const h = [...document.querySelectorAll('main h2, main h3')].find(x => x.textContent.startsWith(where));
    if (!h) return;
    let next = h.nextElementSibling;
    while (next && !(/^H[23]$/.test(next.tagName) || (h.tagName === 'H2' && next.tagName === 'DETAILS'))) next = next.nextElementSibling;
    next ? next.before(box) : h.parentNode.append(box);
  }

  // controls: range {id,label,min,max,step,value}, tick box {id,label,check}, number {id,label,number,value}
  // buttons: [label, fn(values, state)]; presets set several controls at once
  function widget(where, title, note, { controls = [], buttons = [], height = 230 }, draw) {
    const box = el('figure', 'widget'), panel = el('div', 'controls'), out = el('div', 'readout');
    const svg = height ? sv('svg', { viewBox: `0 0 360 ${height}`, role: 'img', 'aria-label': title }) : null;
    out.setAttribute('aria-live', 'polite');
    box.append(el('figcaption', '', title), el('p', 'hint', note));
    const inputs = {}, state = { step: 0 };
    for (const c of controls) {
      const label = el('label'), input = el('input'), shown = el('b');
      if (c.check) { input.type = 'checkbox'; label.className = 'check'; label.append(input, el('span', '', c.label)); }
      else {
        if (c.number) Object.assign(input, { type: 'number', step: 'any' });
        else Object.assign(input, { type: 'range', min: c.min, max: c.max, step: c.step || 1 });
        input.value = c.value;
        const head = el('span', '', c.label + ' '); if (!c.number) head.append(shown); label.append(head, input);
      }
      inputs[c.id] = { input, shown }; panel.append(label);
      input.addEventListener('input', () => { state.step = 0; update(); });
    }
    const set = values => { for (const id in values) { const i = inputs[id].input; if (i.type === 'checkbox') i.checked = values[id]; else i.value = values[id]; } state.step = 0; update(); };
    const row = el('div', 'buttons');
    const add = (name, fn) => { const b = el('button', '', name); b.type = 'button'; b.addEventListener('click', fn); row.append(b); };
    for (const [name, fn] of buttons) add(name, () => typeof fn === 'function' ? (fn(state), update()) : set(fn));
    add('Reset', () => (state.panel = 0, set(Object.fromEntries(controls.map(c => [c.id, c.check ? false : c.value])))));
    if (svg) box.append(svg);
    box.append(out, panel, row);
    place(where, box);
    function update() {
      const v = {};
      for (const c of controls) { const { input, shown } = inputs[c.id]; v[c.id] = c.check ? input.checked : input.value === '' ? NaN : +input.value; shown.textContent = input.value; }
      if (svg) svg.textContent = ''; out.textContent = '';
      draw(v, svg, lines => lines.forEach(([k, val, strong]) => { const r = el('div', strong ? 'strong' : ''); r.append(el('span', '', k), el('b', '', val)); out.append(r); }), state);
    }
    update();
  }

  const line = (s, x1, y1, x2, y2, cls) => s.append(sv('line', { x1, y1, x2, y2, class: cls }));
  const text = (s, x, y, t, cls = '', anchor = 'start') => s.append(sv('text', { x, y, class: cls, 'text-anchor': anchor }, t));
  const rect = (s, x, y, w, h, cls) => s.append(sv('rect', { x, y, width: Math.max(0, w), height: Math.max(0, h), rx: 2, class: cls }));
  const poly = (s, pts, cls) => s.append(sv('polygon', { points: pts.map(p => p.join(',')).join(' '), class: cls }));
  const legend = (s, y, items) => { let x = 8; for (const [cls, name, box] of items) { box ? rect(s, x, y - 8, 10, 10, cls) : line(s, x, y - 3, x + 16, y - 3, cls); text(s, x + (box ? 15 : 21), y + 1, name); x += (box ? 27 : 33) + name.length * 5.8; } };

  const dot = (s, x, y, label, cls = '') => { s.append(sv('circle', { cx: x, cy: y, r: 3.5, class: 'pt' })); if (label) text(s, x + 5, y - 6, label, cls); };
  const axes = (s, bottom, xName, yName) => { line(s, 34, bottom, 340, bottom, 'axis'); line(s, 34, 10, 34, bottom, 'axis'); text(s, 38, 14, yName, 'mut'); text(s, 340, bottom + 26, xName, 'mut', 'end'); };
  const curve = (s, pts, cls) => pts.slice(1).forEach((p, i) => line(s, pts[i][0], pts[i][1], p[0], p[1], cls));
  const pct = v => fix(v * 100, 0) + '%';



  widget('2.6', 'Play: the four cells', 'Interviews per month, from the CV workshop. Change any cell and see which comparison moves.', {
    height: 0, controls: [{ id: 'a', label: 'Takers without it (hidden)', min: 0, max: 12, step: 0.5, value: 7 }, { id: 'b', label: 'Takers with it', min: 0, max: 12, step: 0.5, value: 8.5 }, { id: 'c', label: 'Non-takers without it', min: 0, max: 12, step: 0.5, value: 2 }, { id: 'd', label: 'Non-takers with it (hidden)', min: 0, max: 12, step: 0.5, value: 6.5 }],
  }, (v, s, say) => {
    say([['TOT (top row)', fix(v.b - v.a)], ['Selection bias (left column)', fix(v.a - v.c)], ['Naive comparison (diagonal)', fix(v.b - v.c), true], ['ATU (bottom row)', fix(v.d - v.c)]]);
  });

  const bars = (s, rows, max) => rows.forEach(([name, val, cls], i) => { const y = 10 + i * 40, w = Math.abs(val) / max * 130, x = val < 0 ? 180 - w : 180; line(s, 180, y + 10, 180, y + 32, 'axis'); text(s, 8, y + 8, name, 'mut'); rect(s, x, y + 12, w, 18, cls); text(s, val < 0 ? x - 4 : x + w + 4, y + 26, fix(val), '', val < 0 ? 'end' : 'start'); });

  widget('3.3', 'Play: a bad control', 'Degrees are handed out at random. Retail pays £20k and finance £50k. The degree works only by getting people into finance.', {
    height: 95, controls: [{ id: 'n', label: 'No degree: share in finance (%)', min: 0, max: 100, step: 5, value: 10 }, { id: 'd', label: 'Degree: share in finance (%)', min: 0, max: 100, step: 5, value: 60 }],
  }, (v, s, say) => {
    const e = 0.3 * (v.d - v.n);
    bars(s, [['Plain comparison (£k)', e, 'fill-trt'], ['Controlling for sector (£k)', 0, 'grey']], 30);
    say([['Average wage without a degree', fix(20 + 0.3 * v.n) + 'k'], ['Average wage with a degree', fix(20 + 0.3 * v.d) + 'k'], ['True effect', fix(e) + 'k', true], ['Effect after controlling for sector', '0']]);
  });

  widget('3.9', 'Play: omitted variable bias', 'Starts at the smoking example: estimate = true effect + (effect of the omitted variable × how much it moves with the treatment).', {
    height: 135, controls: [{ id: 't', label: 'True effect of smoking', min: -10, max: 10, value: 6 }, { id: 'a', label: 'Effect of a gym visit (a)', min: -5, max: 5, step: 0.5, value: -2 }, { id: 'b', label: 'Extra gym visits by smokers (b)', min: -3, max: 3, step: 0.5, value: 1.5 }],
  }, (v, s, say) => {
    const bias = v.a * v.b;
    bars(s, [['True effect', v.t, 'grey'], ['Bias (a × b)', bias, 'fill-est'], ['Regression estimate', v.t + bias, 'fill-trt']], 25);
    say([['Estimate', fix(v.t + bias), true], ['Direction of bias', bias > 0 ? 'upwards' : bias < 0 ? 'downwards' : 'none']]);
  });

  widget('4.8', 'Play: ATE as a blend', 'Freediving: takers gain 8 m and non-takers 3 m. Only the mix of people changes.', {
    height: 135, controls: [{ id: 'p', label: 'Share who take the course (%)', min: 0, max: 100, step: 5, value: 50 }, { id: 't', label: 'Gain for takers (TOT)', min: 0, max: 15, value: 8 }, { id: 'u', label: 'Gain for non-takers (ATU)', min: 0, max: 15, value: 3 }],
  }, (v, s, say) => {
    const ate = v.u + v.p / 100 * (v.t - v.u);
    bars(s, [['ATU', v.u, 'grey'], ['ATE', ate, 'fill-trt'], ['TOT', v.t, 'fill-est']], 16);
    say([['ATE', fix(ate) + ' m', true], ['ATE is closer to', v.p > 50 ? 'the TOT' : v.p < 50 ? 'the ATU' : 'neither']]);
  });

  widget('6.4', 'Play: compliers, always-takers and the LATE', 'An offer is made at random. Set take-up in each group and what each type gains.', {
    height: 85, controls: [{ id: 't', label: 'Take-up with the offer (%)', min: 0, max: 100, step: 5, value: 60 }, { id: 'c', label: 'Take-up without the offer (%)', min: 0, max: 100, step: 5, value: 10 }, { id: 'g', label: 'Compliers’ gain (points)', min: 0, max: 30, value: 10 }, { id: 'a', label: 'Always-takers’ gain (points)', min: 0, max: 30, value: 4 }],
  }, (v, s, say) => {
    const at = Math.min(v.c, v.t), co = v.t - at, nt = 100 - v.t, itt = co * v.g / 100;
    [['fill-est', at, 0], ['fill-trt', co, at], ['grey', nt, v.t]].forEach(([cls, w, x]) => rect(s, 10 + x * 3.4, 14, w * 3.4, 28, cls));
    legend(s, 66, [['fill-est', 'Always-takers', 1], ['fill-trt', 'Compliers', 1], ['grey', 'Never-takers', 1]]);
    say([['Shares (always, compliers, never)', at + '%, ' + co + '%, ' + nt + '%'], ['ITT', fix(itt) + ' points'], ['LATE', co ? fix(v.g) + ' points' : 'none: no compliers', true], ['TOT in the offered group', v.t ? fix((co * v.g + at * v.a) / v.t) + ' points' : 'none: nobody is treated']]);
  });

  widget('8.2', 'Play: attenuation bias', 'The treatment is reported with random error. The true slope stays fixed and the estimated one flattens.', {
    height: 185, controls: [{ id: 'b', label: 'True effect', min: -10, max: 10, value: 10 }, { id: 'x', label: 'Variance of true apples eaten', min: 1, max: 10, value: 4 }, { id: 'e', label: 'Variance of reporting error', min: 0, max: 20, value: 1 }],
  }, (v, s, say) => {
    const k = v.x / (v.x + v.e), Y = y => 92 - y * 7;
    line(s, 20, 92, 340, 92, 'axis'); line(s, 180, 12, 180, 172, 'axis');
    line(s, 60, Y(-v.b), 300, Y(v.b), 'ctl'); line(s, 60, Y(-v.b * k), 300, Y(v.b * k), 'trt');
    legend(s, 182, [['ctl', 'True'], ['trt', 'Estimated']]);
    say([['Share of reported variation that is real', pct(k)], ['Estimate settles at', fix(v.b * k), true]]);
  });
})();
