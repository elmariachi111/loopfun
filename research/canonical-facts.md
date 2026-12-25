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
| [Anthropic harness design post](#harness-design) | `/guide/foundations/what-is-a-loop#harness-design` (built, #26) | primary | 11 |
| [Core model and other cuts](#core-model) | `/guide/foundations/what-is-a-loop` (built, #26) | primary; the harness/loop/graph cut anecdotal | - |
| [Loopability table](#loopable) | `/guide/goals#loopable` (built, #26) | primary for the criterion | - |
| [Stall exit](#stall-exit) | `/guide/goals/budgets-and-lifecycle#stall-the-third-exit` (built, #26) | anecdotal | - |
| [Stop hook as the loop mechanism](#stop-hook) | `environments/index.mdx#claude-code` | primary | 7 |
| [Hermes `/goal` "our take on the Ralph loop"](#hermes-goal) | `environments/index.mdx#hermes` | primary | 8 |
| [Managed Agents](#managed-agents) | Fleet economics (#32, built) | primary | 9 |
| [Host retention and runtime caps](#host-retention) | Hosting (#32, built) | primary | 0 |
| [Duty-cycle cost model](#duty-cycle-model) | Fleet economics (#32, built) | arithmetic on primary rates | 0 |
| [Serving models locally](#local-inference) | `factories/models.mdx#local-inference` (#35, built) | primary; Raschka's measurements anecdotal | 0 |
| [Self-hosted sandboxes](#self-hosted-sandboxes) | `factories/models.mdx#self-hosting` (#35, built) | primary | 0 |
| [Ralph origin story](#ralph-origin) | `/guide/patterns/ralph#origin` (built, #27) | primary | 6 |
| [Mori article and graph engineering](#graph-engineering) | `/guide/patterns/graphs-and-teams#graph-engineering` (built, #27) | anecdotal | 11 |
| [SlopCodeBench](#slopcodebench) | `/guide/goals/judges#slopcodebench` (built, #27) | primary | 3 |
| [Holdout scenarios](#holdout-scenarios) | `/guide/goals/judges#holdout-scenarios` (built, #27) | primary | 2 |
| [Haiku as the default judge](#haiku-judge) | `/guide/goals/judges#who-judges` (built, #27) | primary | 2 |
| [Test access and reward hacking](#test-access) | `/guide/goals/judges#holdout-scenarios` (built, #27) | primary | - |
| [Quiet token (`NO_REPLY`, formerly `HEARTBEAT_OK`)](#heartbeat-ok) | `/guide/patterns/ambient-loops#heartbeat` (built, #27) | primary | 2 |
| [HumanLayer lights-off rewrite](#humanlayer-rewrite) | Stories: case files (#29) | anecdotal | 9 |
| [Stripe Minions and two CI rounds](#stripe-minions) | Stories: case files (#29) | secondary | 14 |
| [264-hour, $47,000 ping-pong](#ping-pong) | Stories: case files (#29) | anecdotal | 6 |
| [Vercel AI SDK factory](#vercel-factory) | Stories: case files (#29) | primary | 15 |
| [StrongDM dark factory](#strongdm) | Stories: case files (#29) | primary (via a write-up) | 17 |
| [Karpathy autoresearch](#autoresearch) | Stories: case files (#29) | secondary | 14 |
| [relux.works Codex token burn](#relux-token-burn) | Tokens, plans and cost (#34, built) | anecdotal | 1 |
| [Weekly plan limits](#weekly-limits) | Tokens, plans and cost (#34, built) | secondary and primary | 1 |
| [Cost of a three-agent harness](#harness-22x) | Tokens, plans and cost (#34, built) | primary | 2 |
| [Batch, flex and off-peak prices](#token-tiers) | Tokens, plans and cost (#34, built) | primary | 0 |
| [17% sandbox-escape defence rate](#sandbox-escape-17) | Security of unattended loops (#33) | secondary | 1 |
| [AgentLoop paper, arXiv 2609.33315](#agentloop) | Research agenda (#37) | primary | 4 |
| [Blake Crosley 15 to 20% orient overhead](#crosley-overhead) | `versioning/skills-and-memory` (done, #31) | anecdotal | 1 |

---

## Why loop

### adoption-study

- **Fact:** *Loop Engineering: Building Blocks, Adoption, and Impact* (August 2026). Broad agreement on the building blocks; maker/checker the most emphasized; 36,710 repositories mined, 256 inspected, 217 confirmed loops (0.59%), 180 of them on repository events; no loop state files on default branches; benefit claims "rest almost entirely on anecdotes and self-reported productivity numbers".
- **Home:** `environments/index.mdx`, anchor `#adoption-study`.
- **Source:** https://arxiv.org/abs/2608.21884 (PDF: https://ctreude.ca/pdf/loop-engineering-building-blocks-adoption-2026.pdf)
- **Evidence:** primary. The 217 of 256 count is in the paper itself (abstract and section 4), so the GitHub summary is no longer cited.
- **Linked from (9):** `patterns/maker-checker.mdx`, `goals/open-questions.mdx`, `remedies/loop-reporting.mdx`, `versioning/skills-and-memory.mdx`, `shortcomings/the-hype-debate.mdx`, `shortcomings/index.mdx`, `shortcomings/reliability.mdx`, `index.mdx`, `foundations/anatomy.mdx`. `foundations/anatomy.mdx` also lists the paper under its sources. Listed in `sources.mdx`.

### harness-design

- **Fact:** Anthropic's *Harness design for long-running apps* (March 2026): planner, generator and a separate evaluator that tests the running app; multi-hour full-stack builds; the GAN analogy.
- **Home:** `/guide/foundations/what-is-a-loop#harness-design` (built in #26). The sprint contract is told there too.
- **Source:** https://www.anthropic.com/research/harness-design-long-running-apps (announcement: https://x.com/AnthropicAI/status/2036481033621623056). Summaries also cited: victorinollc.com, a gist, Ruh AI.
- **Evidence:** primary (`field-reports/public-record.mdx:37`).
- **Retold on (4):** `patterns/maker-checker.mdx` (evaluator dropped as overhead, plus a link), `goals/judges.mdx` (why a separate evaluator), `goals/open-questions.mdx`, `field-reports/public-record.mdx`. Links to the home: `foundations/anatomy.mdx`, `goals/index.mdx`, `factories/why-factories-fail.mdx`, `factories/models.mdx`, `shortcomings/the-hype-debate.mdx`. Listed in `sources.mdx`.
- **See also:** the [cost of a run](#harness-22x), from the same post.

### core-model

- **Fact:** The guide's one model of a loop: plan, act, check, decide, wrapped by a goal and a harness. Also the four layers, Ng's three loops, guides vs. sensors (Böckeler), and working vs. waiting loops.
- **Home:** `/guide/foundations/what-is-a-loop` (built in #26). Anchors: `#cycle`, `#four-layers`, `#three-loops`, `#harness-loop-graph`, `#guides-and-sensors`, `#working-and-waiting`. The building blocks are on `/guide/foundations/anatomy`, the five parts of a goal on `/guide/goals#five-parts`. Working vs. waiting loops in detail: `hosts/index.mdx`.
- **Source:** https://www.deeplearning.ai/the-batch/issue-359 (Ng), https://www.martinfowler.com/articles/harness-engineering.html (Böckeler), https://anthropic.com/engineering/building-agents-with-the-claude-agent-sdk (the cycle), https://www.anthropic.com/engineering/building-effective-agents (workflow vs. agent).
- **Evidence:** primary.
- **Retold on:** `shortcomings/humans.mdx:17` (Ng, one sentence and a link), `factories/leverage.mdx:23` (guides and sensors; #33).

### loopable

- **Fact:** A task can be looped if a reproducible check exists to stop on, plus the table of five example tasks. Only the criterion and the "Nobel-worthy novel" example come from the paper; the other rows are the guide's own illustrations.
- **Home:** `/guide/goals#loopable` (built in #26). #30 builds on it.
- **Source:** https://arxiv.org/pdf/2607.00038, section 4. "Repetitive, reviewable, valuable": https://www.firecrawl.dev/blog/loop-engineering
- **Evidence:** primary for the criterion.

### stall-exit

- **Fact:** The third way out of a loop: stop and escalate when the same result comes back twice, or two passes bring it no closer. Five named endings: success, no-op, blocked, stalled, exhausted.
- **Home:** `/guide/goals/budgets-and-lifecycle#stall-the-third-exit` (built in #26).
- **Source:** Mori (see [graph engineering](#graph-engineering)); the endings and "two barren rounds" from https://arxiv.org/pdf/2607.00038
- **Evidence:** anecdotal.
- **Retold on:** `shortcomings/reliability.mdx` and `goals/judges.mdx` link it; `glossary.mdx` defines it.

### stop-hook

- **Fact:** A Claude Code Stop hook runs when Claude finishes responding. It blocks the stop with exit code 2 (reason on stderr) or with exit code 0 and a JSON `"decision": "block"` plus `reason`. After eight continuations in a row without a tool call, Claude Code ends the turn anyway. `/goal` is a wrapper around a session-scoped Stop hook; the official ralph-loop plugin uses the JSON form.
- **Home:** `environments/index.mdx`, anchor `#claude-code`.
- **Source:** https://code.claude.com/docs/en/hooks#stop and https://code.claude.com/docs/en/goal. Plugin: https://github.com/anthropics/claude-plugins-official/blob/main/plugins/ralph-loop/hooks/stop-hook.sh
- **Evidence:** primary.
- **Mentioned on (5):** mechanism: `patterns/ralph.mdx` (links the home), `glossary.mdx`. Used as a building block: `factories/leverage.mdx`, `versioning/starter-repo.mdx` (2 lines). Listed in `sources.mdx`.

### hermes-goal

- **Fact:** Hermes Agent's docs call `/goal` "our take on the Ralph loop", inspired by Codex's. A `goal_judge` model rules after each turn; quality gates (shell commands, optionally with frozen files) run before it; the default budget is 250 turns, then the goal pauses; a judge error counts as *continue*.
- **Home:** `environments/index.mdx`, anchor `#hermes`.
- **Source:** https://hermes-agent.nousresearch.com/docs/user-guide/features/goals
- **Evidence:** primary.
- **Retold on (4):** details from the same docs page: `goals/judges.mdx` (judge call, broken judge), `goals/index.mdx`, `factories/models.mdx`. `patterns/ralph.mdx` links the home.
- **Note:** the default turn cap was 20 in earlier versions of this guide and is 250 in the docs as of December 2026.

### ralph-origin

- **Fact:** Geoffrey Huntley's Ralph loop (14 July 2025): a shell one-liner, `while :; do cat PROMPT.md | claude-code ; done`, that feeds the same prompt to a coding agent forever, progress kept in files; later an official Claude Code plugin, then `/goal`.
- **Home:** `/guide/patterns/ralph#origin` (built in #27).
- **Source:** Geoffrey Huntley, *Ralph Wiggum as a "software engineer"*, https://ghuntley.com/ralph/
- **Evidence:** primary.
- **Retold on (6):** `foundations/what-is-a-loop.mdx` (the one-liner and a link), `environments/index.mdx` (`#timeline`, one line), `index.mdx` (one clause), `field-reports/public-record.mdx`, `glossary.mdx`, `app/(home)/page.tsx`. Listed in `sources.mdx`.

### graph-engineering

- **Fact:** The "graph engineering" wave after Peter Steinberger's "loops or graphs" post (18 July 2026) and Hamel Husain's "Loop Engineering Is Dead. Enter Graph Engineering", both described as jokes; LangGraph as state machines since January 2024. Also Mori's X article *Harness, Loop and Graph* (12 December 2026): the L0 to L5 ladder, the graph design rules, and the terms stall exit, `done_when`, join rule, undo-price gate and decay check.
- **Home:** `/guide/patterns/graphs-and-teams` (built in #27). Anchors: `#graph-engineering` (the wave), `#ladder` (Mori's rungs and the decay check), `#design-rules` (join rule, undo-price gate). `foundations/harness-loop-graph` was merged in here.
- **Source:** the wave: https://wec.wiline.com/docs/news/loop-engineering-graph-engineering-what-survives/ and https://www.louisbouchard.ai/graph-engineering-explained/. LangGraph: https://blog.langchain.com/langgraph/. Mori: https://x.com/0xjmori/status/2131733742292963674
- **Evidence:** secondary for the wave, anecdotal for Mori.
- **Retold on (11):** `foundations/what-is-a-loop.mdx` (`#harness-loop-graph`, the three-part split), `goals/judges.mdx` (`#feedback-not-verdicts`), `goals/index.mdx` (one sentence on `done_when`), `goals/budgets-and-lifecycle.mdx` ([stall exit](#stall-exit), home), `shortcomings/reliability.mdx` (six pathologies), `shortcomings/the-hype-debate.mdx` (one paragraph, links the home), `environments/index.mdx` (`#timeline`), `glossary.mdx` (graph engineering, plus Mori's five terms, each labelled as one practitioner's). Listed in `sources.mdx`.

### slopcodebench

- **Fact:** SlopCodeBench reveals requirements one checkpoint at a time (36 problems, 196 checkpoints, 15 agents): no agent solved a problem end to end, the best passed 14.8% of checkpoints, structural erosion rose in 77% of runs and verbosity in 75.5%, and quality guidance cut the starting level by up to a third without slowing the decline.
- **Home:** `/guide/goals/judges#slopcodebench` (built in #27).
- **Source:** https://arxiv.org/abs/2603.24755 (runner: https://github.com/SprocketLab/slop-code-bench)
- **Evidence:** primary.
- **Linked from (3):** `factories/leverage.mdx`, `factories/pitfalls.mdx`, `factories/why-factories-fail.mdx` (what Horthy makes of it stays there). `factories/index.mdx` names it on a card. Listed in `sources.mdx`.

### holdout-scenarios

- **Fact:** End-to-end scenarios "often stored outside the codebase (similar to a 'holdout' set in model training)", scored by a model for "satisfaction". StrongDM's core verification idea.
- **Home:** `/guide/goals/judges#holdout-scenarios` (built in #27), with the trade-off (see [test access](#test-access)).
- **Source:** https://factory.strongdm.ai/ (Justin McCarthy, 6 February 2026). Write-up: https://simonwillison.net/2026/Feb/7/software-factory/
- **Evidence:** primary.
- **Retold on (2):** `factories/who-runs-them.mdx` (one clause in the StrongDM story, #29), `glossary.mdx`. Linked from `factories/leverage.mdx`, `factories/anatomy.mdx`, `factories/pitfalls.mdx`.
- **Note:** all of these also touch the [StrongDM](#strongdm) story. `factories/why-factories-fail.mdx` uses "held out" for benchmarks, a different sense.

### test-access

- **Fact:** What happens when agents can or can't reach the tests. ImpossibleBench: hiding tests cut cheating to near zero but lowered legitimate scores; read-only tests kept the scores and stopped edits, but not special-casing. Reward Hacking Benchmark: exploit rates from 0% to 13.9% across 13 models; simple hardening cut them by 87.7% (relative).
- **Home:** `/guide/goals/judges` (built in #27), anchors `#false-done` and `#holdout-scenarios`.
- **Source:** https://arxiv.org/pdf/2510.20270 (section 5.2) and https://arxiv.org/pdf/2605.02964
- **Evidence:** primary.

### haiku-judge

- **Fact:** Claude Code's `/goal` uses a separate evaluator model, Haiku by default, after every turn. Hermes also calls a judge (your main model by default); Codex and Antigravity let the working model decide. A separate judge is a trade-off, not a rule every tool follows.
- **Home:** `/guide/goals/judges#who-judges` (built in #27). The per-tool mechanism stays on `/guide/environments`.
- **Source:** https://code.claude.com/docs/en/goal, https://hermes-agent.nousresearch.com/docs/user-guide/features/goals
- **Evidence:** primary.
- **Retold on (2):** `factories/models.mdx` (#35), `environments/index.mdx` (`#claude-code`).

### heartbeat-ok

- **Fact:** The quiet token: a fixed reply meaning "nothing to report" that the harness drops. In OpenClaw it is `NO_REPLY`. The older design (a 30-minute heartbeat that read `HEARTBEAT.md` and answered `HEARTBEAT_OK`) is retired: the file is not read, the old token no longer silences a reply, and the successor job, "Proactive check", is off by default.
- **Home:** `/guide/patterns/ambient-loops#heartbeat` (built in #27).
- **Source:** https://docs.openclaw.ai/gateway/heartbeat and https://docs.openclaw.ai/concepts/messages
- **Evidence:** primary.
- **Retold on (2):** `environments/index.mdx` (`#openclaw`, the tool's current state), `glossary.mdx`. `shortcomings/security.mdx` still describes loops that read `HEARTBEAT.md` (#33).

### humanlayer-rewrite

- **Fact:** HumanLayer went "full lights-off" in July 2025 (30,000 to 40,000 lines nobody read) and rewrote it by hand in November 2025 after repeated unfixable bugs.
- **Planned home:** Stories: case files (#29), HumanLayer case file, anchor `#humanlayer`. Today `factories/who-runs-them.mdx:51`.
- **Source:** https://aaif.io/blog/dex-still-thinks-long-running-coding-agents-stink (audit 7.1). Dex Horthy's series: https://x.com/dexhorthy/status/2080697380379427275 and parts 2 and 3.
- **Evidence:** anecdotal (`factories/who-runs-them.mdx:25`).
- **Retold on (9):** `factories/who-runs-them.mdx:11`, `factories/who-runs-them.mdx:25`, `factories/who-runs-them.mdx:51`, `factories/who-runs-them.mdx:52`, `factories/pitfalls.mdx:38`, `factories/pitfalls.mdx:40`, `factories/pitfalls.mdx:82`, `factories/why-factories-fail.mdx:10`, `factories/why-factories-fail.mdx:26`. Listed in `sources.mdx:200`.
- **Related, not counted:** Horthy's wider argument (lights-off factories decay) is summarised on `factories/why-factories-fail.mdx` (whole page) and cited at `factories/leverage.mdx:13`, `goals/judges.mdx:29`, `shortcomings/humans.mdx:21`, `factories/index.mdx:87`, `versioning/starter-repo.mdx` (what it leaves out), `versioning/languages.mdx` (last line). That argument's home is The debate (#37).

### stripe-minions

- **Fact:** Stripe's Minions turn a Slack message into a CI-passing PR; blueprints mix deterministic and agentic steps; at most two CI rounds before the branch goes back to a human; runs on devboxes.
- **Planned home:** Stories: case files (#29), Stripe case file, anchor `#stripe`. Today `factories/who-runs-them.mdx:30`.
- **Source:** primary missing. Every page cites ByteByteGo (https://blog.bytebytego.com/p/how-stripes-minions-ship-1300-prs). Original: Alistair Gray, *Minions: Stripe's one-shot, end-to-end coding agents*, 9 February 2026, https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents (audit 7.2).
- **Evidence:** secondary (`factories/who-runs-them.mdx:17`).
- **Retold on (14):** two CI rounds: `factories/who-runs-them.mdx:31`, `factories/anatomy.mdx:66`, `factories/leverage.mdx:39`, `factories/factory-as-code.mdx:127`, `factories/pitfalls.mdx:17`. Minions otherwise: `factories/who-runs-them.mdx:9`, `factories/who-runs-them.mdx:17`, `factories/who-runs-them.mdx:30`, `factories/triggers.mdx:16`, `factories/anatomy.mdx:34`, `factories/leverage.mdx:29`, `factories/factory-as-code.mdx:125`, `factories/pitfalls.mdx:18`, `glossary.mdx:50`. Listed in `sources.mdx:193`.
- **Note:** the guide says "1,300+ PRs per week" (from ByteByteGo's headline); the original, per the audit, says "over a thousand merged PRs a week". Use the original's number.

### ping-pong

- **Fact:** Two of four LangChain agents sent requests to each other for 264 hours, about $47,000, stopped only when someone saw the billing dashboard. The issue seed lists "264-hour ping-pong" and "$47,000 bill" separately; they are the same story.
- **Planned home:** Stories: case files (#29), anchor `#ping-pong`. Today `field-reports/public-record.mdx:90`.
- **Source:** primary missing. All pages cite an aggregator post, https://baeseokjae.github.io/posts/ai-agent-api-cost-horror-story-2026/; the original report isn't linked.
- **Evidence:** anecdotal.
- **Retold on (7):** `field-reports/public-record.mdx:90`, `field-reports/public-record.mdx:92`, `field-reports/index.mdx:17`, `patterns/graphs-and-teams.mdx` (one sentence, no figures), `remedies/loop-reporting.mdx:59`, `shortcomings/reliability.mdx:26`.

### vercel-factory

- **Fact:** Vercel's AI SDK factory: GitHub webhooks into an issue queue, every issue classified first, sandboxed runs with only the secrets they need, a human approves every merge. Four weeks in: 25 to 35% of merged PRs, 70 to 80% of issues closed, open issues from 1,022 to 844.
- **Planned home:** Stories: case files (#29), anchor `#vercel`. Today `factories/who-runs-them.mdx:39`.
- **Source:** https://vercel.com/blog/building-a-software-factory-for-ai-sdk
- **Evidence:** primary (`factories/who-runs-them.mdx:20`, `factories/anatomy.mdx:46`, `factories/triggers.mdx:39`).
- **Retold on (15):** `factories/who-runs-them.mdx:10`, `factories/who-runs-them.mdx:20`, `factories/who-runs-them.mdx:39`, `factories/who-runs-them.mdx:40`, `factories/triggers.mdx:13`, `factories/triggers.mdx:39`, `factories/triggers.mdx:47`, `factories/anatomy.mdx:19`, `factories/anatomy.mdx:34`, `factories/anatomy.mdx:46`, `factories/anatomy.mdx:76`, `factories/leverage.mdx:19`, `factories/leverage.mdx:21`, `factories/pitfalls.mdx:48`, `factories/tools.mdx:15`. Listed in `sources.mdx:191`.
- **Note:** "Vercel Sandbox" (a host product, `hosts/index.mdx`, `factories/pitfalls.mdx:18`) is a different fact.

### strongdm

- **Fact:** StrongDM's three-person AI team runs a dark factory: "Code must not be reviewed by humans", holdout scenarios, a satisfaction score, a Digital Twin Universe of third-party services, and "$1,000 on tokens today per human engineer".
- **Planned home:** Stories: case files (#29), anchor `#strongdm`. Today `factories/who-runs-them.mdx:48`.
- **Source:** primary missing. Pages cite Simon Willison (https://simonwillison.net/2026/Feb/7/software-factory/). StrongDM's own site, https://factory.strongdm.ai/weather-report (audit 7.1), appears only in `sources.mdx:195`.
- **Evidence:** primary (`factories/who-runs-them.mdx:23`), though the link is a secondary write-up.
- **Retold on (17):** `factories/who-runs-them.mdx:11`, `factories/who-runs-them.mdx:23`, `factories/who-runs-them.mdx:48`, `factories/who-runs-them.mdx:49`, `factories/anatomy.mdx:31`, `factories/leverage.mdx:17`, `factories/leverage.mdx:18`, `factories/leverage.mdx:63`, `factories/index.mdx:30`, `factories/index.mdx:79`, `factories/pitfalls.mdx:14`, `factories/pitfalls.mdx:20`, `factories/pitfalls.mdx:57`, `factories/pitfalls.mdx:81`, `factories/why-factories-fail.mdx:54`, `glossary.mdx:48`, `app/(home)/page.tsx:236`. Listed in `sources.mdx:191`, `sources.mdx:195`.
- **Note:** overlaps with [holdout scenarios](#holdout-scenarios); the holdout mechanism goes to Judges, the company story to the case file.

### autoresearch

- **Fact:** Karpathy's autoresearch (March 2026): an agent edits `train.py`, runs 5-minute experiments and keeps or discards each; about 700 experiments in two days. Tobi Lütke's overnight run (37 experiments) is a companion story.
- **Planned home:** Stories: case files (#29), anchor `#autoresearch`. Today `field-reports/public-record.mdx`; `patterns/metric-loops.mdx` keeps a short example.
- **Source:** primary missing. Pages cite Fortune, Noqta and The AI Daily Brief. Original: https://github.com/karpathy/autoresearch (audit 7.2).
- **Evidence:** primary for the setup, secondary for the results.
- **Retold on (9):** `patterns/metric-loops.mdx` (the short example), `goals/budgets-and-lifecycle.mdx` (one table cell, linked), `shortcomings/the-hype-debate.mdx:23`, `field-reports/public-record.mdx:46`, `field-reports/public-record.mdx:51`, `field-reports/public-record.mdx:54`, `field-reports/index.mdx:17`, `foundations/timeline.mdx:25`, `app/(home)/page.tsx:242`.

## Running factories

### managed-agents

- **Fact:** Anthropic's Claude Managed Agents separate session log, harness and sandbox; $0.08 per running session-hour on top of tokens, idle free; memory versions; self-hosted sandboxes, and a self-hosted service on request. Two other products share the name: DigitalOcean Managed Agents and Google's Managed Agents in the Gemini API.
- **Home:** `hosts/fleet-economics.mdx`, anchor `#managed-runtimes` (built in #32). Also covers AWS AgentCore, DigitalOcean and MyClaw.
- **Source:** https://anthropic.com/engineering/managed-agents, pricing https://platform.claude.com/docs/en/about-claude/pricing, memory https://platform.claude.com/docs/en/managed-agents/memory, self-hosting https://platform.claude.com/docs/en/managed-agents/self-hosted. DigitalOcean: https://digitalocean.com/blog/managed-agents-public-preview. Google: the Gemini API launch post linked in `sources.mdx`.
- **Evidence:** primary.
- **Retold on:** `versioning/index.mdx` (self-hosted row), `versioning/skills-and-memory.mdx`, `environments/index.mdx`, `foundations/anatomy.mdx`. The price is on the home page only. `hosts/index.mdx` links the anchor.
- **Note:** the skills and memory details belong to Context, memory and skills (#31) and can stay there with a link to the pricing home. Google's product is told in `environments/index.mdx`.

### host-retention

- **Fact:** How long each host keeps a sleeping machine, and how long an awake one may run. Thirteen hosts in one table, checked 25 December 2026. Modal: filesystem snapshots 30 days (configurable), memory snapshots 7 days (fixed).
- **Home:** `hosts/index.mdx`, anchor `#retention-and-caps` (built in #32).
- **Source:** vendor docs per host, linked in the table.
- **Evidence:** primary.
- **Retold on (0):** `hosts/operations.mdx`, `hosts/fleet-economics.mdx` and `factories/models.mdx` link the anchor.

### local-inference

- **Fact:** What Ollama, LM Studio, vLLM and SGLang support of the Anthropic Messages API and what they leave out; Anthropic doesn't support routing Claude Code to non-Claude models; the `/goal` judge follows `ANTHROPIC_DEFAULT_HAIKU_MODEL`; Raschka's checks and measurements (June 2026); default context and concurrency limits; prefix caching and the attribution block.
- **Home:** `factories/models.mdx`, anchors `#local-inference`, `#local-checklist`, `#concurrency` (built in #35, checked 25 December 2026).
- **Source:** each server's docs, linked in the table; https://code.claude.com/docs/en/llm-gateway; https://magazine.sebastianraschka.com/p/using-local-coding-agents
- **Evidence:** primary for compatibility, anecdotal for the measurements.
- **Retold on (0):** the home only. The same page owns the step-to-model table (`#routing`) and the Fable 5.2 fallback figures (`#model-upgrades`, system card).

### self-hosted-sandboxes

- **Fact:** Docker Sandboxes, E2B Embed, Microsandbox and OpenSandbox: where each runs and its limits. E2B Embed is one node by design; multi-node is E2B's managed BYOC for enterprise customers.
- **Home:** `factories/models.mdx`, anchor `#self-hosting` (built in #35).
- **Source:** vendor docs and READMEs, linked in the table.
- **Evidence:** primary.
- **Retold on (0):** `hosts/index.mdx`, `hosts/fleet-economics.mdx`, `versioning/index.mdx` and `factories/home-lab.mdx` link the anchor.

### duty-cycle-model

- **Fact:** The reference agent (2 vCPU, 4 GB, awake 60 hours a month), its price per awake hour on nine hosts, and fleet costs for 3 to 100 agents. Compute and storage only.
- **Home:** `hosts/fleet-economics.mdx`, anchor `#one-model-the-duty-cycle` (built in #32). Calculation: `research/agent-clouds-fleet-model.py`.
- **Source:** vendor pricing pages, linked in the page's meter table.
- **Evidence:** arithmetic on primary rates; the usage profile is an assumption.
- **Retold on:** none. Token costs are estimated separately at `factories/tokens-and-cost.mdx#monthly-estimate`.

### relux-token-burn

- **Fact:** relux.works' analysis of 3,808 Codex sessions (July to September 2026): goal mode re-fired about 0.03 s after each turn while an orchestrator waited for its child agents; 173 continuations in 48 minutes, 120k to 470k tokens re-read per model call, 149 million input tokens in total; 52 goal sessions used half of all input tokens. The 48-minute run used a third-party model whose malformed tool calls disabled longer waits.
- **Home:** `factories/tokens-and-cost.mdx`, anchor `#codex-goal-burn` (built in #34).
- **Source:** https://relux.works/en/blog/codex-goal-token-burn/
- **Evidence:** anecdotal.
- **Retold on (1):** `field-reports/public-record.mdx` (accordion; #29). `goals/budgets-and-lifecycle.mdx`, `environments/index.mdx` (`#codex`) and `remedies/loop-reporting.mdx` link the anchor.

### weekly-limits

- **Fact:** Anthropic announced weekly limits on 28 July 2025, effective 28 August, to curb continuous 24/7 background use. December 2026: Claude Pro and Max have a five-hour and a weekly limit; Ultra (formerly Max 20x) has only the weekly one once the account is verified, Claude Code included. ChatGPT Plus has both, ChatGPT Pro only the weekly one. Also here: what each vendor's terms say about unattended use of a plan login.
- **Home:** `factories/tokens-and-cost.mdx`, anchor `#plan-limits` (built in #34).
- **Source:** https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/ (2025 dates); https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan and https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan (current rules); https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan (ChatGPT).
- **Evidence:** secondary for the 2025 dates, primary for the current rules. The older dispute about interactive Claude Code sessions on Ultra is settled by Anthropic's help pages.
- **Retold on (1):** `environments/index.mdx` (`#timeline`, as dated events).

### harness-22x

- **Fact:** Same prompt, two setups: a single agent took 20 minutes and $9, Anthropic's three-agent harness 6 hours and $200, "over 20x more expensive". A later, simpler harness on a different app: just under 4 hours and $124.70.
- **Home:** `factories/tokens-and-cost.mdx`, anchor `#multi-agent-cost` (built in #34).
- **Source:** https://www.anthropic.com/research/harness-design-long-running-apps
- **Evidence:** primary.
- **Retold on (2):** `field-reports/public-record.mdx` (#29), still citing the Ruh AI summary.

### token-tiers

- **Fact:** Batch, completion-window, flex, off-peak and priority prices by vendor, checked 25 December 2026. OpenAI is winding down flex.
- **Home:** `factories/tokens-and-cost.mdx`, anchor `#cheaper-tiers` (built in #34). The worked monthly estimate is at `#monthly-estimate`.
- **Source:** vendor docs, linked in the table.
- **Evidence:** primary.
- **Retold on:** none. `remedies/off-peak-tokens.mdx` links the table.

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
- **Retold on (4):** `goals/open-questions.mdx:28`, `remedies/loop-reporting.mdx:57`, `shortcomings/reliability.mdx:47`, `idea-board.mdx:38`. Listed in `sources.mdx:63`.

### crosley-overhead

- **Fact:** One practitioner found re-reading state from the filesystem the most effective fix for memory degradation, at a 15 to 20% "orient" overhead per pass.
- **Home:** `versioning/skills-and-memory.mdx`, anchor `#state-on-disk` (built in #31). It also carries the crossover: one session is more efficient under 60 minutes, fresh contexts win beyond 90.
- **Source:** https://blakecrosley.com/blog/agent-memory-degradation
- **Evidence:** anecdotal.
- **Retold on (1):** the home only. `patterns/ralph.mdx` links the anchor.
