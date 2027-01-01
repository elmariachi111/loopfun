# Draft issues for the loop.fun restructure (December 2026)

Drafts, not yet filed. Each one is sized for a single PR unless marked as an epic. Background, numbers and the page-by-page plan are in [`restructure-audit-2026-12.md`](./restructure-audit-2026-12.md) (cited below as "audit §n"). Editor prompts are in audit §8.

## Progress

These drafts were filed as GitHub issues #22 to #40, with #41 as the tracking issue. The GitHub numbers differ from the draft numbers below. Each line is ticked when its branch is merged into the integration branch for its phase. Phase 1 uses `stadolf-claude/ecstatic-cori-127ywh`.

**Phase 0** (integration branch `restructure/phase-0-integration`)
- [x] #22 Hygiene: voice slips, dangling link, descriptions (`restructure/22-hygiene`)
- [x] #23 Sources: originals and aggregator audit (`restructure/23-sources`)
- [x] #24 Four-part sidebar, names, redirects (`restructure/24-skeleton`)
- [x] #25 Canonical-facts registry and page templates (`restructure/25-registry`)

**Open follow-ups** (fix in the run that owns the fact)
- The "Share your story" form and "Disagree? Discuss" are on `main` but haven't been tried on GitHub. Owner: a maintainer.
- The Claude Code with Ollama example on `/guide/factories/models#local-inference` is assembled from the docs and hasn't been run. Owner: whoever has the hardware.
- Eight pages have no "Sources checked" date, because each rests partly on X posts that can't be opened without an account: `goals/index`, `goals/judges`, `goals/budgets-and-lifecycle`, `patterns/graphs-and-teams`, `factories/reliability`, `versioning/guardrails-in-code`, `field-reports/humanlayer`, `shortcomings/the-debate`. Someone with an account can check them. `npm run review:overdue` lists them.

**Resolved**
- Phase 0: Stripe's "1,300+ PRs per week" is Stripe's own figure (part 2, 19 Feb 2026) and is cited there. The Ralph plugin's Stop hook blocks with a JSON block decision and exit 0; the glossary names both ways.
- #28: weekly plan caps were announced on 28 July 2025 and took effect on 28 August. The timeline gives both dates.
- #28: the Codex "core features" claim now rests on OpenAI's own feature-flag docs instead of morphllm.com.
- #28: OpenClaw's tab describes the heartbeat as retired. Hermes' default turn cap is 250, not 20, and the "gateway spending limits" claim is gone because its source doesn't contain it.
- #32: the caps table separates Modal's filesystem snapshots (30 days, configurable) from its memory snapshots (7 days).
- #27: ambient loops, the glossary and the judges page describe OpenClaw's `NO_REPLY` and the tools that let the working model judge itself. The Ralph one-liner uses `claude-code`. Claude Code's `/loop` tasks expire after 30 days, not 3.
- #29: the $47,000 ping-pong dates from 2025 and has one origin, a member-only article. The case file says that its published weekly costs add up to $25,658 and that its author sells a related platform.
- #34: harness costs cite Anthropic's own post. Hosting's token material moved to `/guide/factories/tokens-and-cost` and the hand-over note is deleted. The Ultra plan's missing five-hour limit is confirmed on Anthropic's help pages.
- #35: Docker's one-hour sandbox expiry is no longer presented as a fixed limit.
- #33: security has one home, `/guide/factories/security`. The 17% figure is the share of file-path attacks blocked in three scenarios, not a container escape rate. The unsourced "WILL be able to escape containers" quote is gone, 2607.05189 is described as a memory injection by email, and the injection figures cite the system card.
- #37: HumanLayer is described as part of Factory, flex as winding down at OpenAI, and the honest summary links `/guide/what-to-loop#task-types`. The Thoughtworks up-front-spec claim and Ona are gone from the merged page.
- #37: `humans` no longer has the "2 a.m. incident" image, links the review gates, and cites the right paper for the 38% of rejected agent PRs nobody reviewed (arXiv 2601.15195; the 33,707 PRs belong to 2601.00753). CodeRabbit's "10x review capacity" claim is gone because its page doesn't contain it.
- #37: the 40 to 60% savings claimed for inference marketplaces are gone: the source that could be opened doesn't give them.
- #38: `/guide/what-to-loop` has a button and a card link on the home page and a place in a reading path.
- #39: Anthropic's post still describes no circuit breaker for approvals, so the sentence on `/guide/factories/shipping#rollback` stands. Licences and statuses in `versioning/index.mdx` were rechecked on 1 January 2027: lakeFS is BSL 1.1, container-use is archived, Morph Git is gone.
- #40: no page cites the unopened sources (developersdigest, the gateway comparisons, morphllm and others), so they left the source library. `factories/tokens-and-cost`, `factories/models` and `factories/shipping` were reread and left at 1,300 to 1,700 words: the length target isn't critical and they don't ramble.
- `research/canonical-facts.md`: rows for built pages use anchors instead of line numbers. Re-grep before relying on any remaining line number.

**Phase 1**
- [x] #26 Why loop: core concepts (`f976e1b`)
- [x] #27 Why loop: judges and pattern cards (`1aee5a0`)
- [x] #28 Why loop: state of the art (`94252ec`)
- [x] #29 Why loop: stories from the trenches (`76a36bd`)
- [x] #30 Why loop: What to loop (`13e1e4c`)
- [x] #31 Repos and code (`241c5a7`)
- [x] #32 Running factories: hosting (`c84909b`)
- [x] #33 Running factories: factory pages, security, reliability (`15db73f`)
- [x] #34 Running factories: tokens, plans and cost (`ad32bc7`)
- [x] #35 Running factories: models and local inference (`be4074d`)
- [x] #36 Running factories: shipping agent changes (`7ed3c9c`)

**Phase 2 and 3**
- [x] #37 What's still open (`c726080`)
- [x] #38 Start here and home page (`a94af84`)
- [x] #39 Freshness fields (`3d93b0b`)
- [x] #40 Final pass and word-count report (`7dafa3a`)

| Phase | Pages | Words | Note |
|---|---:|---:|---|
| Baseline (18 Dec 2026) | 74 | ~73,700 | |
| After Phase 0 (20 Dec 2026) | 74 | 73,796 | Hygiene and sources; no merges yet. The glossary moved to Reference. |
| After Phase 1, wave 1 (25 Dec 2026) | 57 | 58,958 | #26, #28, #31, #32 merged. |
| After Phase 1, wave 2 (25 Dec 2026) | 58 | 57,294 | #27, #29, #34, #35 merged. Two new pages and eight case files. |
| After Phase 1, wave 3 (25 Dec 2026) | 58 | 57,682 | #30, #33, #36 merged. Phase 1 is complete. |
| After Phase 2 (1 Jan 2027) | 54 | 53,783 | #37. Eleven pages became seven, 9,297 words became 5,370. |
| After Phase 3 (1 Jan 2027) | 54 | 52,982 | #38, #39, #40. The target of about 50 pages and 47,000 words was dropped as a goal. |

Suggested labels: `hygiene`, `structure`, `merge`, `new-page`, `sources`, `tooling`, `good first issue`.

Order: hygiene (#1, #2, #6, #15) → skeleton (#3, #4) → canonical facts (#5) → merges (#7, #8, #10, #12, #13, #16, #17) → new pages (#9, #11, #14a to #14c) → freshness and home page (#18, #19).

---

## #1 Fix community-voice and self-reference slips

**Labels:** `hygiene`, `good first issue`

**Why.** `AGENTS.md` forbids "we/our", self-doubt and "how this fits the rest of the guide" sections. A handful have crept in.

**Scope.**
- `factories/who-runs-them.mdx:52`: "Earlier secondhand accounts, including ours, described..." → state what the sources say, drop "including ours".
- `factories/home-lab.mdx:9`: "We summarise the ideas and judge the tools." → neutral phrasing.
- `factories/home-lab.mdx:40`: "This page doesn't repeat his build steps." → "For build steps, see the original."
- `factories/home-lab.mdx:58`: "the pattern the guide already recommends" → link the page without self-reference.
- `remedies/off-peak-tokens.mdx:81`: "we'd treat resale as out of scope"; `:91` "The current lean: ..." → recast as a statement about the problem, not the maintainers' plan.
- `patterns/index.mdx:26`: "tell us about it" → "share it as a field report".
- `goals/open-questions.mdx:43`: "a question we missed" → "a missing question".
- `field-reports/index.mdx:17`: "We've also collected" → "Loops people have written about publicly are collected in ...".
- `factories/why-factories-fail.mdx:38`: remove the section "What this changes in the rest of the guide"; fold any real content into the relevant pages as links.
- `factories/starter-repo.mdx:31`: "Each design choice ... is a lesson from elsewhere in this guide" → describe the choices, link the pages.

Quotes (e.g. Hermes docs' "our take on the Ralph loop") and the inclusive "so we can learn from each other" on `index.mdx` are fine.

**Done when.** `grep -rnE "\b(we|our|ours|We|Our)\b" content/guide` shows only quotes and the inclusive "we"; the forbidden section is gone; build passes.

---

## #2 Fix the dangling "three approaches to fake always-on" link

**Labels:** `hygiene`, `good first issue`

**Why.** `hosts/fleet-economics.mdx:29` says "These map onto the three approaches to 'fake always-on'" and links `/guide/hosts`, which no longer lists three approaches.

**Scope.** Either restore a short "three approaches" passage on `hosts/index.mdx` with an anchor (snapshot the machine, hibernate the actor, split brain from hands) and link `#anchor`, or rewrite the sentence to stand alone. Prefer the first: the three-way split is a useful idea and is otherwise only in `research/agent-runtimes-landscape-2026-11.md` §1.

**Done when.** The sentence links to an anchor that exists and says what the link promises.

---

## #3 Adopt the four-part sidebar (skeleton only)

**Labels:** `structure`

**Why.** The flow agreed for the site is *Why loop* → *Repos and code* → *Running factories* → *What's still open* → *Reference*. Moving the skeleton first means later merge PRs drop pages into a structure that already exists. See audit §5.1.

**Scope.**
- Rewrite `content/guide/meta.json` with the new groups: `---Why loop---`, `---Repos and code---`, `---Running factories---`, `---What's still open---`, `---Reference---`.
- In this PR, only reorder and regroup existing folders and pages; no content merges yet. Where a page belongs to a different part than its folder (e.g. `factories/guardrails-in-code` → Repos and code), move the file and add a redirect.
- One name per section everywhere (sidebar, `meta.json` title, home page card, page title, `seoTitle`). Today hosting is "MicroVM hosts" / "Hosting" / "Always on, mostly asleep", and shortcomings is "Shortcomings" / "What holds loops back" / "Model choice and failure modes".
- **Redirects.** `next.config.mjs` uses `output: 'export'`, which ignores Next's `redirects()`. The repo has no host config (`vercel.json`, `_redirects`). Decide one mechanism and document it in `AGENTS.md`:
  - host-level redirects if the host supports them, or
  - a small redirect map (`lib/redirects.ts`) that the build turns into static stub pages with `<meta http-equiv="refresh">` and a canonical link, excluded from `app/sitemap.ts`.
- Update the README structure block and the "Start here" cards to the new grouping.

**Done when.** Sidebar shows the five groups; each moved URL redirects; README and `AGENTS.md` layout block match; build passes; screenshots of the sidebar in the PR.

---

## #4 One "Start here" with reading paths, and page templates per type

**Labels:** `structure`

**Why.** The start page has ten section cards and its own timeline; the home page has five more navigations. Readers aren't routed by what they want. See audit §3.4 and §4.1.

**Scope.**
- Rewrite `content/guide/index.mdx`: one paragraph on what the guide is, **three reading paths** ("I'm setting up my first loop", "I run agents at scale", "I follow the field"), each a list of 5 to 7 pages in order; the evidence legend; the snapshot date. Move the "Why loops matter now" timeline to the single timeline (see #10).
- Add page templates to `brand/STYLEGUIDE.md` (or `research/templates/`) for: explanation page, pattern card (when to use, shape, stop condition, typical failure, example, sources), comparison/snapshot page, case file (who, what loop, setup, numbers, what broke, sources), research-agenda entry (problem, why it matters, known attempts, status).

**Done when.** Start page fits on two screens; templates exist and are linked from `AGENTS.md`.

---

## #5 Canonical home per fact: registry and dedupe sweep (epic)

**Labels:** `structure`, `sources`

**Why.** The same dozen facts are retold on 5 to 11 pages each (audit §3.1). Retellings drift apart, and every update has to be made in many places.

**Scope.**
1. Create `research/canonical-facts.md`: a table of fact, canonical page and anchor, source URL, evidence level. Seed it with the rows in audit §3.1 (adoption study, Anthropic harness post, Stop hook, Managed Agents, Ralph story, HumanLayer rewrite, graph engineering, Mori terms, Hermes `/goal`, AgentLoop, relux token burn, SlopCodeBench, holdout tests, Stripe two CI rounds, 264-hour ping-pong, Haiku judge, Vercel factory, `HEARTBEAT_OK`, weekly limits, hosting retention caps, $47,000, 22×, 17% sandbox escape, Crosley 15 to 20%).
2. Add the rule to `AGENTS.md`: grep before adding a fact; link the canonical anchor instead of retelling.
3. One PR per two or three facts using the dedupe prompt (audit §8.5). Canonical homes can be today's pages; they'll move with the merges.

**Done when.** Each registered fact is told in full on one page and referenced in one sentence elsewhere. Report words saved per PR.

---

## #6 Link the originals: Ralph, Karpathy, Stripe, Böckeler, and an aggregator audit

**Labels:** `sources`, `good first issue` (first four bullets)

**Why.** Famous stories are cited only through summaries, while the originals exist (verified 18 Dec 2026, audit §7.2).

**Scope.**
- `patterns/ralph.mdx` (and wherever Ralph's origin is told): add Geoffrey Huntley, *Ralph Wiggum as a "software engineer"*, 14 Jul 2025, https://ghuntley.com/ralph/. Replace the GitHub mirror (`github.com/AI-App/Anthropics.Claude-Code/...`) with the plugin's official location if it can be found (`anthropics/claude-code/tree/main/plugins/ralph-wiggum` returned 404 on 18 Dec); otherwise drop the mirror.
- Karpathy autoresearch: link https://github.com/karpathy/autoresearch first; keep at most one press link.
- Stripe Minions: link https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents (Alistair Gray, 9 Feb 2026) first; ByteByteGo and Lenny's as secondary.
- `factories/leverage.mdx:23`: replace the Archcore summary with Birgitta Böckeler, *Harness engineering for coding agent users*, https://www.martinfowler.com/articles/harness-engineering.html (2 Apr 2026).
- Aggregator audit: for each link to mindstudio.ai (16), futureagi.com, developersdigest.tech, agentconn.com, explainx.ai, aibuilderclub.com, launchmyopenclaw.com, morphllm.com, decide: relink to a primary, keep as secondary, or tag anecdotal. Use the source-upgrade prompt (audit §8.6).
- Add the new sources to `sources.mdx`.

**Done when.** The four stories link their originals first; the aggregator list has a decision per link (in the PR description).

---

## #7 Why loop: one spine for "what a loop is" (epic, 3 PRs)

**Labels:** `merge`

**Why.** Seven competing layer models (audit §3.3); foundations, goals and patterns overlap.

**PR 1: What a loop is.** Merge `foundations/what-is-a-loop`, `four-layers`, `three-loops` into one page. The spine: plan → act → check → decide, wrapped by harness and goal. A closing section "Other ways to slice it" gives Ng's three loops, harness/loop/graph, guides vs sensors, working vs waiting loops, one paragraph each with source. Keep `foundations/anatomy` as the second page.

**PR 2: Goals that end.** Merge `goals/index` and `goals/writing-goals`. Keep `budgets-and-lifecycle` separate. Move `goals/open-questions` to the research agenda (#16).

**PR 3: Patterns.** Apply the pattern-card template (#4) to every pattern. Merge `goals/standing-goals` + `patterns/ambient-loops` into "Standing goals and ambient loops". Condense `foundations/harness-loop-graph` (2,325 words, one anecdotal source) into `patterns/graphs-and-teams` for a combined ~900 words; keep the L0 to L5 rungs only as one table attributed to its source.

**Done when.** Foundations + goals + patterns go from 19 pages / ~15,500 words to about 11 pages / ~9,000; one layer model is used on every page that needs one.

---

## #8 Judges and verification: one canonical page

**Labels:** `merge`

**Why.** Verification is explained four times: `goals/judges`, `shortcomings/verification`, `patterns/maker-checker`, `factories/leverage` #1.

**Scope.** Merge `goals/judges` and `shortcomings/verification` into "Judges and verification" (Why loop). It owns: judge types, cheap judges (Haiku), holdouts, SlopCodeBench, false "done", the evidence a judge should demand. Trim `maker-checker` to a ~350-word pattern card that links here, and replace leverage #1's retelling with a link.

**Done when.** One page owns the topic; the others link to anchors on it.

---

## #9 New page: What to loop (proven setups)

**Labels:** `new-page`

**Why.** The question most readers arrive with, *what should I loop and does it work?*, has no page. The evidence is scattered: the loopability table in `goals/writing-goals`, `patterns/metric-loops`, the summary in `factories/pitfalls`, `factories/who-runs-them`, the adoption study.

**Scope.** A matrix of task types (dependency upgrades, migrations, test coverage, flaky tests, lint/type cleanups, performance against a metric, docs, research loops, overnight feature builds) × what makes it loopable (checkable done, cheap verification, small blast radius) × evidence (link and badge) × typical failure. Open with three to five rules that hold regardless of tool. Use the Thoughtworks Radar entry *Unattended overnight agentic builds* (Trial, Nov 2026) and Watte's seven silent failure modes as new sources (audit §7.3). Make it the most linked page: link from Start here, Goals, Patterns, Stories.

**Done when.** Page exists in Why loop, every row has a source, and no row rests only on an aggregator.

---

## #10 State of the art: one dated comparison and one timeline

**Labels:** `merge`

**Why.** Six thin per-tool pages (~3,000 words) rot monthly, and there are three timelines (home page milestones, start page "Why loops matter now", `foundations/timeline`).

**Scope.** Merge `environments/index` and its six tool pages into one "State of the art" page: the comparison table, then `<Tabs>` per tool (Claude Code, Codex, Hermes, Google, OpenClaw, SDKs/DIY) at 150 to 250 words each, linking vendor docs for commands. Add the single timeline (merge the three; the home page can read from the same data). Dated snapshot callout at the top.

**Done when.** One page, one timeline, home page milestones driven from the same source or removed.

---

## #11 Stories from the trenches: case files and a submission path that works

**Labels:** `new-page`, `structure`

**Why.** Field reports have zero community submissions; good case material is spread across `factories/who-runs-them`, `factories/home-lab`, `field-reports/public-record` and many retellings.

**Scope.**
- Case-file template (#4). Split `public-record` and `who-runs-them` into short case files: Ralph's origin, Anthropic long-running harnesses, Karpathy autoresearch, HumanLayer lights-off and rewrite, Stripe Minions, StrongDM, Vercel, the 264-hour ping-pong, the $47,000 bill. Each 300 to 600 words, primary source first.
- Condense `factories/home-lab` (2,310 words) to a ~700-word case file.
- Rework the submission path: accept short reports as GitHub Discussions (or an issue form) with the template's questions, and promote good ones to case files. Update `lib/shared.ts` template and `CONTRIBUTING.md`.

**Done when.** Stories section has an index plus at least eight case files; the submission path is one click from every case file.

---

## #12 Repos and code: assemble the part (epic, 2 to 3 PRs)

**Labels:** `merge`

**Scope.**
- Fold `versioning/landscape` into `versioning/index`.
- Merge `versioning/local-history` + `versioning/provenance` into "Local history and provenance"; cut CLI walkthroughs to one example each.
- Merge `versioning/skills-and-memory` + `shortcomings/context-and-memory` into "Context, memory and skills".
- In `versioning/goal-loops`, replace retold goal material with links to Why loop.
- Move `factories/guardrails-in-code` and `factories/starter-repo` here; trim the starter repo page to ~1,000 words (what it is, the design choices with links, the eval result with its evidence badge); how-to steps go to the starter repo's README.
- Condense `factories/languages` (2,592) to ~800 words; drop claims that rest only on thin sources.

**Done when.** Part is ~9 pages / ~8,500 words; no CLI walkthrough longer than a few lines.

---

## #13 Running factories: condense hosting and assemble the part (epic, 3 PRs)

**Labels:** `merge`

**Why.** Hosting is 12,700 words over 9 pages, including vendor how-tos; two pages model duty cycles; retention caps are tabled four times.

**PR 1: Choosing a host.** Merge `hosts/index`, `firecracker`, `gvisor-and-kubernetes`, `custom-stacks` into one comparison page (~1,500 words): the three approaches (snapshot, hibernate, split brain from hands), one table of retention and runtime caps, trade-offs, links to vendor docs. Long vendor detail goes to `research/`.

**PR 2: Fleet economics.** Merge `hosts/costs` into `hosts/fleet-economics`, one duty-cycle model, ~1,800 words. Token-cost parts move to #14a.

**PR 3: Factory pages.** Merge `factories/anatomy` + `factories/triggers` into "Inside the factory". Fold `factories/factory-as-code` into `factories/tools` (~400 words on it). Move `shortcomings/security` and `shortcomings/reliability` into this part; security becomes canonical (pitfalls, triggers, standing goals, OpenClaw and home-lab link to it). `hosts/self-hosted` goes into #14b.

**Done when.** Running factories is ~13 pages; hosting material is under 5,000 words.

---

## #14a New page: Tokens, plans and cost

**Labels:** `new-page`

**Why.** Token and plan strategy is scattered over `shortcomings/cost`, `hosts/costs`, the ToS note in `hosts/harnesses`, weekly limits on four pages, and the tier table in `remedies/off-peak-tokens`.

**Scope.** One page: what a loop burns and why (continuations, judge calls, retries; the relux.works numbers, tagged anecdotal), subscription plans vs API keys (limits, terms, "check before quoting"), batch / flex / off-peak tiers (move the table from off-peak-tokens), budget controls in the harnesses, a worked monthly estimate. Snapshot callout.

**Done when.** Every other page links here for token cost instead of retelling.

---

## #14b New page: Models and local inference

**Labels:** `new-page`

**Why.** Local models are one of the most asked-about setups and the guide has nothing on them (the only mention is one eval run on Ollama in the starter repo page).

**Scope.** Merge `shortcomings/model-choice` and the useful parts of `hosts/self-hosted`, then add local inference: Anthropic-compatible local endpoints (Ollama `/v1/messages` supports tool use but not `tool_choice`; `ollama launch claude` or `ANTHROPIC_BASE_URL`), LM Studio, vLLM/SGLang for serving several agents (concurrency, KV cache), Raschka's checklist (RAM at long context, prefill/decode speed, tool-calling quality, security audit, test on harder tasks). Sources in audit §7.3; verify vLLM, SGLang and LM Studio claims before use.

**Done when.** Page exists in Running factories with a dated snapshot callout and primary sources for every compatibility claim.

---

## #14c New page: Shipping agent changes

**Labels:** `new-page`

**Why.** How agent-made changes reach production (CI/deploy split, secrets, review gates, rollout) is only covered inside `factories/home-lab` and `hosts/operations#secrets`, while it's where unattended loops do real damage.

**Scope.** Separate CI from deploy credentials, review gates sized to blast radius, the review bottleneck (link `shortcomings/humans`), canaries and rollback, Stripe's CI rounds and StrongDM as examples (link case files), Thoughtworks' conditions for overnight builds. ~1,000 words.

**Done when.** Page exists; home-lab and operations link here.

---

## #15 Trim descriptions to 125 characters

**Labels:** `hygiene`, `good first issue`

**Why.** 42 pages exceed the "ideally under 125" guideline; 25 are over 140, close to the 160 cut-off.

**Scope.** Worst first: `remedies/control-plane` 159, `versioning/skills-and-memory` 158, `environments/index` 157, `hosts/self-hosted` 156, `environments/google` 156, `remedies/off-peak-tokens` 154, `versioning/forges` 153, `remedies/index` 153, `hosts/gvisor-and-kubernetes` 152, `versioning/local-history` 151, `shortcomings/index` 151, `remedies/loop-reporting` 151, and the rest over 140. Skip pages that #7 to #13 will merge away. Optionally add a build-time warning for descriptions over 125.

**Done when.** No surviving page is over 140; most are under 125.

---

## #16 What's still open: one research agenda

**Labels:** `merge`

**Why.** Open problems live in six places: `goals/open-questions`, `idea-board`, `remedies/*`, `factories/why-factories-fail`, `versioning/goal-loops`, `factories/languages`.

**Scope.**
- "Failure-mode map": rewrite `shortcomings/index` as one table (failure, symptom, current mitigations with links, open or solved).
- "Research agenda": merge `goals/open-questions`, `idea-board` and `remedies/index`. Each entry uses the agenda template (problem, why it matters, known attempts, status), with AgentLoop and the adoption study as anchors.
- "Proposals": keep `control-plane`, `loop-reporting`, `off-peak-tokens` as entries of ~500 words, recast from product pitches ("thin moat", "partner, pass through or build?") to problem statements. The batch/flex tier table moves to #14a.
- Keep `shortcomings/humans` as the canonical page on the review bottleneck.

**Done when.** One place lists every open problem; no page reads as the maintainers' business plan.

---

## #17 The debate: one honest scorecard

**Labels:** `merge`

**Scope.** Merge `shortcomings/the-hype-debate`, `factories/pitfalls` and `factories/why-factories-fail` into one page in What's still open: claims for and against, each with evidence badges, the honest summary from pitfalls up top, links to case files rather than retellings. ~1,200 words.

**Done when.** One page; the three old URLs redirect.

---

## #18 Freshness fields and an overdue-review script

**Labels:** `tooling`

**Why.** No page has a machine-readable review date, yet half the site describes products that change monthly.

**Scope.**
- Extend the frontmatter schema (`pageSchema.extend` in `lib/source.ts`) with optional `lastReviewed` (date) and `status` (`snapshot` | `evergreen`).
- Render "Last reviewed <date>" under the title; for snapshot pages older than 90 days, show a subtle "may be out of date" note.
- `npm run review:overdue` lists snapshot pages past 90 days.
- Backfill: set `lastReviewed` from `git log -1 --format=%cs -- <file>` as a starting point, then correct by hand.
- Document in `AGENTS.md`.

**Done when.** Every page has both fields, the script runs, build passes.

---

## #19 Simplify the home page

**Labels:** `structure`

**Why.** The home page has five navigations (hero links, Concepts, Explore, Recently updated, milestones) on top of the guide's own start page.

**Scope.** Hero with one line and two buttons (Start here, What to loop); the four parts as four cards with one sentence each; Recently updated; starter repo box. Drop Concepts and the milestones timeline (or link the single timeline from #10). Names match the sidebar exactly.

**Done when.** Home page has at most three blocks below the hero; every name matches the sidebar.
