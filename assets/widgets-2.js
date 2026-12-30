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


  widget('1.2', 'Play: observed gap = effect + selection bias', 'Set the true effect on the treated and the gap that would exist anyway. Then assign by lottery.', {
    height: 150, controls: [{ id: 't', label: 'True effect on the treated (TOT)', min: -10, max: 20, value: 5 }, { id: 'b', label: 'Gap without any treatment (selection bias)', min: -10, max: 20, value: 10 }, { id: 'r', label: 'Assign by lottery', check: true }],
  }, (v, s, say) => {
    const bias = v.r ? 0 : v.b, seen = v.t + bias, X = x => 180 + x * 4;
    line(s, 180, 10, 180, 140, 'axis');
    [['TOT', v.t, 'fill-trt'], ['Selection bias', bias, 'fill-est'], ['Observed gap', seen, 'grey']].forEach(([n, x, cls], i) => { const y = 14 + i * 44; text(s, 8, y, n, 'mut'); rect(s, Math.min(X(0), X(x)), y + 6, Math.abs(x) * 4, 20, cls); text(s, x < 0 ? X(x) - 4 : X(x) + 4, y + 21, fix(x), '', x < 0 ? 'end' : 'start'); });
    say([['Observed difference in means', fix(seen)], ['Of which selection bias', fix(bias)], ['The comparison is', bias === 0 ? 'causal' : 'biased', true]]);
  });

  // a fixed seed per draw, so a picture only changes when asked
  const random = seed => () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  widget('2.4', 'Play: balance "in expectation"', 'Each draw assigns pupils by lottery. 47.5% of all pupils are eligible for free lunch. Watch the gap between the groups as the sample grows.', {
    height: 120, controls: [{ id: 'n', label: 'Pupils', min: 20, max: 5000, step: 20, value: 100 }], buttons: [['Draw again', st => { st.draw = (st.draw || 0) + 1; }]],
  }, (v, s, say, st) => {
    const r = random(419 + (st.draw || 0) * 7919); for (let i = 0; i < 10; i++) r();
    const share = () => { let k = 0; for (let i = 0; i < v.n / 2; i++) k += r() < 0.475; return 200 * k / v.n; };
    const t = share(), c = share();
    [['Treatment', t, 'fill-trt'], ['Control', c, 'grey']].forEach(([n, x, cls], i) => { const y = 16 + i * 48; text(s, 8, y, n, 'mut'); rect(s, 8, y + 6, x * 3, 22, cls); text(s, 14 + x * 3, y + 22, fix(x, 1) + '%'); });
    say([['Gap', fix(Math.abs(t - c), 1) + ' points', true], ['Typical chance gap at this size', fix(100 * Math.sqrt(4 * 0.475 * 0.525 / v.n), 1) + ' points']]);
  });

  const Phi = z => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), p = 1 - 0.3989423 * Math.exp(-z * z / 2) * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z >= 0 ? p : 1 - p; };
  widget('7.3', 'Play: the two curves and power', 'Grey curve: no effect. Blue curve: the true effect. Shaded blue is power. Starts at the Ex03 example.', {
    height: 190,
    controls: [{ id: 'b', label: 'True effect', min: 0, max: 1.5, step: 0.05, value: 0.5 }, { id: 'n', label: 'Sample size (N)', min: 20, max: 2000, step: 2, value: 502 }, { id: 'v', label: 'Error variance (σ²)', min: 0.5, max: 10, step: 0.5, value: 4 },
      { id: 'p', label: 'Share treated (%)', min: 5, max: 95, step: 5, value: 50 }, { id: 'a', label: 'Use 1% significance (not 5%)', check: true }],
  }, (v, s, say) => {
    const P = v.p / 100, se = Math.sqrt(v.v / (P * (1 - P) * v.n)), crit = v.a ? 2.576 : 1.96, power = 1 - Phi(crit - v.b / se) + Phi(-crit - v.b / se);
    const lo = -4 * se, hi = Math.max(v.b + 4 * se, 4 * se), X = x => 10 + (x - lo) / (hi - lo) * 340, Y = (x, m) => 160 - 130 * Math.exp(-(((x - m) / se) ** 2) / 2);
    const pts = (m, a, b) => Array.from({ length: 81 }, (_, i) => { const x = a + (b - a) * i / 80; return [X(x), Y(x, m)]; });
    const from = crit * se; if (from < hi) poly(s, [[X(from), 160], ...pts(v.b, from, hi), [X(hi), 160]], 'fill-trt fade');
    line(s, 10, 160, 350, 160, 'axis'); curve(s, pts(0, lo, hi), 'ctl'); curve(s, pts(v.b, lo, hi), 'trt');
    for (const c of [-crit * se, crit * se]) if (c > lo && c < hi) line(s, X(c), 20, X(c), 160, 'rule');
    text(s, X(0), 174, '0', 'mut', 'middle'); text(s, X(v.b), v.b / se < 1.2 ? 187 : 174, 'true effect', '', 'middle');
    say([['Standard error', fix(se, 3)], ['Power', Math.round(power * 100) + '%', true], ['Minimum detectable effect (80% power)', fix((0.84 + crit) * se, 3)], ['N for 80% power at this effect', v.b ? String(2 * Math.ceil((0.84 + crit) ** 2 * v.v / (P * (1 - P) * v.b * v.b) / 2)) : 'none: no effect to find']]);
  });

  widget('8.3', 'Play: what share should be treated?', 'Fixed budget. The rule: P / (1 − P) = √(control cost / treated cost).', {
    height: 0, controls: [{ id: 'c', label: 'Cost per control (£)', min: 1, max: 100, value: 10 }, { id: 't', label: 'Cost per treated person (£)', min: 1, max: 100, value: 40 }, { id: 'm', label: 'Budget (£)', min: 1000, max: 50000, step: 1000, value: 12000 }],
  }, (v, s, say) => {
    const x = Math.sqrt(v.c / v.t), P = x / (1 + x), N = q => v.m / (q * v.t + (1 - q) * v.c), var_ = q => 1 / (q * (1 - q) * N(q));
    say([['Best share treated', fix(P * 100, 1) + '%', true], ['Sample at that share', String(Math.floor(N(P)))], ['Sample with a 50/50 split', String(Math.floor(N(0.5)))], ['Standard error lower than 50/50 by', fix(100 * (1 - Math.sqrt(var_(P) / var_(0.5))), 1) + '%']]);
  });

  widget('8.4', 'Play: randomising whole schools', 'Pupils in a school share a common shock. See what that does to the information in your sample.', {
    height: 100, controls: [{ id: 'j', label: 'Schools (J)', min: 4, max: 200, step: 2, value: 40 }, { id: 'n', label: 'Pupils per school (n)', min: 1, max: 200, value: 50 }, { id: 'r', label: 'Intracluster correlation (ρ)', min: 0, max: 0.6, step: 0.01, value: 0.06 }],
  }, (v, s, say) => {
    const vif = 1 + (v.n - 1) * v.r, N = v.j * v.n;
    [['Pupils you pay for', N, 'grey'], ['Pupils’ worth of information', N / vif, 'fill-trt']].forEach(([n, x, cls], i) => { const y = 12 + i * 44; text(s, 8, y, n, 'mut'); rect(s, 8, y + 6, x / N * 290, 20, cls); text(s, 14 + x / N * 290, y + 21, String(Math.round(x))); });
    say([['Design effect on the standard error (D)', fix(Math.sqrt(vif))], ['Sample needed, relative to pupil-level', fix(vif) + ' times', true], ['Schools', v.j < 50 ? 'under 50: clustered standard errors are unreliable' : '50 or more']]);
  });

  widget('10.8', 'Play: ITT, IV and exclusion', 'Set take-up and the effect on compliers. Then let the offer itself affect never-takers and see IV drift from the truth.', {
    height: 85, controls: [{ id: 't', label: 'Take-up in treatment (%)', min: 0, max: 100, value: 50 }, { id: 'c', label: 'Take-up in control (%)', min: 0, max: 100, value: 0 }, { id: 'l', label: 'True effect on compliers (LATE)', min: 0, max: 30, value: 20 }, { id: 'd', label: 'Direct effect of the offer on never-takers', min: 0, max: 10, step: 0.5, value: 0 }],
  }, (v, s, say) => {
    const at = Math.min(v.c, v.t), co = v.t - at, nt = 100 - v.t, itt = (co * v.l + nt * v.d) / 100, iv = co ? itt / (co / 100) : null;
    [['fill-est', at, 0], ['fill-trt', co, at], ['grey', nt, v.t]].forEach(([cls, w, x]) => rect(s, 10 + x * 3.4, 14, w * 3.4, 28, cls));
    legend(s, 66, [['fill-est', 'Always-takers', 1], ['fill-trt', 'Compliers', 1], ['grey', 'Never-takers', 1]]);
    say([['ITT', fix(itt)], ['IV estimate (ITT ÷ take-up gap)', iv === null ? 'none: no first stage' : fix(iv), true], ['IV bias', iv === null ? '—' : fix(iv - v.l)], ['IV estimates', v.c === 0 ? 'the TOT (= LATE)' : 'the LATE, not the TOT']]);
  });

  widget('11.2', 'Play: attrition from a useless treatment', 'The treatment does nothing. The lowest scorers leave. Scores are normally distributed.', {
    height: 0, controls: [{ id: 't', label: 'Lowest scorers leaving treatment (%)', min: 0, max: 40, value: 10 }, { id: 'c', label: 'Lowest scorers leaving control (%)', min: 0, max: 40, value: 0 }],
  }, (v, s, say) => {
    const mean = f => { if (!f) return 0; let lo = -6, hi = 6; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; Phi(m) < f ? lo = m : hi = m; } return 0.3989423 * Math.exp(-lo * lo / 2) / (1 - f); };
    const gap = mean(v.t / 100) - mean(v.c / 100);
    say([['Estimated effect (standard deviations)', fix(gap), true], ['True effect', '0'], ['For scale: STAR’s effect', '0.19']]);
  });

  widget('12.3', 'Play: spillovers', 'Spillovers to controls damage the experiment. Effects on non-takers inside the treatment group damage only IV.', {
    height: 0, controls: [{ id: 'e', label: 'True effect on takers', min: 0, max: 20, value: 10 }, { id: 'q', label: 'Take-up in treatment (%)', min: 10, max: 100, step: 5, value: 50 }, { id: 'c', label: 'Spillover to controls', min: -5, max: 5, step: 0.5, value: 0 }, { id: 'n', label: 'Spillover to non-takers in treatment', min: -5, max: 5, step: 0.5, value: 0 }],
  }, (v, s, say) => {
    const q = v.q / 100, clean = q * v.e + (1 - q) * v.n, itt = clean - v.c, iv = itt / q;
    say([['ITT you estimate', fix(itt), true], ['True effect of the offer', fix(clean)], ['IV you estimate', fix(iv), true], ['True effect on takers', fix(v.e)], ['Damaged', v.c ? 'the experiment: ITT and IV' : v.n ? 'IV only' : 'nothing']]);
  });

  widget('14.9', 'Play: randomisation inference', 'Ten villages with made-up outcomes, five treated. Every possible lottery gives a placebo effect. Where does the real one fall?', {
    height: 170, controls: [{ id: 'e', label: 'Effect added to the five treated villages', min: 0, max: 15, value: 6 }],
  }, (v, s, say) => {
    const base = [52, 47, 60, 55, 43, 58, 50, 45, 62, 48], treated = [0, 2, 4, 6, 8], y = base.map((x, i) => x + (treated.includes(i) ? v.e : 0)), total = y.reduce((a, b) => a + b), all = [];
    for (let m = 0; m < 1024; m++) { let k = 0, sum = 0; for (let i = 0; i < 10; i++) if (m >> i & 1) { k++; sum += y[i]; } if (k === 5) all.push((2 * sum - total) / 5); }
    const real = treated.reduce((a, i) => a + 2 * y[i], -total) / 5, p = all.filter(x => Math.abs(x) >= Math.abs(real) - 1e-9).length / all.length;
    const top = Math.max(...all.map(Math.abs)), X = x => 180 + x / top * 165, bins = Array(31).fill(0);
    all.forEach(x => bins[Math.round((x / top + 1) * 15)]++);
    const most = Math.max(...bins);
    bins.forEach((n, i) => { const x = (i / 15 - 1) * top; rect(s, X(x) - 4.5, 145 - n / most * 120, 9, n / most * 120, Math.abs(x) >= Math.abs(real) - top / 30 ? 'fill-est' : 'grey'); });
    line(s, 10, 145, 350, 145, 'axis'); line(s, X(real), 15, X(real), 145, 'mark dash'); text(s, X(0), 160, '0', 'mut', 'middle'); text(s, X(real), 12, 'real', '', 'middle');
    say([['Possible lotteries', String(all.length)], ['Real difference in means', fix(real, 1)], ['p-value', fix(p, 3)], ['At 5%', p < 0.05 ? 'reject no effect' : 'cannot reject', true]]);
  });
})();
