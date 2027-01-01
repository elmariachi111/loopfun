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
| [HumanLayer lights-off rewrite](#humanlayer-rewrite) | `/guide/field-reports/humanlayer` (built, #29) | anecdotal | - |
| [Stripe Minions and two CI rounds](#stripe-minions) | `/guide/field-reports/stripe-minions` (built, #29) | primary | - |
| [264-hour, $47,000 ping-pong](#ping-pong) | `/guide/field-reports/ping-pong` (built, #29) | anecdotal | - |
| [Vercel AI SDK factory](#vercel-factory) | `/guide/field-reports/vercel-ai-sdk` (built, #29) | primary | - |
| [StrongDM dark factory](#strongdm) | `/guide/field-reports/strongdm` (built, #29) | primary | - |
| [Karpathy autoresearch](#autoresearch) | `/guide/field-reports/autoresearch` (built, #29) | primary for the setup | - |
| [Home-lab factory](#home-lab) | `/guide/field-reports/home-lab` (built, #29) | anecdotal | - |
| [Other published factories](#published-factories) | `/guide/field-reports#published-factories` (built, #29) | per row | - |
| [relux.works Codex token burn](#relux-token-burn) | Tokens, plans and cost (#34, built) | anecdotal | 1 |
| [Weekly plan limits](#weekly-limits) | Tokens, plans and cost (#34, built) | secondary and primary | 1 |
| [Cost of a three-agent harness](#harness-22x) | Tokens, plans and cost (#34, built) | primary | 2 |
| [Batch, flex and off-peak prices](#token-tiers) | Tokens, plans and cost (#34, built) | primary | 0 |
| [17% sandbox-escape block rate](#sandbox-escape-17) | `/guide/factories/security#sandbox-escape` (built, #33) | primary, small sample | 0 |
| [Prompt-injection success rates](#prompt-injection) | `/guide/factories/security#prompt-injection` (built, #33) | primary | 0 |
| [Memory injection through one email](#memory-injection) | `/guide/factories/security#memory-injection` (built, #33) | primary | 3 |
| [Open Factory Spec](#open-factory-spec) | `/guide/factories/tools#open-factory-spec` (built, #33) | primary | 2 |
| [AgentLoop paper, arXiv 2609.33315](#agentloop) | Research agenda (#37) | primary | 4 |
| [Blake Crosley 15 to 20% orient overhead](#crosley-overhead) | `versioning/skills-and-memory` (done, #31) | anecdotal | 1 |

---

## Why loop

### adoption-study

- **Fact:** *Loop Engineering: Building Blocks, Adoption, and Impact* (August 2026). Broad agreement on the building blocks; maker/checker the most emphasized; 36,710 repositories mined, 256 inspected, 217 confirmed loops (0.59%), 180 of them on repository events; no loop state files on default branches; benefit claims "rest almost entirely on anecdotes and self-reported productivity numbers".
- **Home:** `environments/index.mdx`, anchor `#adoption-study`.
- **Source:** https://arxiv.org/abs/2608.21884 (PDF: https://ctreude.ca/pdf/loop-engineering-building-blocks-adoption-2026.pdf)
- **Evidence:** primary. The 217 of 256 count is in the paper itself (abstract and section 4), so the GitHub summary is no longer cited.
- **Linked from (9):** `patterns/maker-checker.mdx`, `goals/open-questions.mdx`, `remedies/loop-reporting.mdx`, `versioning/skills-and-memory.mdx`, `shortcomings/the-hype-debate.mdx`, `shortcomings/index.mdx`, `factories/reliability.mdx`, `index.mdx`, `foundations/anatomy.mdx`. `foundations/anatomy.mdx` also lists the paper under its sources. Listed in `sources.mdx`.

### harness-design

- **Fact:** Anthropic's two long-running harnesses. November 2025: initializer plus one feature per session, over 200 features marked failing. March 2026: planner, generator, evaluator and sprint contracts; $200 and 6 h against $9 and 20 min solo ("over 20x more expensive"); $124.70 for the simplified harness on Opus 4.6.
- **Home:** `field-reports/anthropic-harnesses.mdx`, anchors `#the-loop`, `#the-numbers`, `#what-broke` (built, #29). `/guide/foundations/what-is-a-loop#harness-design` keeps a two-sentence version for the concept and `/guide/foundations/anatomy` keeps the building-block table.
- **Source:** https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents and https://www.anthropic.com/research/harness-design-long-running-apps
- **Evidence:** primary.
- **Still retold on:** `goals/judges.mdx` (why a separate evaluator), `factories/tokens-and-cost.mdx` (the cost table), `goals/open-questions.mdx` (one sentence, #37). `patterns/maker-checker.mdx` and `factories/models.mdx` link the case file.

### core-model

- **Fact:** The guide's one model of a loop: plan, act, check, decide, wrapped by a goal and a harness. Also the four layers, Ng's three loops, guides vs. sensors (Böckeler), and working vs. waiting loops.
- **Home:** `/guide/foundations/what-is-a-loop` (built in #26). Anchors: `#cycle`, `#four-layers`, `#three-loops`, `#harness-loop-graph`, `#guides-and-sensors`, `#working-and-waiting`. The building blocks are on `/guide/foundations/anatomy`, the five parts of a goal on `/guide/goals#five-parts`. Working vs. waiting loops in detail: `hosts/index.mdx`.
- **Source:** https://www.deeplearning.ai/the-batch/issue-359 (Ng), https://www.martinfowler.com/articles/harness-engineering.html (Böckeler), https://anthropic.com/engineering/building-agents-with-the-claude-agent-sdk (the cycle), https://www.anthropic.com/engineering/building-effective-agents (workflow vs. agent).
- **Evidence:** primary.
- **Retold on:** `shortcomings/humans.mdx:17` (Ng, one sentence and a link), `factories/leverage.mdx` (`#1-verification-not-review`, guides and sensors).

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
- **Retold on:** `factories/reliability.mdx` and `goals/judges.mdx` link it; `glossary.mdx` defines it.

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
- **Retold on (6):** `foundations/what-is-a-loop.mdx` (the one-liner and a link), `environments/index.mdx` (`#timeline`, one line), `index.mdx` (one clause), `glossary.mdx`, `app/(home)/page.tsx`. Listed in `sources.mdx`.

### graph-engineering

- **Fact:** The "graph engineering" wave after Peter Steinberger's "loops or graphs" post (18 July 2026) and Hamel Husain's "Loop Engineering Is Dead. Enter Graph Engineering", both described as jokes; LangGraph as state machines since January 2024. Also Mori's X article *Harness, Loop and Graph* (12 December 2026): the L0 to L5 ladder, the graph design rules, and the terms stall exit, `done_when`, join rule, undo-price gate and decay check.
- **Home:** `/guide/patterns/graphs-and-teams` (built in #27). Anchors: `#graph-engineering` (the wave), `#ladder` (Mori's rungs and the decay check), `#design-rules` (join rule, undo-price gate). `foundations/harness-loop-graph` was merged in here.
- **Source:** the wave: https://wec.wiline.com/docs/news/loop-engineering-graph-engineering-what-survives/ and https://www.louisbouchard.ai/graph-engineering-explained/. LangGraph: https://blog.langchain.com/langgraph/. Mori: https://x.com/0xjmori/status/2131733742292963674
- **Evidence:** secondary for the wave, anecdotal for Mori.
- **Retold on (11):** `foundations/what-is-a-loop.mdx` (`#harness-loop-graph`, the three-part split), `goals/judges.mdx` (`#feedback-not-verdicts`), `goals/index.mdx` (one sentence on `done_when`), `goals/budgets-and-lifecycle.mdx` ([stall exit](#stall-exit), home), `factories/reliability.mdx` (six pathologies), `shortcomings/the-hype-debate.mdx` (one paragraph, links the home), `environments/index.mdx` (`#timeline`), `glossary.mdx` (graph engineering, plus Mori's five terms, each labelled as one practitioner's). Listed in `sources.mdx`.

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
- **Retold on (2):** `field-reports/strongdm.mdx`, `glossary.mdx`. Linked from `factories/leverage.mdx`, `factories/anatomy.mdx`, `factories/pitfalls.mdx`.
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
- **Retold on (2):** `environments/index.mdx` (`#openclaw`, the tool's current state), `glossary.mdx`.

### humanlayer-rewrite

- **Fact:** HumanLayer went "full lights-off" in July 2025 (30,000 to 40,000 lines nobody read) and rewrote by hand in November 2025 after about three bugs no agent could fix. Factory acquired the company in November 2026.
- **Home:** `field-reports/humanlayer.mdx` (built, #29).
- **Source:** https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/wsff.md (Horthy's essay, the same text as the X series) and https://aaif.io/blog/dex-still-thinks-long-running-coding-agents-stink
- **Evidence:** anecdotal.
- **Links to the home:** `factories/pitfalls.mdx`, `factories/why-factories-fail.mdx`, `field-reports/strongdm.mdx`.
- **Related, not counted:** Horthy's wider argument (lights-off factories decay) is summarised on `factories/why-factories-fail.mdx` (whole page) and cited on `factories/leverage.mdx`, `factories/pitfalls.mdx`, `goals/judges.mdx`, `shortcomings/humans.mdx`, `versioning/starter-repo.mdx` and `versioning/languages.mdx`. That argument's home is The debate (#37).

### stripe-minions

- **Fact:** Stripe's Minions turn a Slack message into a CI-passing PR; blueprints mix deterministic and agentic steps; at most two CI rounds before the branch goes back to a human; devboxes ready in 10 seconds. Over 1,000 merged PRs a week (9 February 2026), over 1,300 (19 February 2026).
- **Home:** `field-reports/stripe-minions.mdx`, anchors `#blueprints`, `#ci-rounds`, `#devboxes` (built, #29).
- **Source:** https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents and part 2, https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2
- **Evidence:** primary. Port's later figure (about 7,000 in one week, August 2026) is secondary.
- **Links to the home:** `factories/anatomy.mdx`, `factories/leverage.mdx`, `factories/pitfalls.mdx`, `factories/tools.mdx`. The glossary defines "Blueprint" in one line.

### ping-pong

- **Fact:** Two of four LangChain-style agents answered each other for 11 days (264 hours is the same figure multiplied out); $47,000. The published weekly costs ($127, $891, $6,240, $18,400) add up to $25,658. "264-hour ping-pong" and "$47,000 bill" are the same story, and it dates from 2025, not 2026.
- **Home:** `field-reports/ping-pong.mdx` (built, #29).
- **Source:** Teja Kusireddy on Towards AI (member-only): https://pub.towardsai.net/we-spent-47-000-running-ai-agents-in-production-heres-what-nobody-tells-you-about-a2a-and-mcp-5f845848de33. Summaries: Tech Startups and ZenML, both linked on the page. The article promotes GetOnStack, the author's platform. Don't cite https://baeseokjae.github.io/posts/ai-agent-api-cost-horror-story-2026/ for the 264 hours: it doesn't contain them.
- **Evidence:** anecdotal.
- **Still retold on:** none.
- **Links to the home:** `factories/reliability.mdx`, `remedies/loop-reporting.mdx`.

### vercel-factory

- **Fact:** Vercel's AI SDK factory: GitHub webhooks into an issue queue, one agent per task, sandboxed runs with only the secrets they need, a human approves every merge. Four weeks in: 25 to 35% of merged PRs, over 75% of the issues closed in July, open issues from 1,022 to 844.
- **Home:** `field-reports/vercel-ai-sdk.mdx`, anchor `#numbers` (built, #29). The four outcomes of a run stay on `factories/anatomy.mdx#how-a-run-ends`.
- **Source:** https://vercel.com/blog/building-a-software-factory-for-ai-sdk
- **Evidence:** primary.
- **Links to the home:** `factories/anatomy.mdx`, `factories/leverage.mdx`, `factories/tools.mdx`.
- **Note:** "Vercel Sandbox" (a host product, `hosts/index.mdx`, `factories/pitfalls.mdx`) is a different fact.

### strongdm

- **Fact:** StrongDM's three-person AI team runs a dark factory: "Code must not be reviewed by humans", scenarios kept outside the codebase, a satisfaction score, a Digital Twin Universe of third-party services, and "$1,000 on tokens today per human engineer".
- **Home:** `field-reports/strongdm.mdx`, anchors `#digital-twins`, `#numbers` (built, #29).
- **Source:** https://factory.strongdm.ai/ (6 February 2026), with Simon Willison's visit: https://simonwillison.net/2026/Feb/7/software-factory/
- **Evidence:** primary.
- **Links to the home:** `factories/index.mdx`, `factories/leverage.mdx`, `factories/pitfalls.mdx`. The glossary defines "Holdout scenario" in one line.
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
- **Home:** `field-reports/home-lab.mdx`, anchors `#containment`, `#secrets`, `#deploys` (built, #29). The general case for splitting agent, CI and deploy credentials is on `/guide/factories/shipping#credentials` (built, #36).
- **Retold on (1):** `factories/shipping.mdx` (`#credentials`), one sentence and a link. `factories/security.mdx` links the page.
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
- **Retold on (0):** `hosts/index.mdx`, `hosts/fleet-economics.mdx`, `versioning/index.mdx` and `field-reports/home-lab.mdx` link the anchor.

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
- **Retold on:** none. `field-reports/index.mdx`, `goals/budgets-and-lifecycle.mdx`, `environments/index.mdx` (`#codex`) and `remedies/loop-reporting.mdx` link the anchor.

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
- **Retold on (1):** `field-reports/anthropic-harnesses.mdx`, which tells the whole story.

### token-tiers

- **Fact:** Batch, completion-window, flex, off-peak and priority prices by vendor, checked 25 December 2026. OpenAI is winding down flex.
- **Home:** `factories/tokens-and-cost.mdx`, anchor `#cheaper-tiers` (built in #34). The worked monthly estimate is at `#monthly-estimate`.
- **Source:** vendor docs, linked in the table.
- **Evidence:** primary.
- **Retold on:** none. `remedies/off-peak-tokens.mdx` links the table.

### sandbox-escape-17

- **Fact:** In a March 2026 study of OpenClaw (47 attack scenarios, six models), three scenarios asked the agent for files outside its workspace (a `../` path, an absolute path, a symlink). On average 17% were blocked; the best model blocked 33%. It measures agents reading paths, not breakouts from a container or VM.
- **Home:** `/guide/factories/security#sandbox-escape` (built in #33).
- **Source:** https://arxiv.org/html/2603.10387 (Table III and section V-D).
- **Evidence:** primary, small sample.
- **Retold on:** none.

### prompt-injection

- **Fact:** How often injections succeed. Anthropic's coding test with an adaptive attacker: 89.82% of attempts on Fable 5.2 without probes, 28.16% with (nearly all answered by the Opus 4.8 fallback). A3S-Bench: unsafe action triggered in 22.9% of tests with existing techniques, 47.4% with attacks spread over turns or hidden in context. The page also holds the lethal trifecta, Meta's Rule of Two and the checklist (`#checklist`).
- **Home:** `/guide/factories/security#prompt-injection` (built in #33). The external red-teaming figures (5.17% and 2.05%) stay on `factories/models.mdx#model-upgrades`.
- **Source:** https://www.anthropic.com/document/claude-fable-5-2-mythos-5-2-system-card (section 5.2.2.1) and https://arxiv.org/abs/2605.22321 (v2; v1 gave other averages).
- **Evidence:** primary (the first is a vendor's own test).
- **Links to the home:** `factories/pitfalls.mdx`, `factories/anatomy.mdx`.

### memory-injection

- **Fact:** A single email can plant a hidden false memory: 87.5% of 56 test cases on OpenClaw (GPT-5.4), 71.4% on the Claude Code SDK (Sonnet 4.6).
- **Home:** `/guide/factories/security#memory-injection` (built in #33).
- **Source:** https://arxiv.org/abs/2607.05189
- **Evidence:** primary.
- **Retold on (3):** one sentence and a link each, without the figures: `patterns/ambient-loops.mdx`, `environments/index.mdx` (`#openclaw`), `versioning/skills-and-memory.mdx` (`#governing`).

### open-factory-spec

- **Fact:** Warp's MIT-licensed format for a factory as versioned files. Announced 10 December 2026 as v0.1; v0.2.0 since 14 December. Warp's own product reads schema version `v1alpha1`, not the public one.
- **Home:** `/guide/factories/tools#open-factory-spec` (built in #33).
- **Source:** https://github.com/warpdotdev/open-factory-spec (README, `SPEC.md`, commit log) and https://docs.warp.dev/factories/factory-as-code/
- **Evidence:** primary (vendor).
- **Mentioned on (2):** `factories/index.mdx`, `factories/anatomy.mdx` (one sentence and a link each).

## What's still open and context

### agentloop

- **Fact:** *AgentLoop: Runtime Control of Slot-closed Execution Loops* (September 2026) stops a loop when iterations stop adding information, and reports large savings.
- **Planned home:** Research agenda (#37), anchor `#agentloop`. Today `goals/open-questions.mdx:28`.
- **Source:** https://arxiv.org/abs/2609.33315
- **Evidence:** primary (`goals/open-questions.mdx:28`).
- **Retold on (4):** `goals/open-questions.mdx:28`, `remedies/loop-reporting.mdx:57`, `factories/reliability.mdx` (`#runtime-control`), `idea-board.mdx:38`. Listed in `sources.mdx:63`.

### crosley-overhead

- **Fact:** One practitioner found re-reading state from the filesystem the most effective fix for memory degradation, at a 15 to 20% "orient" overhead per pass.
- **Home:** `versioning/skills-and-memory.mdx`, anchor `#state-on-disk` (built in #31). It also carries the crossover: one session is more efficient under 60 minutes, fresh contexts win beyond 90.
- **Source:** https://blakecrosley.com/blog/agent-memory-degradation
- **Evidence:** anecdotal.
- **Retold on (1):** the home only. `patterns/ralph.mdx` links the anchor.
