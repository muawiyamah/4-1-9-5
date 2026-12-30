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



  // horizontal bars around zero: [label, value, class]
  const bars = (s, rows, scale, zero = 180, fmt = fix) => {
    line(s, zero, 8, zero, 12 + rows.length * 44, 'axis');
    rows.forEach(([n, x, cls], i) => { const y = 8 + i * 44, X = zero + x * scale; text(s, 8, y + 12, n, 'mut'); rect(s, Math.min(zero, X), y + 17, Math.abs(x) * scale, 18, cls); text(s, x < 0 ? X - 4 : X + 4, y + 31, fmt(x), '', x < 0 ? 'end' : 'start'); });
  };

  widget('5.4', 'Play: inside and outside the donors’ range', 'Donors sit at 10 and 14. Move the treated unit and compare a genuine average with a regression, which may use negative weights.', {
    height: 90, controls: [{ id: 't', label: 'Treated unit’s value', min: 6, max: 18, step: 0.5, value: 12 }],
  }, (v, s, say) => {
    const X = x => 20 + (x - 6) / 12 * 320, sc = Math.min(14, Math.max(10, v.t)), w = (v.t - 10) / 4;
    line(s, 20, 50, 340, 50, 'axis'); line(s, X(10), 50, X(14), 50, 'trt');
    for (const [x, n] of [[10, 'Donor 10'], [14, 'Donor 14']]) { dot(s, X(x), 50); text(s, X(x), 70, n, 'mut', 'middle'); }
    line(s, X(v.t), 22, X(v.t), 50, 'mark dash'); text(s, X(v.t), 17, 'treated', '', 'middle'); if (sc !== v.t) line(s, X(sc), 40, X(v.t), 40, 'rule');
    say([['Synthetic control weights (on 10, on 14)', fix(1 - (sc - 10) / 4) + ', ' + fix((sc - 10) / 4)], ['Gap left before treatment', fix(v.t - sc), true], ['Regression weights (on 10, on 14)', fix(1 - w) + ', ' + fix(w)], ['Regression is', w < 0 || w > 1 ? 'extrapolating, and hiding it' : 'interpolating']]);
  });

  widget('5.5', 'Play: interpolation bias', 'The outcome is the square of the characteristic. Two donors sit either side of a treated unit at 5. Move them closer together.', {
    height: 195, controls: [{ id: 'd', label: 'Each donor’s distance from the treated unit', min: 0.5, max: 5, step: 0.5, value: 5 }],
  }, (v, s, say) => {
    const X = x => 34 + x * 30, Y = y => 160 - y * 1.4, a = 5 - v.d, b = 5 + v.d, avg = (a * a + b * b) / 2;
    axes(s, 160, 'characteristic', 'outcome'); curve(s, Array.from({ length: 41 }, (_, i) => [X(i / 4), Y((i / 4) ** 2)]), 'ctl');
    line(s, X(a), Y(a * a), X(b), Y(b * b), 'rule'); dot(s, X(a), Y(a * a)); dot(s, X(b), Y(b * b)); text(s, X(a) + 2, Y(a * a) - 8, 'donor'); text(s, X(b) - 5, Y(b * b) - 6, 'donor', '', 'end');
    line(s, X(5), Y(25), X(5), Y(avg), 'mark'); dot(s, X(5), Y(25)); dot(s, X(5), Y(avg)); text(s, X(5), 174, 'treated', 'mut', 'middle');
    say([['Characteristic of the 50/50 mix', '5 (perfect match)'], ['Outcome of the mix', fix(avg)], ['Treated unit’s true outcome', '25'], ['Interpolation bias', fix(avg - 25), true]]);
  });

  widget('6.5', 'Play: what V emphasises', 'The table above. Slide from caring only about schooling to caring only about GDP.', {
    height: 190, controls: [{ id: 'p', label: 'Emphasis on GDP (0 to 100)', min: 0, max: 100, step: 1, value: 50 }],
  }, (v, s, say) => {
    const k = v.p === 100 ? Infinity : 25 * v.p / (100 - v.p), a = k === Infinity ? 0.5 : (8 * k + 400) / (16 * k + 400);
    const gdp = 14 - 4 * a, school = 70 - 20 * a, after = 19 - 8 * a;
    bars(s, [['Donor A weight', a, 'fill-trt'], ['Donor B weight', 1 - a, 'grey'], ['', 0, 'grey']].slice(0, 2), 280, 30);
    text(s, 8, 120, 'GDP before: synthetic ' + fix(gdp) + ' vs treated 12'); text(s, 8, 142, 'Schooling: synthetic ' + fix(school, 1) + ' vs treated 50'); text(s, 8, 164, 'GDP after: synthetic ' + fix(after) + ' vs treated 12');
    say([['Estimated effect', fix(12 - after), true], ['GDP weighted, relative to schooling', k === Infinity ? 'GDP only' : fix(k, 1) + ' times']]);
  });

  widget('7.2', 'Play: the level has to match', 'How far the synthetic unit sits below the treated unit, before and after.', {
    height: 170, controls: [{ id: 'a', label: 'Gap before treatment', min: -5, max: 8, value: 3 }, { id: 'b', label: 'Gap after treatment', min: -5, max: 15, value: 10 }],
  }, (v, s, say) => {
    const Y = y => 110 - y * 5, T = [[30, Y(8)], [180, Y(11)], [330, Y(14)]];
    line(s, 180, 10, 180, 165, 'rule'); text(s, 184, 16, 'treatment', 'mut');
    curve(s, T, 'trt'); curve(s, [[30, Y(8 - v.a)], [180, Y(11 - v.a)]], 'ctl'); curve(s, [[180, Y(11 - v.b)], [330, Y(14 - v.b)]], 'ctl');
    legend(s, 164, [['trt', 'Treated'], ['ctl', 'Synthetic']]);
    say([['Synthetic control reports', fix(v.b), true], ['DiD on the same lines reports', fix(v.b - v.a)], ['Match before treatment', v.a ? 'poor: do not trust the synthetic control figure' : 'exact: the two agree']]);
  });

  widget('9.5', 'Play: RMSPE ratios and the p-value', 'The made-up table above. Change the treated unit’s typical gaps and watch its rank.', {
    height: 195, controls: [{ id: 'a', label: 'Treated: typical gap before', min: 0.5, max: 25, step: 0.5, value: 2 }, { id: 'b', label: 'Treated: typical gap after', min: 0, max: 40, value: 20 }],
  }, (v, s, say) => {
    const me = v.b / v.a, all = [['Treated', me, 'fill-est'], ['Donor A', 3, 'grey'], ['Donor B', 1.2, 'grey'], ['Donor C', 4, 'grey']].sort((x, y) => y[1] - x[1]);
    bars(s, all, 250 / Math.max(10, me), 30);
    const rank = all.filter(x => x[1] >= me - 1e-9).length;
    say([['Treated ratio', fix(me)], ['Rank', rank + ' of 4'], ['p-value', fix(rank / 4), true]]);
  });

  widget('9.6', 'Play: the floor on the p-value', 'p = rank ÷ (donors + 1).', {
    height: 0, controls: [{ id: 'j', label: 'Number of donors', min: 4, max: 120, value: 16 }, { id: 'r', label: 'Rank of the treated unit', min: 1, max: 5, value: 1 }],
  }, (v, s, say) => {
    const p = v.r / (v.j + 1);
    say([['p-value', fix(p, 3), true], ['Smallest possible with this many donors', fix(1 / (v.j + 1), 3)], ['At 5%', p <= 0.05 ? 'significant' : 1 / (v.j + 1) > 0.05 ? 'cannot be significant, whatever the effect' : 'not significant at this rank']]);
  });

  widget('10.2', 'Play: spillovers into the donors', 'Germany-style numbers: estimate = true effect − (weight on exposed donors × spillover). All in % of GDP per capita.', {
    height: 145, controls: [{ id: 'a', label: 'True effect (%)', min: -20, max: 20, value: -12 }, { id: 'w', label: 'Weight on exposed donors', min: 0, max: 1, step: 0.01, value: 0.62 }, { id: 's', label: 'Spillover to their GDP (%)', min: -10, max: 10, step: 0.5, value: -2 }],
  }, (v, s, say) => {
    const est = v.a - v.w * v.s, d = Math.abs(est) - Math.abs(v.a);
    bars(s, [['True effect', v.a, 'grey'], ['Spillover in synthetic line', v.w * v.s, 'fill-est'], ['Your estimate', est, 'fill-trt']], 5);
    say([['Estimate', fix(est) + '%', true], ['Size of the effect is', Math.abs(d) < 0.005 ? 'right' : est * v.a < 0 ? 'wrong sign' : d < 0 ? 'understated' : 'overstated']]);
  });
})();
