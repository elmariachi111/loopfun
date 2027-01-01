// Lists guide pages whose sources need a check: `npm run review:overdue`.
// What counts as a check is in AGENTS.md, "Checking sources".
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = 'content/guide';
// Keep in step with `snapshotMaxAgeDays` in lib/shared.ts.
const maxAgeDays = 90;
// The source library is a list of links, not a page of claims.
const skip = new Set(['sources.mdx']);

const overdue = [];
const unchecked = [];

for (const path of readdirSync(root, { recursive: true }).sort()) {
  if (!path.endsWith('.mdx') || skip.has(path)) continue;
  const [, frontmatter, body] = readFileSync(join(root, path), 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const field = (name) => frontmatter.match(new RegExp(`^${name}:\\s*['"]?([^'"\\s]+)`, 'm'))?.[1];
  const status = field('status');
  const checked = field('sourcesChecked');

  if (!checked) {
    // A page that cites nothing outside this project has nothing to check.
    const citesSources = /\]\(https?:\/\/(?!github\.com\/elmariachi111\/)/.test(body);
    if (citesSources) unchecked.push({ path, status });
    continue;
  }
  const age = Math.floor((Date.now() - Date.parse(checked)) / 86_400_000);
  if (status === 'snapshot' && age > maxAgeDays) overdue.push({ path, checked, age });
}

overdue.sort((a, b) => b.age - a.age);
// Snapshot pages drift fastest, so they come first.
unchecked.sort((a, b) => (b.status === 'snapshot') - (a.status === 'snapshot'));

console.log(`Snapshot pages last checked more than ${maxAgeDays} days ago: ${overdue.length}`);
for (const { path, checked, age } of overdue) console.log(`  ${path}  (${checked}, ${age} days)`);
console.log(`\nPages with sources that have never been fully checked: ${unchecked.length}`);
for (const { path, status } of unchecked) console.log(`  ${path}  (${status})`);
