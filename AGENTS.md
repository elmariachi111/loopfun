# AGENTS.md

Orientation for coding agents working on this repo. Read this first. Humans should start with `README.md` and `CONTRIBUTING.md`; this file is the condensed version plus the gotchas earlier agent runs hit.

## What this repo is

**loop.fun** is a field guide to *loop engineering*: designing the loops that keep AI agents working toward a goal (Claude Code `/goal`, Codex, Hermes, Ralph loops, scheduled agents, software factories). It is a **content site**: almost every change is an MDX page under `content/guide/`. The code (Next.js 16 + Fumadocs, exported as a static site) only changes when a page needs a new component.

The guide's intent:
- **Explain concepts and trade-offs, don't document commands.** Readers already use agents. Command flags live in the tools' own docs, linked from our pages.
- **Every claim links to its source**, and shaky claims carry an evidence badge. A claim that can't be confirmed is left out, not hedged: pages never narrate what the maintainers couldn't verify or read.
- **Snapshot, not spec.** The space moves monthly. Pages say when they were researched and that readers should check vendor docs.
- License: CC BY 4.0 (content). Contributions follow `CONTRIBUTING.md`: no secrets, failures welcome, disclose interests.

## Layout

```
content/guide/                 all guide pages (MDX) + meta.json per folder (sidebar order)
  meta.json                    top-level sidebar: sections and "---Group---" separators
  index.mdx                    "Start here": three reading paths, the evidence legend, what "sources checked" means
  foundations/ goals/ patterns/ what-to-loop.mdx environments/ field-reports/   "Why loop" group
  versioning/                  "Repos and code" group
  factories/ hosts/            "Running factories" group
  shortcomings/ research-agenda.mdx remedies/   "What's still open" group
  glossary.mdx, sources.mdx    "Reference" group: vocabulary; the source library (every cited source, by part and page)
components/diagrams.tsx        Cycle, Flow, LoopLayers, Quote, Evidence, Defs
components/mdx.tsx             which components MDX pages can use (registry)
brand/STYLEGUIDE.md            colors, type, shapes, components, writing rules. Read section 7 at least.
research/                      working research notes (not published). Put long research dumps here.
lib/shared.ts                  site config, GitHub links
.github/ISSUE_TEMPLATE/        the field-report form behind every "Share your story" button
lib/llms.ts                    intro and footer of llms.txt and the Markdown pages: facts and options for agents, never commands
lib/redirects.ts               moved pages: old path → new path
scripts/review-overdue.mjs     lists pages whose sources are due for a check
scripts/check-links.mjs        checks internal links, anchors and redirects in out/
app/                           Next.js routes (home, guide renderer, OG images, llms.txt)
```

## Setup and verification

```sh
npm ci            # Node 20+; no other setup, no env vars needed
npm run dev       # http://localhost:3000
npm run build     # static export to out/. ALWAYS run before committing.
npm run types:check
npm run check:links      # after a build: internal links, #anchors and redirects
npm run review:overdue   # pages whose sources need a check; see "Checking sources"
```

There are no tests. `npm run build` fails on broken MDX or frontmatter, so it is the gate; `npm run check:links` then finds broken links and anchors, which the build doesn't. For a visual check, serve `out/` (`npx serve out`) and screenshot with Playwright.

## Adding or changing pages

1. **Frontmatter is required:** `title` (keep under ~45 chars, it's the OG card), `description` (one or two sentences, ideally under 125 chars, **never over 160**: search engines cut it there), `icon` and `status` (`snapshot` for products, prices and anything that drifts within months; `evergreen` for concepts and stories). `sourcesChecked` is a date with a strict meaning: see "Checking sources" below. Optional `seoTitle` replaces only the `<title>` tag, for pages whose sidebar title is too short or playful to be found in search (e.g. "Start here"). Keep it plain and under ~50 chars.
   Case files under `field-reports/` also set `caseFile: true`; pages there without it are listed as community reports.
   SEO plumbing (canonical URLs, sitemap, robots.txt, JSON-LD) is generated from this frontmatter in `lib/seo.ts`, `app/sitemap.ts` and `app/robots.ts`; new pages need nothing extra.
2. **List the page in its folder's `meta.json`**, or it won't appear in the sidebar. A new section also goes in `content/guide/meta.json`, needs its own `meta.json` with `title` and `icon`, an entry in its part's card on the home page (`parts` in `app/(home)/page.tsx`), and a line in the README's structure block. Add it to a reading path on `content/guide/index.mdx` only if it belongs in that path's five to seven pages.
3. **Icons must exist in `lucide-react`'s `icons` map**, or they silently render as nothing. Some names exported by the package (e.g. `Fingerprint`, `History`) are *not* in the map. Check every icon:
   ```sh
   node -e "const l=require('lucide-react');for(const f of require('child_process').execSync('grep -rh \"^icon:\" content/guide').toString().trim().split('\n')){const i=f.split(': ')[1];if(!l.icons[i])console.log('MISSING',i)}"
   ```
4. **Add new sources to `content/guide/sources.mdx`**, on the line of the first page (in sidebar order) that links them. Each source is listed once. Put `°` after weak ones: aggregators, vendor marketing, single unconfirmed posts. When the last page that cites a source drops it, remove it there too.
5. Link generously to other guide pages (`/guide/goals/judges` etc.); cross-links are a big part of the value.
6. **Moving, renaming or merging a page:** add `old path → new path` to `lib/redirects.ts` (the build renders a `noindex` meta-refresh stub there, kept out of the sitemap and llms.txt; it fails if the old path is still a live page), update `meta.json`, and fix inbound links: `grep -rn "/guide/<old-path>" content app lib`. One name per section: the folder `meta.json` title, the index page `title`, the home page and the "Start here" paths all use it.
7. **Add new or substantially rewritten pages to "Recently updated"** on the home page: the `recentlyUpdated` array in `app/(home)/page.tsx`, newest first. Keep the last three or so and drop the oldest.

## Checking sources

`sourcesChecked: YYYY-MM-DD` in the frontmatter shows readers "Sources checked <date>" under the title. It's a statement about the **claims**, not about the file, so it isn't a "last updated" date.

**Set or move the date only when, on that day, someone:**
1. opened every source the page's claims rest on (a search snippet or a summary doesn't count),
2. compared the page's figures, quotes, dates, licences and statuses with what the source says now, and
3. fixed or removed what no longer matched.

**Don't touch it** for copy edits, rewrites, moved sections, link fixes, formatting or a green build. Adding one new, checked claim doesn't move the date either: the rest of the page is as old as before.

**If a source can't be opened** (paywall, login, blocked), replace it with one that can, drop the claim, or leave the date as it was. A page that has never been fully checked has no date, and nothing is shown.

On `snapshot` pages older than 90 days, readers also see that the page may be out of date. `npm run review:overdue` lists those pages, plus every page with sources that has never been fully checked. When you check a page with a "Snapshot: <Month YYYY>" callout, update its month too.

## MDX components (from `components/mdx.tsx`)

`<Callout type="warn|info" title>`, `<Cards>`/`<Card title href description>`, `<Steps>`/`<Step>`, `<Tabs items={[...]}>`/`<Tab value>`, `<Accordions>`/`<Accordion title>`, `<Cycle steps center highlight>`, `<Flow steps repeat caption>`, `<Defs items={[[term, meaning], ...]}>`, `<Quote by where href>`, `<Evidence level="primary|secondary|anecdotal|contested" />`.

Gotchas:
- **`<Defs>` renders plain strings.** Markdown (backticks, links, bold) inside its items shows up literally. Use a Markdown table when you need formatting.
- **`<Cycle center="…">`** sits inside the ring: keep it to one or two short words or it overflows.
- **Markdown tables** are the house style for comparisons.
- Inline SVG must use token classes (`text-fd-primary`, `stroke-loop-blue`), never raw hex.

## Writing rules (short form; full version in `brand/STYLEGUIDE.md`)

- **Community voice, not a company's.** loop.fun is an open knowledge base (CC BY 4.0), not a product. Don't write "our repo", "our take" or "we recommend": say "this guide", "the maintainers" or just state the point. Companion projects (like the starter repo) are "maintained alongside this guide", not "ours". An inclusive "we" for everyone running loops ("so we can learn from each other") is fine, and so are quotes.
- **No em dashes** anywhere. Use a period, colon or parentheses. Check with `grep -rn "—" content/`.
- Sentence case for headings. Short paragraphs. **Bold the key phrase.** British-leaning spelling is used in places ("behaviour", "centre"); match the page you're editing.
- Tag claims with `<Evidence />`: vendor docs or papers = primary; reporting = secondary; one person's numbers = anecdotal; sources disagree = contested.
- Vendor benchmarks are labelled as vendor claims. Funding and prices are "check before quoting".
- Pages that survey a fast-moving market open or close with a dated "snapshot" callout.
- Don't invent products, versions or dates. If a research source can't be confirmed, leave the claim out.
- **No self-doubt, no self-reference.** No "we couldn't confirm", "we haven't seen", "the maintainers worked from a copy", and no "How this fits the rest of the guide" or "this guide's take" sections. Say what a source does or doesn't contain ("the docs don't say whether…"), tag its strength with `<Evidence />`, and link related pages inline. Caveats about a summarised source are fine when they're statements about the source.
- **One home per fact.** Before adding a figure, quote or story, check `research/canonical-facts.md` and `grep -rn` the content. If it already has a home, link that anchor instead of retelling it. A new fact used on two or more pages gets an entry in the registry; when you move a fact, update its entry.
- **Single-source cap.** A page built on one source stays under ~800 words, says so in its first paragraph, and is a case file unless the source is primary research. Page templates (explanation, pattern card, comparison, case file, open problem) are in `brand/STYLEGUIDE.md` section 8.

## Research workflow that has worked

Big sections (hosts, factories, versioning) were researched by fanning out 3 parallel web-research subagents, each with a narrow brief (vendors / forges / paradigms), asking for: mechanism, license, self-hostable or GA status, date, 1-3 primary URLs, and explicit "[unconfirmed]" markers. Then spot-check the most surprising claims yourself with WebFetch before publishing. Today's date matters: the content is written "as of" a month, so put dates on statuses.

## Git and PRs

- Work on a feature branch and open a PR against `main`. Keep one topic per PR.
- Don't commit `out/`, `.next/`, `.source/`, `dist/` or `node_modules/` (all gitignored).
- PR descriptions: what was added, where it sits in the sidebar, how it was verified (build output, screenshots), and which claims are least certain.
