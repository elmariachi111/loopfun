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
| [Anthropic's long-running harnesses](#harness-design) | `/guide/field-reports/anthropic-harnesses` (built, #29) | primary | - |
| [Core model and other cuts](#core-model) | `/guide/foundations/what-is-a-loop` (built, #26) | primary; the harness/loop/graph cut anecdotal | - |
| [Loopability table](#loopable) | `/guide/goals#loopable` (built, #26) | primary for the criterion | - |
| [Stall exit](#stall-exit) | `/guide/goals/budgets-and-lifecycle#stall-the-third-exit` (built, #26) | anecdotal | - |
| [Stop hook as the loop mechanism](#stop-hook) | `environments/index.mdx#claude-code` | primary | 7 |
| [Hermes `/goal` "our take on the Ralph loop"](#hermes-goal) | `environments/index.mdx#hermes` | primary | 8 |
| [Managed Agents](#managed-agents) | Fleet economics (#32, built) | primary | 9 |
| [Host retention and runtime caps](#host-retention) | Hosting (#32, built) | primary | 1 |
| [Duty-cycle cost model](#duty-cycle-model) | Fleet economics (#32, built) | arithmetic on primary rates | 0 |
| [Ralph origin story](#ralph-origin) | Patterns: Ralph (#27) | untagged | 10 |
| [Mori article and graph engineering](#graph-engineering) | Patterns: graphs and teams (#27) | anecdotal | 36 |
| [SlopCodeBench](#slopcodebench) | Judges and verification (#27) | primary | 7 |
| [Holdout scenarios](#holdout-scenarios) | Judges and verification (#27) | primary | 5 |
| [Haiku as the default judge](#haiku-judge) | Judges and verification (#27) | untagged | 5 |
| [`HEARTBEAT_OK`](#heartbeat-ok) | Standing goals and ambient loops (#27) | untagged | 3 |
| [HumanLayer lights-off rewrite](#humanlayer-rewrite) | `/guide/field-reports/humanlayer` (built, #29) | anecdotal | - |
| [Stripe Minions and two CI rounds](#stripe-minions) | `/guide/field-reports/stripe-minions` (built, #29) | primary | - |
| [264-hour, $47,000 ping-pong](#ping-pong) | `/guide/field-reports/ping-pong` (built, #29) | anecdotal | - |
| [Vercel AI SDK factory](#vercel-factory) | `/guide/field-reports/vercel-ai-sdk` (built, #29) | primary | - |
| [StrongDM dark factory](#strongdm) | `/guide/field-reports/strongdm` (built, #29) | primary | - |
| [Karpathy autoresearch](#autoresearch) | `/guide/field-reports/autoresearch` (built, #29) | primary for the setup | - |
| [Home-lab factory](#home-lab) | `/guide/field-reports/home-lab` (built, #29) | anecdotal | - |
| [Other published factories](#published-factories) | `/guide/field-reports#published-factories` (built, #29) | per row | - |
| [relux.works Codex token burn](#relux-token-burn) | Tokens, plans and cost (#34) | anecdotal | 8 |
| [Weekly plan limits](#weekly-limits) | Tokens, plans and cost (#34) | contested | 6 |
| [22× cost of a three-agent harness](#harness-22x) | Tokens, plans and cost (#34) | secondary | 3 |
| [17% sandbox-escape defence rate](#sandbox-escape-17) | Security of unattended loops (#33) | secondary | 1 |
| [AgentLoop paper, arXiv 2609.33315](#agentloop) | Research agenda (#37) | primary | 5 |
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

- **Fact:** Anthropic's two long-running harnesses. November 2025: initializer plus one feature per session, over 200 features marked failing. March 2026: planner, generator, evaluator and sprint contracts; $200 and 6 h against $9 and 20 min solo ("over 20x more expensive"); $124.70 for the simplified harness on Opus 4.6.
- **Home:** `field-reports/anthropic-harnesses.mdx`, anchors `#the-loop`, `#the-numbers`, `#what-broke` (built, #29). `/guide/foundations/what-is-a-loop#harness-design` keeps a two-sentence version for the concept and `/guide/foundations/anatomy` keeps the building-block table.
- **Source:** https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents and https://www.anthropic.com/research/harness-design-long-running-apps
- **Evidence:** primary.
- **Still retold on:** `patterns/maker-checker.mdx`, `goals/judges.mdx` (#27); `shortcomings/cost.mdx` (#34); `goals/open-questions.mdx` (one sentence, #37). `shortcomings/model-choice.mdx` links the concept anchor (#35).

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
- **Mentioned on (7):** mechanism: `patterns/ralph.mdx` (links the home), `glossary.mdx`, `foundations/four-layers.mdx`. Used as a building block: `goals/judges.mdx`, `factories/leverage.mdx`, `versioning/starter-repo.mdx` (2 lines). Listed in `sources.mdx`.

### hermes-goal

- **Fact:** Hermes Agent's docs call `/goal` "our take on the Ralph loop", inspired by Codex's. A `goal_judge` model rules after each turn; quality gates (shell commands, optionally with frozen files) run before it; the default budget is 250 turns, then the goal pauses; a judge error counts as *continue*.
- **Home:** `environments/index.mdx`, anchor `#hermes`.
- **Source:** https://hermes-agent.nousresearch.com/docs/user-guide/features/goals
- **Evidence:** primary.
- **Retold on (8):** details from the same docs page: `patterns/graphs-and-teams.mdx`, `goals/judges.mdx` (3 lines), `goals/index.mdx`, `shortcomings/model-choice.mdx`. `patterns/ralph.mdx` links the home.
- **Note:** the default turn cap was 20 in earlier versions of this guide and is 250 in the docs as of December 2026.

### ralph-origin

- **Fact:** Geoffrey Huntley's Ralph loop (July 2025): a shell one-liner that feeds the same prompt to a coding agent forever, progress kept in files; later an official Claude Code plugin, then `/goal`.
- **Planned home:** Patterns: Ralph (#27), anchor `#origin`. Today `patterns/ralph.mdx:13`.
- **Source:** primary missing. Pages credit Huntley through Steve Kinney, Sid Bharath and geocod.io. Original: Geoffrey Huntley, *Ralph Wiggum as a "software engineer"*, 14 July 2025, https://ghuntley.com/ralph/ (audit 7.2).
- **Evidence:** untagged.
- **Retold on (10):** `patterns/ralph.mdx:13`, `patterns/ralph.mdx:16`, `patterns/ralph.mdx:53`, `index.mdx:16`, `foundations/timeline.mdx:11`, `foundations/timeline.mdx:15`, `foundations/what-is-a-loop.mdx` (the one-liner and a link), `glossary.mdx:12`, `app/(home)/page.tsx:230`. Listed in `sources.mdx:35`, `sources.mdx:133`.
- **Note:** `patterns/ralph.mdx` quotes the one-liner as `claude -p`; the original uses `claude-code`, as `foundations/what-is-a-loop.mdx` now does.

### graph-engineering

- **Fact:** Mori's X article *Harness, Loop and Graph* (12 December 2026) and the "graph engineering" wave after Peter Steinberger's "loops or graphs" post (18 July 2026). The article coined or popularised the glossary terms stall exit, `done_when`, join rule, undo-price gate and decay check.
- **Planned home:** Patterns: graphs and teams (#27), anchor `#graph-engineering` (exists today at `patterns/graphs-and-teams.mdx:33`). Glossary entries stay, labelled as one practitioner's terms.
- **Source:** https://x.com/0xjmori/status/2131733742292963674. "Graph engineering" round-ups: Towards Data Science, Analytics Vidhya (https://www.analyticsvidhya.com/blog/2026/08/agent-harness-loop-graph-engineering/).
- **Evidence:** anecdotal (`patterns/graphs-and-teams.mdx:47`, `foundations/harness-loop-graph.mdx:9`).
- **Retold on (36):**
  - Mori article: `foundations/harness-loop-graph.mdx` (whole page; lines 9, 33, 50, 61, 71, 79, 108, 127, 130, 151), `patterns/graphs-and-teams.mdx:35`, `patterns/graphs-and-teams.mdx:43`, `patterns/graphs-and-teams.mdx:47`, `patterns/graphs-and-teams.mdx:71`, `patterns/graphs-and-teams.mdx:72`, `patterns/graphs-and-teams.mdx:91`, `goals/index.mdx` (one sentence on `done_when`), `goals/budgets-and-lifecycle.mdx` ([stall exit](#stall-exit), home), `goals/judges.mdx:47`, `goals/judges.mdx:89`, `shortcomings/reliability.mdx:32`, `shortcomings/reliability.mdx:38`
  - Glossary terms: `glossary.mdx:20` (stall exit), `:21` (`done_when`), `:31` (join rule), `:32` (undo-price gate), `:33` (decay check)
  - "Graph engineering" term: `patterns/graphs-and-teams.mdx:3`, `patterns/graphs-and-teams.mdx:33`, `patterns/graphs-and-teams.mdx:42`, `shortcomings/the-hype-debate.mdx:35`, `shortcomings/reliability.mdx:68`, `index.mdx:19`, `foundations/four-layers.mdx:46`, `foundations/four-layers.mdx:70`, `environments/index.mdx` (`#timeline`), `glossary.mdx:30`
  - Listed in `sources.mdx:112`, `sources.mdx:116`
- **Note:** `foundations/harness-loop-graph.mdx` is a single-source page of about 2,300 words, nearly three times the single-source cap.

### slopcodebench

- **Fact:** SlopCodeBench reveals requirements one checkpoint at a time: no agent solved a problem end to end, code quality fell in most runs, and asking for clean code didn't slow the decline.
- **Planned home:** Judges and verification (#27), anchor `#slopcodebench`. Fullest today: `factories/why-factories-fail.mdx:34`.
- **Source:** https://arxiv.org/abs/2603.24755 (runner: https://github.com/SprocketLab/slop-code-bench)
- **Evidence:** primary (`factories/pitfalls.mdx:38`, `factories/why-factories-fail.mdx:34`).
- **Retold on (7):** `shortcomings/verification.mdx:26`, `factories/leverage.mdx:71`, `factories/index.mdx:87`, `factories/pitfalls.mdx:38`, `factories/why-factories-fail.mdx:34`, `factories/why-factories-fail.mdx:52`, `factories/why-factories-fail.mdx:67`. Listed in `sources.mdx:195`.

### holdout-scenarios

- **Fact:** End-to-end scenarios kept outside the codebase, "similar to a 'holdout' set in model training", so the coding agent can't game them. StrongDM's core verification idea.
- **Planned home:** Judges and verification (#27), anchor `#holdout-scenarios`. Today `factories/leverage.mdx:17`.
- **Source:** primary missing. Pages cite Simon Willison's write-up (https://simonwillison.net/2026/Feb/7/software-factory/); StrongDM's own site (https://factory.strongdm.ai/weather-report, audit 7.1) is only in `sources.mdx:195`.
- **Evidence:** primary (`factories/leverage.mdx:17`), though the link is a secondary write-up.
- **Retold on (5):** `factories/anatomy.mdx:31`, `factories/leverage.mdx:17`, `factories/pitfalls.mdx:14`, `field-reports/strongdm.mdx`, `glossary.mdx:48`.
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

- **Fact:** HumanLayer went "full lights-off" in July 2025 (30,000 to 40,000 lines nobody read) and rewrote by hand in November 2025 after about three bugs no agent could fix. Factory acquired the company in November 2026.
- **Home:** `field-reports/humanlayer.mdx` (built, #29).
- **Source:** https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/wsff.md (Horthy's essay, the same text as the X series) and https://aaif.io/blog/dex-still-thinks-long-running-coding-agents-stink
- **Evidence:** anecdotal.
- **Links to the home:** `factories/pitfalls.mdx`, `factories/why-factories-fail.mdx`, `field-reports/strongdm.mdx`.
- **Related, not counted:** Horthy's wider argument (lights-off factories decay) is summarised on `factories/why-factories-fail.mdx` (whole page) and cited on `factories/leverage.mdx`, `factories/pitfalls.mdx`, `goals/judges.mdx`, `shortcomings/humans.mdx`, `shortcomings/verification.mdx`, `versioning/starter-repo.mdx` and `versioning/languages.mdx`. That argument's home is The debate (#37).

### stripe-minions

- **Fact:** Stripe's Minions turn a Slack message into a CI-passing PR; blueprints mix deterministic and agentic steps; at most two CI rounds before the branch goes back to a human; devboxes ready in 10 seconds. Over 1,000 merged PRs a week (9 February 2026), over 1,300 (19 February 2026).
- **Home:** `field-reports/stripe-minions.mdx`, anchors `#blueprints`, `#ci-rounds`, `#devboxes` (built, #29).
- **Source:** https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents and part 2, https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2
- **Evidence:** primary. Port's later figure (about 7,000 in one week, August 2026) is secondary.
- **Links to the home:** `factories/triggers.mdx`, `factories/anatomy.mdx`, `factories/leverage.mdx`, `factories/factory-as-code.mdx`, `factories/pitfalls.mdx`, `factories/tools.mdx`. The glossary defines "Blueprint" in one line.

### ping-pong

- **Fact:** Two of four LangChain-style agents answered each other for 11 days (264 hours is the same figure multiplied out); $47,000. The published weekly costs ($127, $891, $6,240, $18,400) add up to $25,658. "264-hour ping-pong" and "$47,000 bill" are the same story, and it dates from 2025, not 2026.
- **Home:** `field-reports/ping-pong.mdx` (built, #29).
- **Source:** Teja Kusireddy on Towards AI (member-only): https://pub.towardsai.net/we-spent-47-000-running-ai-agents-in-production-heres-what-nobody-tells-you-about-a2a-and-mcp-5f845848de33. Summaries: Tech Startups and ZenML, both linked on the page. The article promotes GetOnStack, the author's platform. Don't cite https://baeseokjae.github.io/posts/ai-agent-api-cost-horror-story-2026/ for the 264 hours: it doesn't contain them.
- **Evidence:** anecdotal.
- **Still retold on:** `patterns/graphs-and-teams.mdx` (#27), `shortcomings/cost.mdx` (#34).
- **Links to the home:** `shortcomings/reliability.mdx`, `remedies/loop-reporting.mdx`.

### vercel-factory

- **Fact:** Vercel's AI SDK factory: GitHub webhooks into an issue queue, one agent per task, sandboxed runs with only the secrets they need, a human approves every merge. Four weeks in: 25 to 35% of merged PRs, over 75% of the issues closed in July, open issues from 1,022 to 844.
- **Home:** `field-reports/vercel-ai-sdk.mdx`, anchor `#numbers` (built, #29). The four outcomes of a run stay on `factories/anatomy.mdx#how-a-run-ends`.
- **Source:** https://vercel.com/blog/building-a-software-factory-for-ai-sdk
- **Evidence:** primary.
- **Links to the home:** `factories/triggers.mdx`, `factories/anatomy.mdx`, `factories/leverage.mdx`, `factories/tools.mdx`.
- **Note:** "Vercel Sandbox" (a host product, `hosts/index.mdx`, `factories/pitfalls.mdx`) is a different fact.

### strongdm

- **Fact:** StrongDM's three-person AI team runs a dark factory: "Code must not be reviewed by humans", scenarios kept outside the codebase, a satisfaction score, a Digital Twin Universe of third-party services, and "$1,000 on tokens today per human engineer".
- **Home:** `field-reports/strongdm.mdx`, anchors `#digital-twins`, `#numbers` (built, #29).
- **Source:** https://factory.strongdm.ai/ (6 February 2026), with Simon Willison's visit: https://simonwillison.net/2026/Feb/7/software-factory/
- **Evidence:** primary.
- **Links to the home:** `factories/index.mdx`, `factories/anatomy.mdx`, `factories/leverage.mdx`, `factories/pitfalls.mdx`. The glossary defines "Holdout scenario" in one line.
- **Note:** overlaps with [holdout scenarios](#holdout-scenarios); the mechanism belongs to Judges, the company story to the case file.

### autoresearch

- **Fact:** Karpathy's autoresearch (March 2026): an agent edits `train.py`, runs 5-minute experiments and keeps or discards each; about 700 experiments in two days, 20 kept; 11% faster training (2.02 to 1.80 hours on the nanochat leaderboard). Tobi Lütke's overnight run (37 experiments, 19%) is a companion story.
- **Home:** `field-reports/autoresearch.mdx` (built, #29).
- **Source:** https://github.com/karpathy/autoresearch and https://github.com/karpathy/nanochat. The 700 and Lütke's figures: Fortune, https://fortune.com/2026/03/17/andrej-karpathy-loop-autonomous-ai-agents-future/
- **Evidence:** primary for the setup and the 11%; secondary for the 700; anecdotal for Lütke.
- **Still retold on:** `patterns/metric-loops.mdx`, `patterns/index.mdx` (#27).
- **Links to the home:** `goals/budgets-and-lifecycle.mdx`, `shortcomings/the-hype-debate.mdx`. `environments/index.mdx` has a one-line timeline entry.

### home-lab

- **Fact:** Dmitry Kudryavtsev's self-hosted factory on two mini PCs: a VM per project, keys only in a credential proxy, deploys moved out of CI, scheduled jobs that request outputs instead of acting.
- **Home:** `field-reports/home-lab.mdx`, anchors `#containment`, `#secrets`, `#deploys` (built, #29). #36 builds on `#deploys` and `#secrets`; #33 takes over the security passage.
- **Source:** https://kudmitry.com/articles/self-hosted-software-development-factory/
- **Evidence:** anecdotal.

### published-factories

- **Fact:** Ramp (75% of merged PRs), Spotify Honk (1,000 merged PRs in ten days), Cloudflare for Astro (open issues from over 200 to about 30), OpenAI's harness team (about 1M lines, 1,500 PRs), PostHog (about 70% of PRs).
- **Home:** `field-reports/index.mdx`, anchor `#published-factories` (built, #29). Smaller cases, including Anthropic's C compiler, are at `#smaller-cases`.
- **Source:** linked per row on the page.
- **Evidence:** per row.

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
- **Retold on (1):** `hosts/self-hosted.mdx` (Docker cloud's one-hour default; #35). `hosts/operations.mdx` and `hosts/fleet-economics.mdx` link the anchor.

### duty-cycle-model

- **Fact:** The reference agent (2 vCPU, 4 GB, awake 60 hours a month), its price per awake hour on nine hosts, and fleet costs for 3 to 100 agents. Compute and storage only.
- **Home:** `hosts/fleet-economics.mdx`, anchor `#one-model-the-duty-cycle` (built in #32). Calculation: `research/agent-clouds-fleet-model.py`.
- **Source:** vendor pricing pages, linked in the page's meter table.
- **Evidence:** arithmetic on primary rates; the usage profile is an assumption.
- **Retold on:** none. Token costs for the same agent go to #34 (`research/handover-32-to-34-token-costs.md`).

### relux-token-burn

- **Fact:** relux.works' analysis of 3,808 Codex sessions: goal mode re-fired about 0.03 s after each turn, 173 continuations in 48 minutes each re-reading 120k to 470k tokens, and 52 goal sessions used about half of all input tokens.
- **Planned home:** Tokens, plans and cost (#34), anchor `#codex-goal-burn`. Today `shortcomings/cost.mdx:26`.
- **Source:** https://relux.works/en/blog/codex-goal-token-burn/
- **Evidence:** anecdotal (`shortcomings/cost.mdx:26`).
- **Retold on (8):** `shortcomings/cost.mdx:26`, `shortcomings/cost.mdx:27`, `goals/budgets-and-lifecycle.mdx:58`, `environments/index.mdx` (`#codex`, one sentence until #34 lands). Listed in `sources.mdx:125`.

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
- **Retold on (3):** `patterns/maker-checker.mdx:37`, `shortcomings/cost.mdx:30`.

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
- **Retold on (5):** `goals/open-questions.mdx:28`, `remedies/loop-reporting.mdx:57`, `shortcomings/reliability.mdx:47`, `shortcomings/cost.mdx:63`, `idea-board.mdx:38`. Listed in `sources.mdx:63`.

### crosley-overhead

- **Fact:** One practitioner found re-reading state from the filesystem the most effective fix for memory degradation, at a 15 to 20% "orient" overhead per pass.
- **Home:** `versioning/skills-and-memory.mdx`, anchor `#state-on-disk` (built in #31). It also carries the crossover: one session is more efficient under 60 minutes, fresh contexts win beyond 90.
- **Source:** https://blakecrosley.com/blog/agent-memory-degradation
- **Evidence:** anecdotal.
- **Retold on (1):** the home only. `patterns/ralph.mdx` links the anchor.
