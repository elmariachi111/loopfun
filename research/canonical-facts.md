# Canonical facts registry

Where each reused fact, figure, quote or story in the guide lives, and every place that retells it today. Built for the December 2026 restructure (issue #25; background in [restructure-audit-2026-12.md](restructure-audit-2026-12.md), section 3.1). Line numbers were taken from `main` on 20 December 2026 and will drift as pages are edited.

## How to use this registry

1. **Grep before you add.** Before writing a figure, quote or story, search this file and run `grep -rn "<distinctive term>" content app`. If the fact is here, don't retell it.
2. **Link the anchor.** Point to the canonical home with a short clause and a link (`see [the adoption study](/guide/...#adoption-study)`). One sentence of context is fine; the numbers, quotes and caveats stay on the home page.
3. **Update the row when a fact moves.** The run that builds a planned home creates the anchor, changes "Planned home" to the real path, and clears the "retold on" lines it replaced with links. A new fact used on two or more pages gets a new section here.
4. **Fix the source on the home page only.** When a row says "primary missing", the owning run links the original on the canonical page; the other pages just link the anchor.

Conventions: page paths are relative to `content/guide/` unless they start with `app/`. "Sites" counts the file:line entries under "Retold on" (the home's current lines included, `sources.mdx` listings excluded). Issue numbers are the GitHub issues that own each planned home.

## Summary

| Fact | Planned home (issue) | Evidence as tagged | Sites |
|---|---|---|---:|
| [Adoption study, arXiv 2608.21884](#adoption-study) | `environments/index.mdx#adoption-study` | primary | 9 |
| [Anthropic harness design post](#harness-design) | What a loop is (#26) | primary | 13 |
| [Stop hook as the loop mechanism](#stop-hook) | `environments/index.mdx#claude-code` | primary | 7 |
| [Hermes `/goal` "our take on the Ralph loop"](#hermes-goal) | `environments/index.mdx#hermes` | primary | 8 |
| [Managed Agents](#managed-agents) | Fleet economics (#32) | primary | 25 |
| [Host retention and runtime caps](#host-retention) | Choosing a host (#32) | primary | 12 |
| [Ralph origin story](#ralph-origin) | Patterns: Ralph (#27) | untagged | 12 |
| [Mori article and graph engineering](#graph-engineering) | Patterns: graphs and teams (#27) | anecdotal | 42 |
| [SlopCodeBench](#slopcodebench) | Judges and verification (#27) | primary | 9 |
| [Holdout scenarios](#holdout-scenarios) | Judges and verification (#27) | primary | 6 |
| [Haiku as the default judge](#haiku-judge) | Judges and verification (#27) | untagged | 6 |
| [`HEARTBEAT_OK`](#heartbeat-ok) | Standing goals and ambient loops (#27) | untagged | 3 |
| [HumanLayer lights-off rewrite](#humanlayer-rewrite) | Stories: case files (#29) | anecdotal | 9 |
| [Stripe Minions and two CI rounds](#stripe-minions) | Stories: case files (#29) | secondary | 15 |
| [264-hour, $47,000 ping-pong](#ping-pong) | Stories: case files (#29) | anecdotal | 7 |
| [Vercel AI SDK factory](#vercel-factory) | Stories: case files (#29) | primary | 15 |
| [StrongDM dark factory](#strongdm) | Stories: case files (#29) | primary (via a write-up) | 17 |
| [Karpathy autoresearch](#autoresearch) | Stories: case files (#29) | secondary | 14 |
| [relux.works Codex token burn](#relux-token-burn) | Tokens, plans and cost (#34) | anecdotal | 8 |
| [Weekly plan limits](#weekly-limits) | Tokens, plans and cost (#34) | contested | 6 |
| [22× cost of a three-agent harness](#harness-22x) | Tokens, plans and cost (#34) | secondary | 3 |
| [17% sandbox-escape defence rate](#sandbox-escape-17) | Security of unattended loops (#33) | secondary | 1 |
| [AgentLoop paper, arXiv 2609.33315](#agentloop) | Research agenda (#37) | primary | 6 |
| [Blake Crosley 15 to 20% orient overhead](#crosley-overhead) | Context, memory and skills (#31) | anecdotal | 3 |

---

## Why loop

### adoption-study

- **Fact:** *Loop Engineering: Building Blocks, Adoption, and Impact* (August 2026). Broad agreement on the building blocks; maker/checker the most emphasized; 36,710 repositories mined, 256 inspected, 217 confirmed loops (0.59%), 180 of them on repository events; no loop state files on default branches; benefit claims "rest almost entirely on anecdotes and self-reported productivity numbers".
- **Home:** `environments/index.mdx`, anchor `#adoption-study`.
- **Source:** https://arxiv.org/abs/2608.21884 (PDF: https://ctreude.ca/pdf/loop-engineering-building-blocks-adoption-2026.pdf)
- **Evidence:** primary. The 217 of 256 count is in the paper itself (abstract and section 4), so the GitHub summary is no longer cited.
- **Linked from (9):** `patterns/maker-checker.mdx`, `goals/open-questions.mdx`, `remedies/loop-reporting.mdx`, `shortcomings/context-and-memory.mdx`, `shortcomings/the-hype-debate.mdx`, `shortcomings/index.mdx`, `shortcomings/reliability.mdx`, `index.mdx`, `foundations/anatomy.mdx`. `foundations/anatomy.mdx` also lists the paper under its sources. Listed in `sources.mdx`.

### harness-design

- **Fact:** Anthropic's *Harness design for long-running apps* (March 2026): planner, generator and a separate evaluator that tests the running app; multi-hour full-stack builds; the GAN analogy.
- **Planned home:** What a loop is (#26), harness section, anchor `#harness-design`. Fullest today: `foundations/anatomy.mdx:77`.
- **Source:** https://www.anthropic.com/research/harness-design-long-running-apps (announcement: https://x.com/AnthropicAI/status/2036481033621623056). Summaries also cited: victorinollc.com, a gist, Ruh AI.
- **Evidence:** primary (`field-reports/public-record.mdx:37`).
- **Retold on (13):** `foundations/anatomy.mdx:77`, `patterns/maker-checker.mdx:13`, `patterns/maker-checker.mdx:17`, `patterns/maker-checker.mdx:39`, `goals/writing-goals.mdx:57`, `goals/judges.mdx:22`, `goals/judges.mdx:108`, `goals/open-questions.mdx:29`, `shortcomings/model-choice.mdx:46`, `shortcomings/the-hype-debate.mdx:23` (unlinked), `field-reports/public-record.mdx:37`, `foundations/four-layers.mdx:44`, `environments/index.mdx` (`#timeline`). Listed in `sources.mdx:17`.
- **See also:** the [22× cost figure](#harness-22x), which comes from a summary of this post.

### stop-hook

- **Fact:** A Claude Code Stop hook runs when Claude finishes responding. It blocks the stop with exit code 2 (reason on stderr) or with exit code 0 and a JSON `"decision": "block"` plus `reason`. After eight continuations in a row without a tool call, Claude Code ends the turn anyway. `/goal` is a wrapper around a session-scoped Stop hook; the official ralph-loop plugin uses the JSON form.
- **Home:** `environments/index.mdx`, anchor `#claude-code`.
- **Source:** https://code.claude.com/docs/en/hooks#stop and https://code.claude.com/docs/en/goal. Plugin: https://github.com/anthropics/claude-plugins-official/blob/main/plugins/ralph-loop/hooks/stop-hook.sh
- **Evidence:** primary.
- **Mentioned on (7):** mechanism: `patterns/ralph.mdx` (links the home), `glossary.mdx`, `foundations/four-layers.mdx`. Used as a building block: `goals/judges.mdx`, `factories/leverage.mdx`, `factories/starter-repo.mdx` (2 lines). Listed in `sources.mdx`.

### hermes-goal

- **Fact:** Hermes Agent's docs call `/goal` "our take on the Ralph loop", inspired by Codex's. A `goal_judge` model rules after each turn; quality gates (shell commands, optionally with frozen files) run before it; the default budget is 250 turns, then the goal pauses; a judge error counts as *continue*.
- **Home:** `environments/index.mdx`, anchor `#hermes`.
- **Source:** https://hermes-agent.nousresearch.com/docs/user-guide/features/goals
- **Evidence:** primary.
- **Retold on (8):** details from the same docs page: `patterns/graphs-and-teams.mdx`, `goals/writing-goals.mdx` (2 lines), `goals/judges.mdx` (3 lines), `goals/index.mdx`, `shortcomings/model-choice.mdx`. `patterns/ralph.mdx` links the home.
- **Note:** the default turn cap was 20 in earlier versions of this guide and is 250 in the docs as of December 2026. `goals/budgets-and-lifecycle.mdx` still says 20.

### ralph-origin

- **Fact:** Geoffrey Huntley's Ralph loop (July 2025): a shell one-liner that feeds the same prompt to a coding agent forever, progress kept in files; later an official Claude Code plugin, then `/goal`.
- **Planned home:** Patterns: Ralph (#27), anchor `#origin`. Today `patterns/ralph.mdx:13`.
- **Source:** primary missing. Pages credit Huntley through Steve Kinney, Sid Bharath and geocod.io. Original: Geoffrey Huntley, *Ralph Wiggum as a "software engineer"*, 14 July 2025, https://ghuntley.com/ralph/ (audit 7.2).
- **Evidence:** untagged.
- **Retold on (12):** `patterns/ralph.mdx:13`, `patterns/ralph.mdx:16`, `patterns/ralph.mdx:53`, `index.mdx:16`, `field-reports/public-record.mdx:10`, `environments/index.mdx` (`#timeline`), `foundations/what-is-a-loop.mdx:12`, `foundations/what-is-a-loop.mdx:15`, `glossary.mdx:12`, `foundations/four-layers.mdx:23`. Listed in `sources.mdx:35`, `sources.mdx:133`.
- **Note:** the pages quote the one-liner as `claude -p`; the original uses `claude-code`.

### graph-engineering

- **Fact:** Mori's X article *Harness, Loop and Graph* (12 December 2026) and the "graph engineering" wave after Peter Steinberger's "loops or graphs" post (18 July 2026). The article coined or popularised the glossary terms stall exit, `done_when`, join rule, undo-price gate and decay check.
- **Planned home:** Patterns: graphs and teams (#27), anchor `#graph-engineering` (exists today at `patterns/graphs-and-teams.mdx:33`). Glossary entries stay, labelled as one practitioner's terms.
- **Source:** https://x.com/0xjmori/status/2131733742292963674. "Graph engineering" round-ups: Towards Data Science, Analytics Vidhya (https://www.analyticsvidhya.com/blog/2026/08/agent-harness-loop-graph-engineering/).
- **Evidence:** anecdotal (`patterns/graphs-and-teams.mdx:47`, `foundations/harness-loop-graph.mdx:9`).
- **Retold on (42):**
  - Mori article: `foundations/harness-loop-graph.mdx` (whole page; lines 9, 33, 50, 61, 71, 79, 108, 127, 130, 151), `patterns/graphs-and-teams.mdx:35`, `patterns/graphs-and-teams.mdx:43`, `patterns/graphs-and-teams.mdx:47`, `patterns/graphs-and-teams.mdx:71`, `patterns/graphs-and-teams.mdx:72`, `patterns/graphs-and-teams.mdx:91`, `goals/writing-goals.mdx:61`, `goals/writing-goals.mdx:68`, `goals/writing-goals.mdx:73`, `goals/budgets-and-lifecycle.mdx:24`, `goals/budgets-and-lifecycle.mdx:30`, `goals/judges.mdx:47`, `goals/judges.mdx:89`, `shortcomings/reliability.mdx:32`, `shortcomings/reliability.mdx:38`
  - Glossary terms: `glossary.mdx:20` (stall exit), `:21` (`done_when`), `:31` (join rule), `:32` (undo-price gate), `:33` (decay check)
  - "Graph engineering" term: `patterns/graphs-and-teams.mdx:3`, `patterns/graphs-and-teams.mdx:33`, `patterns/graphs-and-teams.mdx:42`, `shortcomings/the-hype-debate.mdx:35`, `shortcomings/reliability.mdx:68`, `index.mdx:19`, `foundations/four-layers.mdx:46`, `foundations/four-layers.mdx:70`, `environments/index.mdx` (`#timeline`), `glossary.mdx:30`
  - Listed in `sources.mdx:112`, `sources.mdx:116`
- **Note:** `foundations/harness-loop-graph.mdx` is a single-source page of about 2,300 words, nearly three times the single-source cap.

### slopcodebench

- **Fact:** SlopCodeBench reveals requirements one checkpoint at a time: no agent solved a problem end to end, code quality fell in most runs, and asking for clean code didn't slow the decline.
- **Planned home:** Judges and verification (#27), anchor `#slopcodebench`. Fullest today: `factories/why-factories-fail.mdx:34`.
- **Source:** https://arxiv.org/abs/2603.24755 (runner: https://github.com/SprocketLab/slop-code-bench)
- **Evidence:** primary (`factories/pitfalls.mdx:38`, `factories/why-factories-fail.mdx:34`).
- **Retold on (9):** `shortcomings/verification.mdx:26`, `factories/languages.mdx:148`, `factories/languages.mdx:188`, `factories/leverage.mdx:71`, `factories/index.mdx:87`, `factories/pitfalls.mdx:38`, `factories/why-factories-fail.mdx:34`, `factories/why-factories-fail.mdx:52`, `factories/why-factories-fail.mdx:67`. Listed in `sources.mdx:195`.

### holdout-scenarios

- **Fact:** End-to-end scenarios kept outside the codebase, "similar to a 'holdout' set in model training", so the coding agent can't game them. StrongDM's core verification idea.
- **Planned home:** Judges and verification (#27), anchor `#holdout-scenarios`. Today `factories/leverage.mdx:17`.
- **Source:** primary missing. Pages cite Simon Willison's write-up (https://simonwillison.net/2026/Feb/7/software-factory/); StrongDM's own site (https://factory.strongdm.ai/weather-report, audit 7.1) is only in `sources.mdx:195`.
- **Evidence:** primary (`factories/leverage.mdx:17`), though the link is a secondary write-up.
- **Retold on (6):** `factories/anatomy.mdx:31`, `factories/leverage.mdx:17`, `factories/pitfalls.mdx:14`, `factories/who-runs-them.mdx:49`, `factories/starter-repo.mdx:42`, `glossary.mdx:48`.
- **Note:** all six lines also tell the [StrongDM](#strongdm) story. `factories/why-factories-fail.mdx:36` and `:52` use "held out" for benchmarks, a different sense.

### haiku-judge

- **Fact:** Claude Code's `/goal` uses a separate evaluator model, Haiku by default, after every turn.
- **Planned home:** Judges and verification (#27), anchor `#who-judges`. Today `goals/judges.mdx:27`.
- **Source:** https://code.claude.com/docs/en/goal
- **Evidence:** untagged (vendor docs).
- **Retold on (6):** `goals/judges.mdx:27`, `goals/judges.mdx:103`, `goals/index.mdx:44`, `shortcomings/model-choice.mdx:21`, `environments/index.mdx` (`#claude-code`).

### heartbeat-ok

- **Fact:** OpenClaw's heartbeat fired every 30 minutes by default; the agent read `HEARTBEAT.md` and replied `HEARTBEAT_OK` when nothing needed attention, and the gateway dropped the message. As of December 2026 it is an ordinary automation ("Proactive check", off by default): `HEARTBEAT.md` is not read, and `NO_REPLY` replaces `HEARTBEAT_OK`, which no longer silences a reply.
- **Planned home:** Standing goals and ambient loops (#27), anchor `#heartbeat`. Today `goals/standing-goals.mdx:26` and `patterns/ambient-loops.mdx:28`.
- **Source:** current state: https://docs.openclaw.ai/gateway/heartbeat (linked from `environments/index.mdx#openclaw`). Other pages cite third-party guides to the old design (https://launchmyopenclaw.com/openclaw-heartbeat-guide/, openclawconsult.com, agentfactory.panaversity.org).
- **Evidence:** untagged.
- **Retold on (3):** `patterns/ambient-loops.mdx:28`, `goals/standing-goals.mdx:26`, `environments/index.mdx` (`#openclaw`, current state).

### humanlayer-rewrite

- **Fact:** HumanLayer went "full lights-off" in July 2025 (30,000 to 40,000 lines nobody read) and rewrote it by hand in November 2025 after repeated unfixable bugs.
- **Planned home:** Stories: case files (#29), HumanLayer case file, anchor `#humanlayer`. Today `factories/who-runs-them.mdx:51`.
- **Source:** https://aaif.io/blog/dex-still-thinks-long-running-coding-agents-stink (audit 7.1). Dex Horthy's series: https://x.com/dexhorthy/status/2080697380379427275 and parts 2 and 3.
- **Evidence:** anecdotal (`factories/who-runs-them.mdx:25`).
- **Retold on (9):** `factories/who-runs-them.mdx:11`, `factories/who-runs-them.mdx:25`, `factories/who-runs-them.mdx:51`, `factories/who-runs-them.mdx:52`, `factories/pitfalls.mdx:38`, `factories/pitfalls.mdx:40`, `factories/pitfalls.mdx:82`, `factories/why-factories-fail.mdx:10`, `factories/why-factories-fail.mdx:26`. Listed in `sources.mdx:200`.
- **Related, not counted:** Horthy's wider argument (lights-off factories decay) is summarised on `factories/why-factories-fail.mdx` (whole page) and cited at `factories/leverage.mdx:13`, `goals/judges.mdx:29`, `shortcomings/humans.mdx:21`, `factories/languages.mdx:148`, `factories/index.mdx:87`, `factories/starter-repo.mdx:121`, `shortcomings/verification.mdx:26`. That argument's home is The debate (#37).

### stripe-minions

- **Fact:** Stripe's Minions turn a Slack message into a CI-passing PR; blueprints mix deterministic and agentic steps; at most two CI rounds before the branch goes back to a human; runs on devboxes.
- **Planned home:** Stories: case files (#29), Stripe case file, anchor `#stripe`. Today `factories/who-runs-them.mdx:30`.
- **Source:** primary missing. Every page cites ByteByteGo (https://blog.bytebytego.com/p/how-stripes-minions-ship-1300-prs). Original: Alistair Gray, *Minions: Stripe's one-shot, end-to-end coding agents*, 9 February 2026, https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents (audit 7.2).
- **Evidence:** secondary (`factories/who-runs-them.mdx:17`).
- **Retold on (15):** two CI rounds: `factories/who-runs-them.mdx:31`, `factories/anatomy.mdx:66`, `factories/leverage.mdx:39`, `factories/factory-as-code.mdx:127`, `factories/pitfalls.mdx:17`, `factories/starter-repo.mdx:37`. Minions otherwise: `factories/who-runs-them.mdx:9`, `factories/who-runs-them.mdx:17`, `factories/who-runs-them.mdx:30`, `factories/triggers.mdx:16`, `factories/anatomy.mdx:34`, `factories/leverage.mdx:29`, `factories/factory-as-code.mdx:125`, `factories/pitfalls.mdx:18`, `glossary.mdx:50`. Listed in `sources.mdx:193`.
- **Note:** the guide says "1,300+ PRs per week" (from ByteByteGo's headline); the original, per the audit, says "over a thousand merged PRs a week". Use the original's number.

### ping-pong

- **Fact:** Two of four LangChain agents sent requests to each other for 264 hours, about $47,000, stopped only when someone saw the billing dashboard. The issue seed lists "264-hour ping-pong" and "$47,000 bill" separately; they are the same story.
- **Planned home:** Stories: case files (#29), anchor `#ping-pong`. Today `field-reports/public-record.mdx:90`.
- **Source:** primary missing. All pages cite an aggregator post, https://baeseokjae.github.io/posts/ai-agent-api-cost-horror-story-2026/; the original report isn't linked.
- **Evidence:** anecdotal.
- **Retold on (7):** `field-reports/public-record.mdx:90`, `field-reports/public-record.mdx:92`, `field-reports/index.mdx:17`, `shortcomings/cost.mdx:28`, `patterns/graphs-and-teams.mdx:105`, `remedies/loop-reporting.mdx:59`, `shortcomings/reliability.mdx:26`.

### vercel-factory

- **Fact:** Vercel's AI SDK factory: GitHub webhooks into an issue queue, every issue classified first, sandboxed runs with only the secrets they need, a human approves every merge. Four weeks in: 25 to 35% of merged PRs, 70 to 80% of issues closed, open issues from 1,022 to 844.
- **Planned home:** Stories: case files (#29), anchor `#vercel`. Today `factories/who-runs-them.mdx:39`.
- **Source:** https://vercel.com/blog/building-a-software-factory-for-ai-sdk
- **Evidence:** primary (`factories/who-runs-them.mdx:20`, `factories/anatomy.mdx:46`, `factories/triggers.mdx:39`).
- **Retold on (15):** `factories/who-runs-them.mdx:10`, `factories/who-runs-them.mdx:20`, `factories/who-runs-them.mdx:39`, `factories/who-runs-them.mdx:40`, `factories/triggers.mdx:13`, `factories/triggers.mdx:39`, `factories/triggers.mdx:47`, `factories/anatomy.mdx:19`, `factories/anatomy.mdx:34`, `factories/anatomy.mdx:46`, `factories/anatomy.mdx:76`, `factories/leverage.mdx:19`, `factories/leverage.mdx:21`, `factories/pitfalls.mdx:48`, `factories/tools.mdx:15`. Listed in `sources.mdx:191`.
- **Note:** "Vercel Sandbox" (a host product, `hosts/firecracker.mdx`, `factories/pitfalls.mdx:18`) is a different fact.

### strongdm

- **Fact:** StrongDM's three-person AI team runs a dark factory: "Code must not be reviewed by humans", holdout scenarios, a satisfaction score, a Digital Twin Universe of third-party services, and "$1,000 on tokens today per human engineer".
- **Planned home:** Stories: case files (#29), anchor `#strongdm`. Today `factories/who-runs-them.mdx:48`.
- **Source:** primary missing. Pages cite Simon Willison (https://simonwillison.net/2026/Feb/7/software-factory/). StrongDM's own site, https://factory.strongdm.ai/weather-report (audit 7.1), appears only in `sources.mdx:195`.
- **Evidence:** primary (`factories/who-runs-them.mdx:23`), though the link is a secondary write-up.
- **Retold on (17):** `factories/who-runs-them.mdx:11`, `factories/who-runs-them.mdx:23`, `factories/who-runs-them.mdx:48`, `factories/who-runs-them.mdx:49`, `factories/anatomy.mdx:31`, `factories/leverage.mdx:17`, `factories/leverage.mdx:18`, `factories/leverage.mdx:63`, `factories/index.mdx:30`, `factories/index.mdx:79`, `factories/pitfalls.mdx:14`, `factories/pitfalls.mdx:20`, `factories/pitfalls.mdx:57`, `factories/pitfalls.mdx:81`, `factories/why-factories-fail.mdx:54`, `glossary.mdx:48`, `app/(home)/page.tsx:236`. Listed in `sources.mdx:191`, `sources.mdx:195`.
- **Note:** overlaps with [holdout scenarios](#holdout-scenarios); the holdout mechanism goes to Judges, the company story to the case file.

### autoresearch

- **Fact:** Karpathy's autoresearch (March 2026): an agent edits `train.py`, runs 5-minute experiments and keeps or discards each; about 700 experiments in two days. Tobi Lütke's overnight run (37 experiments) is a companion story.
- **Planned home:** Stories: case files (#29), anchor `#autoresearch`. Fullest today: `patterns/metric-loops.mdx:9`, which keeps a one-line example and a link.
- **Source:** primary missing. Pages cite Fortune, Noqta and The AI Daily Brief. Original: https://github.com/karpathy/autoresearch (audit 7.2).
- **Evidence:** secondary (`patterns/metric-loops.mdx:19`, `field-reports/public-record.mdx:51`).
- **Retold on (14):** `patterns/metric-loops.mdx:3`, `patterns/metric-loops.mdx:9`, `patterns/metric-loops.mdx:11`, `patterns/metric-loops.mdx:19`, `patterns/metric-loops.mdx:34`, `patterns/index.mdx:20`, `goals/budgets-and-lifecycle.mdx:18`, `shortcomings/the-hype-debate.mdx:23`, `field-reports/public-record.mdx:46`, `field-reports/public-record.mdx:51`, `field-reports/public-record.mdx:54`, `field-reports/index.mdx:17`, `environments/index.mdx` (`#timeline`).

## Running factories

### managed-agents

- **Fact:** Anthropic's Claude Managed Agents separate session log, harness and sandbox; about $0.08 per running session-hour on top of tokens, idle free; memory versions; self-hosted option (November 2026). Two other products share the name: DigitalOcean Managed Agents and Google's Managed Agents in the Gemini API.
- **Planned home:** Fleet economics (#32), anchor `#managed-runtimes`. Today `hosts/fleet-economics.mdx:82`.
- **Source:** https://anthropic.com/engineering/managed-agents, pricing https://platform.claude.com/docs/en/about-claude/pricing, memory https://platform.claude.com/docs/en/managed-agents/memory. DigitalOcean: https://www.digitalocean.com/blog/why-we-built-managed-agents. Google: the Gemini API launch post linked in `sources.mdx:45`.
- **Evidence:** primary (`hosts/fleet-economics.mdx:83`).
- **Retold on (25):**
  - Anthropic: `hosts/fleet-economics.mdx:25`, `:82`, `:83`, `:85`, `:101`, `:122`, `:141`, `:173`, `:184`, `shortcomings/context-and-memory.mdx:61`, `hosts/costs.mdx:73`, `versioning/provenance.mdx:85`, `versioning/landscape.mdx:37`, `versioning/skills-and-memory.mdx:20`, `:44`, `:50`, `environments/index.mdx` (`#sdks`), `foundations/anatomy.mdx:45`
  - Google (Gemini API): `environments/index.mdx` (`#sdks`, `#timeline`)
  - DigitalOcean appears only on the home page (`hosts/fleet-economics.mdx:50`, `:193`).
  - Listed in `sources.mdx:30`, `:45`, `:162`, `:213`
- **Note:** the $0.08 session-hour figure appears on `hosts/costs.mdx:73` and `hosts/fleet-economics.mdx:85` and `:122`, consistently. The skills and memory details belong to Context, memory and skills (#31) and can stay there with a link to the pricing home.

### host-retention

- **Fact:** How long each host keeps a sleeping machine, and how long a session may run. E2B keeps paused sandboxes indefinitely (Hobby sessions capped at 1 hour, Pro at 24); Vercel snapshots expire 30 days after last use (sessions up to 45 minutes on Hobby, 24 hours on Pro); Modal filesystem snapshots 30 days, memory snapshots 7; Daytona archives after 7 days; Blaxel's low tiers have a TTL; Cloudflare backups 3 days; Docker cloud sandboxes 1 hour; AgentCore sessions 8 hours.
- **Planned home:** Choosing a host (#32), one table, anchor `#retention-and-caps`. Fullest today: the table at `hosts/operations.mdx:26`.
- **Source:** vendor docs per host, e.g. https://docs.e2b.dev/sandbox/persistence, https://vercel.com/docs/sandbox/concepts/snapshots, https://e2b.dev/pricing, https://docs.blaxel.ai/Sandboxes/best-practices.
- **Evidence:** primary where tagged (`hosts/fleet-economics.mdx:73`, `hosts/firecracker.mdx` Vercel section).
- **Retold on (12):** `hosts/index.mdx:32`, `hosts/index.mdx:67`, `hosts/operations.mdx:3`, `hosts/operations.mdx:24`, `hosts/operations.mdx:26`, `hosts/firecracker.mdx:93`, `hosts/firecracker.mdx:102`, `hosts/firecracker.mdx:113`, `hosts/firecracker.mdx:114`, `hosts/costs.mdx:40`, `hosts/fleet-economics.mdx:73`, `hosts/fleet-economics.mdx:169`.
- **Note:** the short versions disagree on Modal. `hosts/index.mdx:67` says "Vercel and Modal snapshots expire after 30 days"; `hosts/fleet-economics.mdx:169` says "Modal memory snapshots last 7 days". The operations table reconciles them (filesystem 30, memory 7); the merged table should keep both numbers. AgentCore's 8 hours and Docker's 1 hour each appear on one page only.

### relux-token-burn

- **Fact:** relux.works' analysis of 3,808 Codex sessions: goal mode re-fired about 0.03 s after each turn, 173 continuations in 48 minutes each re-reading 120k to 470k tokens, and 52 goal sessions used about half of all input tokens.
- **Planned home:** Tokens, plans and cost (#34), anchor `#codex-goal-burn`. Today `shortcomings/cost.mdx:26`.
- **Source:** https://relux.works/en/blog/codex-goal-token-burn/
- **Evidence:** anecdotal (`shortcomings/cost.mdx:26`, `field-reports/public-record.mdx:87`).
- **Retold on (8):** `shortcomings/cost.mdx:26`, `shortcomings/cost.mdx:27`, `goals/budgets-and-lifecycle.mdx:58`, `environments/index.mdx` (`#codex`, one sentence until #34 lands), `field-reports/public-record.mdx:83`, `field-reports/public-record.mdx:85`, `field-reports/public-record.mdx:87`. Listed in `sources.mdx:125`.

### weekly-limits

- **Fact:** Anthropic added weekly usage limits for Claude Code in 2025 to curb continuous 24/7 background use; in late October 2026 Max 20x became Ultra and verified Ultra accounts lost the five-hour window, while weekly limits stayed. Codex users report burning a weekly limit in a day.
- **Planned home:** Tokens, plans and cost (#34), anchor `#plan-limits`. Today `shortcomings/cost.mdx:37`.
- **Source:** https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/ (reporting; Anthropic's own announcement isn't linked). Ultra: vanja.io, Developer's Digest.
- **Evidence:** secondary for the 2025 dates; contested on whether the Ultra change covers interactive Claude Code sessions (`environments/index.mdx#timeline`).
- **Retold on (4):** `shortcomings/cost.mdx:37`, `shortcomings/cost.mdx:39`, `environments/index.mdx` (`#claude-code`, `#timeline`). Listed in `sources.mdx:168`.
- **Note:** the caps were announced on 28 July 2025 and took effect on 28 August 2025 (both dates are in the TechCrunch piece).

### harness-22x

- **Fact:** A full run of Anthropic's three-agent harness took about 6 hours and $200, roughly 22× a solo agent.
- **Planned home:** Tokens, plans and cost (#34), anchor `#multi-agent-cost`. Today `shortcomings/cost.mdx:30`.
- **Source:** primary missing. All three pages cite a Ruh AI summary (https://www.ruh.ai/blogs/...); check the [Anthropic post](#harness-design) for the figure before keeping it.
- **Evidence:** secondary.
- **Retold on (3):** `patterns/maker-checker.mdx:37`, `shortcomings/cost.mdx:30`, `field-reports/public-record.mdx:36`.

### sandbox-escape-17

- **Fact:** OpenClaw-style personal agents were reported highly susceptible to sandbox escape, with an average defence rate of about 17%.
- **Planned home:** Security of unattended loops (#33), anchor `#sandbox-escape`. Today `shortcomings/security.mdx:18`.
- **Source:** https://arxiv.org/html/2603.10387, linked on `shortcomings/security.mdx:18` next to the SoftwareSeni summary.
- **Evidence:** secondary.
- **Retold on (1):** `shortcomings/security.mdx:18`.

## What's still open and context

### agentloop

- **Fact:** *AgentLoop: Runtime Control of Slot-closed Execution Loops* (September 2026) stops a loop when iterations stop adding information, and reports large savings.
- **Planned home:** Research agenda (#37), anchor `#agentloop`. Today `goals/open-questions.mdx:28`.
- **Source:** https://arxiv.org/abs/2609.33315
- **Evidence:** primary (`goals/open-questions.mdx:28`).
- **Retold on (6):** `goals/open-questions.mdx:28`, `goals/budgets-and-lifecycle.mdx:43`, `remedies/loop-reporting.mdx:57`, `shortcomings/reliability.mdx:47`, `shortcomings/cost.mdx:63`, `idea-board.mdx:38`. Listed in `sources.mdx:63`.

### crosley-overhead

- **Fact:** One practitioner found re-reading state from the filesystem the most effective fix for memory degradation, at a 15 to 20% "orient" overhead per pass.
- **Planned home:** Context, memory and skills (#31), anchor `#state-on-disk`. Today `shortcomings/context-and-memory.mdx:23`. Decided after the grep: both tellings are about memory degradation, and the Ralph page can link it.
- **Source:** https://blakecrosley.com/blog/agent-memory-degradation
- **Evidence:** anecdotal.
- **Retold on (3):** `shortcomings/context-and-memory.mdx:9`, `shortcomings/context-and-memory.mdx:23`, `patterns/ralph.mdx:27`.
