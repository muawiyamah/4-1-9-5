const toc = document.getElementById('toc');
const wide = matchMedia('(min-width:64rem)');
const fit = () => { toc.open = wide.matches; };
fit(); wide.addEventListener('change', fit);
toc.addEventListener('click', e => { if (e.target.closest('a') && !wide.matches) toc.open = false; });

const button = document.getElementById('answers');
button.addEventListener('click', () => {
  const open = button.textContent.startsWith('Show');
  document.querySelectorAll('main details').forEach(d => { d.open = open; });
  button.textContent = open ? 'Hide all answers' : 'Show all answers';
});

const heads = [...document.querySelectorAll('main h2')], links = [...toc.querySelectorAll('a')];
const onScroll = () => {
  let now = -1; heads.forEach((h, i) => { if (h.getBoundingClientRect().top < 120) now = i; });
  links.forEach((a, i) => a.classList.toggle('on', i === now));
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

const theme = document.getElementById('theme'), root = document.documentElement;
theme.textContent = root.dataset.theme === 'light' ? 'Dark mode' : 'Light mode';
theme.addEventListener('click', () => {
  localStorage.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  location.reload(); // the flowchart is drawn once, so redraw the page in the new colours
});

// Collapsible headings: each h2 and h3 folds everything up to the next heading of its level or higher
for (const tag of ['H3', 'H2']) {
  document.querySelectorAll('main ' + tag).forEach(h => {
    const body = document.createElement('div');
    body.className = 'body';
    while (h.nextSibling && !(h.nextSibling.tagName === 'H2' || h.nextSibling.tagName === tag)) body.append(h.nextSibling);
    h.after(body);
    h.classList.add('fold');
    h.tabIndex = 0;
    h.setAttribute('aria-expanded', 'true');
    const flip = () => { body.hidden = !body.hidden; h.setAttribute('aria-expanded', String(!body.hidden)); };
    h.addEventListener('click', flip);
    h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
  });
}
// A contents link opens the section it points to
toc.addEventListener('click', e => {
  const link = e.target.closest('a');
  if (!link) return;
  const h = document.getElementById(link.hash.slice(1));
  if (h.getAttribute('aria-expanded') === 'false') h.click();
  h.scrollIntoView();
});
