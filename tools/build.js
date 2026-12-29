// Rebuild index.html after editing the notes:
//   npm install markdown-it @vscode/markdown-it-katex   then   node tools/build.js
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
const nav = `<nav><details><summary>Contents</summary><ul>${toc.join('')}</ul></details></nav>`;
html = html.replace('</h1>', '</h1>\n' + nav);

fs.writeFileSync(path.join(root, 'index.html'), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc('PP419 Topic 3: Difference-in-Differences')}</title>
<link rel="stylesheet" href="assets/katex.min.css"><link rel="stylesheet" href="assets/style.css">
</head><body><main>
${html}
</main>
<script src="assets/mermaid.min.js"></script>
<script>mermaid.initialize({startOnLoad:true,theme:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'neutral'});</script>
</body></html>
`);
