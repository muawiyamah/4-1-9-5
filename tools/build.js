// Rebuild index.html after editing the notes:
//   npm install markdown-it @vscode/markdown-it-katex   then   node tools/build.js
// assets/katex.min.css and fonts must come from the same katex version that plugin uses.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const katex = require('@vscode/markdown-it-katex');
const md = require('markdown-it')({ html: false, linkify: false }).use(katex.default || katex);
const esc = md.utils.escapeHtml;

let src = fs.readFileSync(path.join(root, 'PP419_T3_Difference-in-Differences.md'), 'utf8').replace(/\r\n/g, '\n');
src = src.replace(/^---\n[\s\S]*?\n---\n/, '');
// Obsidian image embeds and links to notes that are not published here
src = src.replace(/!\[\[([^\]]+)\]\]/g, (_, f) => `\n![Difference-in-differences diagram](<${encodeURI(f)}>)\n`);
src = src.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, t, a) => `*${a || t}*`);

src = src.replace(/^(> (?!\[!).*)(?=\n> )/gm, '$1  ');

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
let html = render(src);
html = html.replace(/<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g, '<pre class="mermaid">$1</pre>');
html = html.replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, '</table></div>');
const toc = [];
html = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, t) => {
  const id = 's' + (toc.length + 1); toc.push(`<li><a href="#${id}">${t}</a></li>`);
  return `<h2 id="${id}">${t}</h2>`;
});
const title = html.match(/<h1>[\s\S]*?<\/h1>/)[0];
html = html.replace(title, '');
const header = `<header><h1>Topic 3: Difference-in-Differences</h1><p>PP419</p></header>`;
const nav = `<nav><details id="toc"><summary>Contents</summary><button id="answers" type="button">Show all answers</button> <button id="theme" type="button">Light mode</button><ul>${toc.join('')}</ul></details></nav>`;

fs.writeFileSync(path.join(root, 'index.html'), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc('Topic 3: Difference-in-Differences · PP419')}</title>
<script>if(localStorage.theme==='light')document.documentElement.dataset.theme='light';</script>
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap">
<link rel="stylesheet" href="assets/katex.min.css"><link rel="stylesheet" href="assets/style.css">
</head><body>${header}
<div class="layout">
${nav}
<main>
${html}
</main>
</div>
<script src="assets/widgets.js"></script>
<script src="assets/page.js"></script>
<script src="assets/mermaid.min.js"></script>
<script>mermaid.initialize({startOnLoad:true,theme:document.documentElement.dataset.theme==='light'?'neutral':'dark'});</script>
</body></html>
`);
