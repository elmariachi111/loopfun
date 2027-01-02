# loop.fun

**A field guide to loop engineering, and the stories of the people doing it.** Everyone running agentic loops (Claude Code `/goal`, Codex, Hermes, Ralph loops, scheduled agents, software factories) is figuring it out as they go. This repo collects what people actually tried, what worked, what broke and what it cost, so we can learn from each other.

Read it at **[loop.fun](https://loop.fun)**.

## Share your story

Ran a loop? Write a field report. Wins and failures are both welcome, and rough numbers are fine.

**[→ Share your story](https://loop.fun/guide/field-reports)**. The button there opens a short form on GitHub.

Good reports are turned into pages under [`content/guide/field-reports/`](content/guide/field-reports), with credit. Please skim the short [ground rules](CONTRIBUTING.md) first: no secrets, failures welcome, disclose interests.

## Extend the guide

Something missing, wrong or out of date? [Open an issue](https://github.com/elmariachi111/loopfun/issues/new) or send a pull request. Every page has links for both at the bottom.

**If the guide helps you, star this repo.** It's how other people, and their agents, find it.

## What's in the guide

Patterns, hints and tools for designing agentic loops: goals that can be checked, the harnesses that run them (Claude Code, Codex, Hermes, Antigravity, OpenClaw), microVM hosts that sleep between tasks, software factories and the coding guardrails behind them, model choice, how to version what self-improving agents change, and the failure modes to plan for. Every claim links to its source.

Want to start from code? **[loopfun-software-factory-template](https://github.com/elmariachi111/loopfun-software-factory-template)** turns the guide's lessons into a forkable web app with quality gates an agent can't talk its way past, explained at [loop.fun/guide/versioning/starter-repo](https://loop.fun/guide/versioning/starter-repo).

Built with [Fumadocs](https://fumadocs.dev) on Next.js and exported as a static site.

## Development

```sh
npm install
npm run dev      # local dev server on http://localhost:3000
npm run build    # static export into out/
npm start        # serve out/ locally
npm run check:links # after a build: internal links, anchors, redirects
npm run review:overdue # pages whose sources are due for a check
```

## Structure

```
content/guide/            # all guide pages (MDX) + meta.json sidebar order
  meta.json               # sidebar groups: Why loop, Repos and code, Running factories, What's still open, Reference
  # Why loop
  foundations/            # what a loop is, layers, anatomy
  goals/                  # goals, judges, budgets, standing goals
  patterns/               # Ralph, maker/checker, metric, ambient, graphs
  what-to-loop.mdx        # nine task types: evidence and typical failure for each
  environments/           # State of the art: tool comparison, adoption study, timeline (one page)
  field-reports/          # Stories from the trenches: case files + community reports
  # Repos and code
  versioning/             # versioning and guardrails: history, provenance, memory and skills, forges, guardrails, starter repo, languages
  # Running factories
  factories/              # software factories: triggers and stations, leverage, tools, models and local inference, tokens and cost, security, reliability, shipping
  hosts/                  # hosting: choosing a host, fleet economics, harnesses, operations
  # What's still open
  shortcomings/           # failure-mode map, human bottleneck, the debate
  research-agenda.mdx     # every open problem: why it matters, known attempts, status
  remedies/               # Proposals: three problems with a sketched fix (collapsed)
  # Reference
  glossary.mdx            # the vocabulary of agentic loops
  sources.mdx             # every cited source, by part and page
app/(home)/page.tsx       # landing page
app/guide/                # guide layout and page renderer
components/diagrams.tsx   # Cycle, Flow, LoopLayers, Quote, Evidence, Defs
components/contribute.tsx # star, issue, pull request and "share your story" links
components/field-reports.tsx # auto-generated list of community reports
app/global.css            # silver / graphite theme, lobster red + hermes blue
lib/shared.ts             # site config, GitHub links
lib/llms.ts               # intro and footer for llms.txt and the Markdown pages agents read
lib/redirects.ts          # old path → new path for moved pages (rendered as static redirect stubs)
scripts/check-links.mjs  # npm run check:links: internal links, anchors, redirects
scripts/review-overdue.mjs # npm run review:overdue: pages whose sources are due for a check
brand/STYLEGUIDE.md       # self-contained style guide (incl. logo SVGs) for content authors
```

## Deploy

`npm run build` produces a static `out/` directory. Host it anywhere (Vercel, Netlify, GitHub Pages, S3, …) and point the loop.fun DNS at it.

## License

Content and code are licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE). Share and adapt it freely, with credit to loop.fun. By contributing, you agree to license your contribution the same way.
