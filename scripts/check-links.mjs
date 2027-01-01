// Checks every internal link, #anchor and redirect against the built site.
// Usage: npm run build && npm run check:links
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'out');
const guide = path.join(root, 'content/guide');

if (!fs.existsSync(out)) {
  console.error('No out/ folder. Run `npm run build` first.');
  process.exit(1);
}

const problems = [];
const walk = (dir, ext) =>
  fs
    .readdirSync(dir, { recursive: true })
    .filter((f) => f.endsWith(ext))
    .map((f) => path.join(dir, f));

const pagePath = (file) =>
  `/guide/${path.relative(guide, file).replace(/\.mdx$/, '').replace(/(^|\/)index$/, '')}`.replace(/\/$/, '');

const htmlFile = (page) =>
  [path.join(out, `${page}.html`), path.join(out, page, 'index.html')].find((f) => fs.existsSync(f));

const idCache = new Map();
function ids(page) {
  if (!idCache.has(page)) {
    const file = htmlFile(page);
    const html = file ? fs.readFileSync(file, 'utf8') : '';
    idCache.set(page, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idCache.get(page);
}

const pages = walk(guide, '.mdx');
const live = new Set(pages.map(pagePath));

// Redirects: the old path is gone, the target is a live page, no chains, and the anchor exists.
const redirectSource = fs.readFileSync(path.join(root, 'lib/redirects.ts'), 'utf8');
const redirects = new Map(
  [...redirectSource.matchAll(/^\s*'(\/guide\/[^']+)':\s*'([^']+)'/gm)].map((m) => [m[1], m[2]]),
);
for (const [from, to] of redirects) {
  const [page, hash] = to.split('#');
  if (live.has(from)) problems.push(`redirect from a live page: ${from}`);
  if (!live.has(page)) problems.push(`redirect to a missing page: ${from} -> ${to}`);
  else if (hash && !ids(page).has(hash)) problems.push(`redirect to a missing anchor: ${from} -> ${to}`);
}

// Links as rendered: this covers MDX, cards, components, the sidebar and the home page.
const rendered = [...live, '/'];
let links = 0;
for (const page of rendered) {
  const file = page === '/' ? path.join(out, 'index.html') : htmlFile(page);
  if (!file) {
    problems.push(`not built: ${page}`);
    continue;
  }
  const hrefs = new Set([...fs.readFileSync(file, 'utf8').matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)].map((m) => m[1]));
  for (const href of hrefs) {
    if (!/^(#|\/guide)/.test(href)) continue;
    links++;
    const [target, hash] = href.split('#');
    const to = target.replace(/\/$/, '') || page;
    if (redirects.has(to)) problems.push(`${page} links to a moved page: ${href}`);
    else if (!live.has(to) && to !== '/') problems.push(`${page} links to a missing page: ${href}`);
    else if (hash && to !== '/' && !ids(to).has(decodeURIComponent(hash))) problems.push(`${page} links to a missing anchor: ${href}`);
  }
}

console.log(problems.join('\n') || 'No broken links.');
console.log(`${live.size} pages, ${links} internal links, ${redirects.size} redirects, ${problems.length} problems`);
process.exit(problems.length ? 1 : 0);
