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
function note(file) {
  let src = fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '');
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

const cards = TOPICS.map((t, i) => `<a class="card${READY[i + 1] ? '' : ' soon'}" href="topic-${i + 1}.html"><span>Topic ${i + 1}</span><strong>${esc(t)}</strong><small>${READY[i + 1] ? 'Read the notes →' : 'Coming soon'}</small></a>`).join('\n');
page('index.html', 'PP419 study notes', 'Study notes', 'PP419', `<div class="tabs"><a class="on" href="index.html">Topics</a><a href="exam-strategy.html">Exam strategy</a><a href="tracker.html">Tracker</a></div>\n<div class="cards">\n${cards}\n</div>`);

TOPICS.forEach((t, i) => {
  const n = i + 1, heading = `Topic ${n}: ${t}`;
  if (n === 3) {
    page('topic-3.html', `${heading} · PP419`, heading, 'PP419', note('PP419_T3_Difference-in-Differences.md'),
      '<script src="assets/mermaid.min.js"></script>\n<script>mermaid.initialize({startOnLoad:true,theme:document.documentElement.dataset.theme===\'light\'?\'neutral\':\'dark\'});</script>\n<script src="assets/widgets.js"></script>\n');
  } else if (n === 4) {
    page('topic-4.html', `${heading} · PP419`, heading, 'PP419', note('PP419_T4_Synthetic-Controls.md'),
      '<script src="assets/mermaid.min.js"></script>\n<script>mermaid.initialize({startOnLoad:true,theme:document.documentElement.dataset.theme===\'light\'?\'neutral\':\'dark\'});</script>\n<script src="assets/widgets-4.js"></script>\n');
  } else if (n === 1) {
    page('topic-1.html', `${heading} · PP419`, heading, 'PP419', note('PP419_T1_Causal-Inference.md'), '<script src="assets/widgets-1.js"></script>\n');
  } else if (n === 2) {
    page('topic-2.html', `${heading} · PP419`, heading, 'PP419', note('PP419_T2_Experiments.md'), '<script src="assets/widgets-2.js"></script>\n');
  } else {
    page(`topic-${n}.html`, `${heading} · PP419`, heading, 'PP419', '<p class="empty">These notes are not up yet.</p>\n<p><a href="index.html">← All topics</a></p>');
  }
});

// Exam strategy: its own tab, built from the .md with personal to-dos and reminders left out
const tabs = on => `<div class="tabs"><a${on === 0 ? ' class="on"' : ''} href="index.html">Topics</a><a${on === 1 ? ' class="on"' : ''} href="exam-strategy.html">Exam strategy</a><a href="tracker.html">Tracker</a></div>`;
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
