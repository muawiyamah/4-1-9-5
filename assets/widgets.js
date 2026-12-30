// Interactive figures, added for the web page. Each sits at the end of the subsection it illustrates.
(() => {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const sv = (tag, a, text) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in a) e.setAttribute(k, a[k]); if (text !== undefined) e.textContent = text; return e; };
  const num = (v, d = 1) => { const r = Math.round(v * 10 ** d) / 10 ** d; return (r > 0 ? '+' : r < 0 ? '−' : '') + Math.abs(r); };

  // Put a figure just before the heading that follows the subsection starting with `start`
  function widget(start, title, note, controls, draw) {
    const h = [...document.querySelectorAll('main h3')].find(x => x.textContent.startsWith(start));
    if (!h) return;
    let next = h.nextElementSibling;
    while (next && !/^H[23]$/.test(next.tagName)) next = next.nextElementSibling;
    const box = el('figure', 'widget');
    box.append(el('figcaption', '', title), el('p', 'hint', note));
    const panel = el('div', 'controls'), svg = sv('svg', { viewBox: '0 0 360 230', role: 'img', 'aria-label': title }), out = el('div', 'readout');
    out.setAttribute('aria-live', 'polite');
    const inputs = {}, v = {};
    for (const c of controls) {
      const label = el('label'), input = el('input'), shown = el('b');
      if (c.options) {
        input.type = 'checkbox'; input.checked = !!c.value; label.className = 'check';
        label.append(input, el('span', '', c.label));
      } else {
        Object.assign(input, { type: 'range', min: c.min, max: c.max, step: c.step || 1, value: c.value });
        const head = el('span', '', c.label + ' '); head.append(shown); label.append(head, input);
      }
      inputs[c.id] = { input, shown }; panel.append(label);
      input.addEventListener('input', update);
    }
    const reset = el('button', '', 'Reset'); reset.type = 'button'; panel.append(reset);
    reset.addEventListener('click', () => { for (const c of controls) { const i = inputs[c.id].input; if (c.options) i.checked = !!c.value; else i.value = c.value; } update(); });
    box.append(svg, out, panel);
    next ? next.before(box) : h.parentNode.append(box);
    function update() {
      for (const c of controls) { const { input, shown } = inputs[c.id]; v[c.id] = c.options ? input.checked : +input.value; shown.textContent = input.value; }
      svg.textContent = ''; out.textContent = '';
      draw(v, svg, lines => lines.forEach(([k, val, strong]) => { const r = el('div', strong ? 'strong' : ''); r.append(el('span', '', k), el('b', '', val)); out.append(r); }));
    }
    update();
  }

  // ---- drawing helpers ----
  const line = (s, x1, y1, x2, y2, cls) => s.append(sv('line', { x1, y1, x2, y2, class: cls }));
  const text = (s, x, y, t, cls, anchor = 'start') => s.append(sv('text', { x, y, class: cls || '', 'text-anchor': anchor }, t));
  const dot = (s, x, y, cls, tip) => { const c = sv('circle', { cx: x, cy: y, r: 4.5, class: cls }); if (tip) c.append(sv('title', {}, tip)); s.append(c); };
  const path = (s, pts, cls) => s.append(sv('polyline', { points: pts.map(p => p.join(',')).join(' '), class: cls, fill: 'none' }));
  const scale = (vals, top = 20, bottom = 195) => { let lo = Math.min(...vals), hi = Math.max(...vals); const pad = (hi - lo || 1) * .12; lo -= pad; hi += pad; return y => bottom - (y - lo) / (hi - lo) * (bottom - top); };
  const legend = (s, items) => { let x = 8; for (const [cls, name] of items) { line(s, x, 220, x + 16, 220, cls); text(s, x + 21, 224, name); x += 30 + name.length * 6.3; } };

  // Lines over time: control, treated, and the treated group's no-treatment path
  function series(s, years, control, treated, counter, start) {
    const y = scale([...control, ...treated, ...counter]);
    const x = i => 30 + i * 300 / (years.length - 1);
    line(s, x(start), 14, x(start), 196, 'rule'); text(s, x(start), 11, 'Treatment starts', 'mut', 'middle');
    for (const [data, cls, dcls, name] of [[control, 'ctl', 'ctl-dot', 'Control'], [counter, 'cf', 'cf-dot', 'Treated, no treatment'], [treated, 'trt', 'trt-dot', 'Treated']]) {
      path(s, data.map((d, i) => [x(i), y(d)]), cls);
      data.forEach((d, i) => dot(s, x(i), y(d), dcls, `${name}, ${years[i]}: ${Math.round(d * 10) / 10}`));
    }
    years.forEach((t, i) => text(s, x(i), 208, t, 'mut', 'middle'));
    legend(s, [['trt', 'Treated'], ['ctl', 'Control'], ['cf', 'No treatment']]);
  }

  // 1. The two-by-two
  widget('1.2', 'Play: the four averages', 'Starts from the bus fare example. Share of adults in work (%).', [
    { id: 'a', label: 'Treated, before', min: 50, max: 80, value: 62 }, { id: 'b', label: 'Treated, after', min: 50, max: 80, value: 66 },
    { id: 'c', label: 'Control, before', min: 50, max: 80, value: 68 }, { id: 'd', label: 'Control, after', min: 50, max: 80, value: 70 },
  ], (v, s, say) => {
    series(s, ['Before', 'After'], [v.c, v.d], [v.a, v.b], [v.a, v.a + v.d - v.c], .5);
    say([['Before–after (treated only)', num(v.b - v.a)], ['After only (treated − control)', num(v.b - v.d)], ['DiD', num((v.b - v.a) - (v.d - v.c)), true]]);
  });

  // 2. Breaking parallel trends
  widget('5.1', 'Play: break parallel trends', 'Made-up data. The true effect is fixed at +3. Add a problem and see whether the years before treatment warn you.', [
    { id: 'drift', label: 'Treated group drifts each year by', min: -2, max: 2, step: .5, value: 0 },
    { id: 'shock', label: 'New shock to the treated group after treatment', min: -5, max: 5, value: 0 },
  ], (v, s, say) => {
    const base = [10, 11, 11.5, 13, 14, 14.5];
    const counter = base.map((b, i) => b + 4 + v.drift * i + (i > 2 ? v.shock : 0));
    const treated = counter.map((c, i) => c + (i > 2 ? 3 : 0));
    series(s, ['−3', '−2', '−1', '1', '2', '3'], base, treated, counter, 2.5);
    const gap = base.map((b, i) => treated[i] - b), mean = a => a.reduce((p, q) => p + q) / a.length;
    const did = mean(gap.slice(3)) - mean(gap.slice(0, 3));
    say([['True effect', '+3'], ['DiD estimate', num(did), true], ['Pre-trends look', v.drift ? 'not parallel: you are warned' : v.shock ? 'parallel, but the estimate is biased' : 'parallel']]);
  });

  // Coefficient plot around zero
  function coefs(s, labels, vals, marks) {
    const y = scale([0, ...vals, -1.6, 1.1]), x = i => 45 + i * 270 / (vals.length - 1);
    line(s, 20, y(0), 345, y(0), 'rule'); text(s, 16, y(0) - 4, '0', 'mut');
    path(s, vals.map((d, i) => [x(i), y(d)]), 'trt');
    vals.forEach((d, i) => { dot(s, x(i), y(d), marks[i] ? 'est-dot' : 'trt-dot', `${labels[i]}: ${num(d, 2)}`); text(s, x(i), y(d) + (d < 0 ? 18 : -9), num(d, 2), '', 'middle'); text(s, x(i), 210, labels[i], 'mut', 'middle'); });
  }

  // 3. Base period
  widget('5.4', 'Play: change the base period', 'Treated minus control gaps from the small example above. The data stay fixed unless you move a slider.', [
    { id: 'last', label: 'Use only the last pre-period as the base', options: true },
    { id: 'p3', label: 'Gap in the last pre-period', min: -1, max: 1, step: .1, value: .6 },
  ], (v, s, say) => {
    const gaps = [-.3, -.3, v.p3, -.8], base = v.last ? v.p3 : (-.6 + v.p3) / 3;
    const c = gaps.map(g => g - base);
    coefs(s, ['Pre 1', 'Pre 2', 'Pre 3', 'After'], c, [0, 0, 0, 1]);
    say([['Base value subtracted', num(base, 2)], ['Effect after treatment', num(c[3], 2), true]]);
  });

  // 4. Spillovers
  widget('9.2', 'Play: the tram street', 'g is the change both streets would have had anyway, a the tram’s effect on its own street, s its effect on the neighbour. DiD = a − s.', [
    { id: 'g', label: 'Change both would have had (g)', min: -5, max: 5, value: 2 },
    { id: 'a', label: 'Effect on the tram street (a)', min: -5, max: 10, value: 6 },
    { id: 's', label: 'Spillover to the neighbour (s)', min: -5, max: 5, value: -3 },
  ], (v, s, say) => {
    const bars = [['Tram street', v.g + v.a, 'trt-bar'], ['Neighbour', v.g + v.s, 'ctl-bar'], ['DiD', v.a - v.s, 'est-bar'], ['Total effect', v.a + v.s, 'cf-bar']];
    const y = scale([0, 16, -11]);
    line(s, 10, y(0), 350, y(0), 'rule');
    bars.forEach(([name, val, cls], i) => {
      const x = 28 + i * 84;
      s.append(sv('rect', { x, y: Math.min(y(val), y(0)), width: 52, height: Math.abs(y(val) - y(0)), rx: 3, class: cls }));
      text(s, x + 26, val >= 0 ? y(val) - 6 : y(val) + 14, num(val), '', 'middle'); text(s, x + 26, 224, name, 'mut', 'middle');
    });
    say([['DiD compared with the tram street’s own effect', v.s === 0 ? 'exactly right' : v.s < 0 ? 'too big' : 'too small'],
         ['DiD compared with the total for both streets', v.s === 0 ? 'exactly right' : v.s < 0 ? 'too big (relocation)' : 'too small (leakage)', true]]);
  });

  // 5. Staggered adoption
  widget('11.7', 'Play: make OLS get the sign wrong', 'The two-state example above. Change the effect in the first and second treated year.', [
    { id: 'e1', label: 'Effect in first treated year', min: 0, max: 6, value: 1 },
    { id: 'e2', label: 'Effect in second treated year', min: 0, max: 10, value: 4 },
  ], (v, s, say) => {
    const y = scale([0, v.e1, v.e2, 6]), x = i => 40 + i * 140;
    path(s, [[x(0), y(0)], [x(1), y(v.e1)], [x(2), y(v.e2)]], 'trt'); path(s, [[x(0), y(0)], [x(1), y(0)], [x(2), y(v.e1)]], 'ctl');
    [0, v.e1, v.e2].forEach((d, i) => dot(s, x(i), y(d), 'trt-dot', `Early, year ${i + 1}: ${d}`));
    [0, 0, v.e1].forEach((d, i) => dot(s, x(i), y(d), 'ctl-dot', `Late, year ${i + 1}: ${d}`));
    [1, 2, 3].forEach(i => text(s, x(i - 1), 208, 'Year ' + i, 'mut', 'middle'));
    legend(s, [['trt', 'Early adopter'], ['ctl', 'Late adopter']]);
    const A = v.e1, B = v.e1 - (v.e2 - v.e1), ols = (A + B) / 2, tot = (2 * v.e1 + v.e2) / 3;
    say([['Comparison A (valid)', num(A)], ['Comparison B (forbidden)', num(B)], ['True average effect', num(tot, 2)], ['OLS estimate', num(ols, 2), true]]);
  });

  // 6. Triple differences
  widget('8.4', 'Play: nursing fees and DDD', 'Uses the numbers from section 8.3 (change in enrolment). Move students from other degrees into nursing and see the assumption fail.', [
    { id: 'fee', label: 'True effect of the fee cut', min: 0, max: 25, value: 15 },
    { id: 'campus', label: 'Effect of the new campuses', min: 0, max: 20, value: 10 },
    { id: 'sw', label: 'Non-nursing students lost to nursing', min: 0, max: 10, value: 0 },
    { id: 'extra', label: 'Campuses help nursing more by', min: -10, max: 10, value: 0 },
  ], (v, s, say) => {
    const nursing = v.fee + v.campus + v.extra, other = v.campus - v.sw, ddd = nursing - other;
    const bars = [['Nursing DiD', nursing, 'trt-bar'], ['Non-nursing DiD', other, 'ctl-bar'], ['DDD', ddd, 'est-bar'], ['True effect', v.fee, 'cf-bar']];
    const y = scale([0, 55, -10]);
    line(s, 10, y(0), 350, y(0), 'rule');
    bars.forEach(([name, val, cls], i) => {
      const x = 28 + i * 84;
      s.append(sv('rect', { x, y: Math.min(y(val), y(0)), width: 52, height: Math.abs(y(val) - y(0)), rx: 3, class: cls }));
      text(s, x + 26, val >= 0 ? y(val) - 6 : y(val) + 14, num(val), '', 'middle'); text(s, x + 26, 224, name, 'mut', 'middle');
    });
    say([['DDD', num(ddd), true], ['Compared with the truth', ddd === v.fee ? 'exactly right' : ddd > v.fee ? 'too big by ' + (ddd - v.fee) : 'too small by ' + (v.fee - ddd)]]);
  });
})();
