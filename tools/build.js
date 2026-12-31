// Rebuild index.html after editing the notes:
//   npm install markdown-it @vscode/markdown-it-katex   then   node tools/build.js
// assets/katex.min.css and fonts must come from the same katex version that plugin uses.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const katex = require('@vscode/markdown-it-katex');
const md = require('markdown-it')({ html: false, linkify: false }).use(katex.default || katex);
const esc = md.utils.escapeHtml;

// Obsidian callouts ("> [!question]- title") become collapsible boxes
function render(text) {
  const lines = text.split('\n'); let out = '', buf = [];
  const flush = () => { out += md.render(buf.join('\n')); buf = []; };
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^> \[!(\w+)\]-\s*(.*)$/);
    if (!m) { buf.push(lines[i]); continue; }
    flush();
    const body = [];
    while (i + 1 < lines.length && /^>/.test(lines[i + 1]) && !/^> \[!/.test(lines[i + 1])) body.push(lines[++i].replace(/^> ?/, ''));
    out += `<details class="${m[1]}"><summary>${md.renderInline(m[2])}</summary>${md.render(body.join('\n'))}</details>\n`;
  }
  flush(); return out;
}
function note(file, tidy) {
  let src = fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '');
  if (tidy) src = tidy(src);
  // Obsidian image embeds and links to notes that are not published here
  src = src.replace(/!\[\[([^\]]+)\]\]/g, (_, f) => `\n![Difference-in-differences diagram](<${encodeURI(f)}>)\n`);
  src = src.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, t, a) => `*${a || t}*`);
  src = src.replace(/^(> (?!\[!).*)(?=\n> )/gm, '$1  ');
  src = src.replace(/^> \[!\w+\] (.*)$/gm, '> **$1**\n>');
  let n = 0;
  return render(src).replace(/<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g, '<pre class="mermaid">$1</pre>')
    .replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, '</table></div>')
    .replace(/<h2>/g, () => `<h2 id="s${++n}">`).replace(/<h1>[\s\S]*?<\/h1>/, '');
}

const TOPICS = ['Causal Inference', 'Experiments', 'Difference-in-Differences', 'Synthetic Controls',
  'Regression Discontinuity', 'Non-Standard Standard Errors', 'Calibration'];
const READY = { 1: true, 2: true, 3: true, 4: true };
const CONDENSED = { 1: 'Causal-Inference', 2: 'Experiments', 3: 'Difference-in-Differences', 4: 'Synthetic-Controls', 5: 'Regression-Discontinuity', 6: 'Non-Standard-Standard-Errors', 7: 'Calibration' };
const topicFile = n => CONDENSED[n] ? `topic-${n}-condensed.html` : `topic-${n}.html`;
const versions = (n, on) => CONDENSED[n] ? `<div class="tabs"><a${on === 0 ? ' class="on"' : ''} href="topic-${n}-condensed.html">Condensed</a><a${on === 2 ? ' class="on"' : ''} href="topic-${n}-cards.html">Review cards</a><a${on === 1 ? ' class="on"' : ''} href="topic-${n}.html">Full notes</a></div>\n` : '';

// Condensed notes: drop vault-only lines and point links between topics at their pages
function tidyCondensed(src) {
  return src.replace(/^(> |- )?\*\*(Full note|Related notes):\*\*.*\n/gm, '')
    .replace(/^> \*\*Notation/gm, '>\n> **Notation')
    .replace(/\[\[PP419_T(\d)_[^\]]*\]\]/g, (_, n) => `[Topic ${n}](${topicFile(Number(n))})`)
    // maths touching a letter or digit is not picked up by the maths plugin
    .replace(/\$\\to\$/g, '→').replace(/\$\\ge\$/g, '≥').replace(/\$k\$s/g, '*k*s')
    .replace(/`\[outside( formula)?\]( erratum)?`/g, (_, f, e) => `(outside source${e ? ', erratum' : ''})`)
    .replace(/`\[sim\]`/g, '(simulation)');
}
const DISCLAIMER = '<p class="disclaimer">Student study notes. They may contain errors and are not official course material.</p>';

function page(file, tabTitle, heading, sub, body, scripts = '') {
  fs.writeFileSync(path.join(root, file), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(tabTitle)}</title>
<script>try{if(localStorage.theme==='light')document.documentElement.dataset.theme='light'}catch(e){}</script>
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap">
<link rel="stylesheet" href="assets/katex.min.css"><link rel="stylesheet" href="assets/style.css">
</head><body>
<canvas class="particles" aria-hidden="true"></canvas>
<a class="seal" href="index.html" aria-label="Home"><img src="assets/seal.svg" alt="Muawiya seal" width="64" height="64"></a>
<header><h1>${esc(heading)}</h1><p>${esc(sub)}</p></header>
<main>
${DISCLAIMER}
${body}
</main>
${scripts}<script src="assets/page.js"></script>
</body></html>
`);
}

const cards = TOPICS.map((t, i) => `<a class="card${READY[i + 1] || CONDENSED[i + 1] ? '' : ' soon'}" href="${topicFile(i + 1)}"><span>Topic ${i + 1}</span><strong>${esc(t)}</strong><small>${READY[i + 1] ? 'Read the notes →' : CONDENSED[i + 1] ? 'Read the condensed note →' : 'Coming soon'}</small></a>`).join('\n');
page('index.html', 'PP419 study notes', 'Study notes', 'PP419', `<div class="tabs"><a class="on" href="index.html">Topics</a><a href="exam-strategy.html">Exam strategy</a></div>\n<div class="cards">\n${cards}\n</div>`);

TOPICS.forEach((t, i) => {
  const n = i + 1, heading = `Topic ${n}: ${t}`;
  if (n === 3) {
    page('topic-3.html', `${heading} · PP419`, heading, 'PP419', versions(3, 1) + note('PP419_T3_Difference-in-Differences.md'),
      '<script src="assets/mermaid.min.js"></script>\n<script>mermaid.initialize({startOnLoad:true,theme:document.documentElement.dataset.theme===\'light\'?\'neutral\':\'dark\'});</script>\n<script src="assets/widgets.js"></script>\n');
  } else if (n === 4) {
    page('topic-4.html', `${heading} · PP419`, heading, 'PP419', versions(4, 1) + note('PP419_T4_Synthetic-Controls.md'),
      '<script src="assets/mermaid.min.js"></script>\n<script>mermaid.initialize({startOnLoad:true,theme:document.documentElement.dataset.theme===\'light\'?\'neutral\':\'dark\'});</script>\n<script src="assets/widgets-4.js"></script>\n');
  } else if (n === 1) {
    page('topic-1.html', `${heading} · PP419`, heading, 'PP419', versions(1, 1) + note('PP419_T1_Causal-Inference.md'), '<script src="assets/widgets-1.js"></script>\n');
  } else if (n === 2) {
    page('topic-2.html', `${heading} · PP419`, heading, 'PP419', versions(2, 1) + note('PP419_T2_Experiments.md'), '<script src="assets/widgets-2.js"></script>\n');
  } else {
    page(`topic-${n}.html`, `${heading} · PP419`, heading, 'PP419', versions(n, 1) + '<p class="empty">These notes are not up yet.</p>\n<p><a href="index.html">← All topics</a></p>');
  }
});

Object.entries(CONDENSED).forEach(([n, slug]) => {
  const heading = `Topic ${n}: ${TOPICS[n - 1]}`;
  page(`topic-${n}-condensed.html`, `${heading} (condensed) · PP419`, heading, 'PP419',
    versions(Number(n), 0) + `<div class="condensed">${note(`PP419_T${n}_${slug}_Condensed.md`, tidyCondensed)}</div>`);
});

// Review cards: front and rear for each topic, from one Markdown file
const cardText = fs.readFileSync(path.join(root, 'PP419_Review_Cards.md'), 'utf8').replace(/\r\n/g, '\n');
cardText.split(/^## Topic /m).slice(1).forEach(section => {
  const n = Number(section.match(/^\d+/)[0]);
  const flash = [...section.matchAll(/^Q: (.*)\nA: (.*)$/gm)].map(([, q, a]) =>
    `<button type="button" class="flash"><span class="front"><small>Front</small><br>${md.renderInline(q)}</span><span class="back" hidden><small>Rear</small><br>${md.renderInline(a)}</span></button>`).join('\n');
  const heading = `Topic ${n}: ${TOPICS[n - 1]}`;
  page(`topic-${n}-cards.html`, `${heading} (review cards) · PP419`, heading, 'PP419',
    versions(n, 2) + `<div class="deck" data-topic="${n}">\n${flash}\n</div>`, '<script src="assets/cards.js"></script>\n');
});

// Exam strategy: its own tab, built from the .md with personal to-dos and reminders left out
const tabs = on => `<div class="tabs"><a${on === 0 ? ' class="on"' : ''} href="index.html">Topics</a><a${on === 1 ? ' class="on"' : ''} href="exam-strategy.html">Exam strategy</a></div>`;
let plan = fs.readFileSync(path.join(root, 'PP419_Exam_Strategy.md'), 'utf8').replace(/\r\n/g, '\n')
  .replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^# .*\n/m, '');
const swap = (from, to) => { if (!plan.includes(from)) throw new Error('Strategy text changed: ' + from); plan = plan.replace(from, to); };
const cut = (from, to) => { const a = plan.indexOf(from), b = plan.indexOf(to); if (a < 0 || b < a) throw new Error('Strategy section changed: ' + from); plan = plan.slice(0, a) + plan.slice(b); };
swap('ahead of the official timetable. **Confirm it.**', 'ahead of the official timetable. Check the timetable.');
cut('**Workflow by depth**', '**T6 must-knows:**');
plan = plan.replace(/^- \[ \] /gm, '- ');
swap('- **T7** top-up if the check below exposes gaps', '- **T7** top-up if the practice question below exposes gaps');
swap('- Questions ready for 5 January', '- Have questions ready for 5 January');
swap('## Open item: T7 check', '## T7 practice question');
swap('not from a past paper. Not yet answered.', 'not from a past paper.');
plan = plan.replace(/\[\[([^\]]+)\]\]/g, '$1').replace(/^> \[!\w+\] (.*)$/gm, '> **$1**\n>');
const planHtml = md.render(plan).replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, '</table></div>')
  .split('<h2>').map((part, i) => i ? `<h2 id="s${i}">${part}` : part).join('');
page('exam-strategy.html', 'Exam strategy · PP419', 'Exam strategy', 'PP419', tabs(1) + planHtml);
