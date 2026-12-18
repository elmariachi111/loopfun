# loop.fun content audit and restructure plan (December 2026)

Working note, not published. Written 18 December 2026 against `main` at the time of writing (74 MDX pages under `content/guide/`). Companion file: [`restructure-issues-2026-12.md`](./restructure-issues-2026-12.md) holds draft GitHub issues that an editor can pick up one at a time.

Nothing in `content/` was changed for this audit.

---

## TL;DR

1. **The site is healthy but heavy.** The build passes, there are no broken internal links or anchors, no em dashes, no missing icons. The problem is size and shape, not breakage: **74 pages and about 73,700 words**, roughly a 250-page book.
2. **About a third of the words are tree-shakeable.** The same dozen facts are retold on 5 to 11 pages each, verification is explained four times, "what's still open" lives in six places, and there are at least seven competing "layer" models of what a loop is.
3. **The words sit in the wrong places.** Hosting (12,700 words) and factories (18,100) are 42% of the site. The question most readers arrive with, *"what should I loop, and does it actually work?"*, has no page. Field reports, the section meant to answer it, has 913 words and **zero community submissions**.
4. **The four-part flow you proposed fits the material well.** Almost every existing page has an obvious home in *Why loop* / *Repos and code* / *Running factories* / *What's open*. Three new pages are needed (what to loop, tokens and plans, local inference) plus one on shipping agent changes. Target: **about 50 pages and 50,000 words**.
5. **Source hygiene needs a pass.** Several famous stories are cited only secondhand (Ralph, Karpathy's autoresearch, Stripe Minions, Böckeler's harness engineering), one anecdotal X post feeds six pages and the glossary, and aggregator or SEO domains (mindstudio.ai alone: 16 links on 8 pages) carry claims that have primary sources.

---

## 1. Health check

| Check | Result |
|---|---|
| `npm run build` | Passes, no warnings in the log |
| Internal links and `#anchors` (all `/guide/...` links, scripted) | 0 broken |
| Em dashes in `content/` | 0 |
| Frontmatter and `meta.json` icons in lucide's `icons` map | All present |
| Descriptions over 160 chars | 0 |
| Descriptions over 125 chars (the "ideally" limit) | **42 pages**, 25 of them over 140 |
| Pages with a review date in frontmatter | **0** (one page has a `date:` field) |
| Pages that mention "snapshot" | 27 of 74 (hosts 9/9, versioning 7/8, factories 7/13, shortcomings 0/9, patterns 0/6, goals 0/6) |
| Style rules (community voice, no self-reference) | ~9 violations, listed in issue #1 |
| Dangling cross-reference | `hosts/fleet-economics.mdx:29` links to "three approaches to 'fake always-on'" on `/guide/hosts`, which no longer has them |

---

## 2. What the site is now

| Section (sidebar) | Pages | Words | Evidence badges (P/S/A/C) | Notes |
|---|---:|---:|---|---|
| Start here + idea board + sources | 3 | 3,844 | | Start page has its own timeline and 10 section cards |
| Foundations | 7 | 6,949 | 0/2/1/1 | Four layer models across seven pages |
| Goals | 6 | 4,736 | 2/1/4/2 | The strongest section; closest to the mission |
| Patterns | 6 | 3,779 | 0/3/4/0 | Good, but no common template; graphs page is 1,400 words |
| Environments | 7 | 3,679 | 0/5/4/4 | Per-tool pages, thin and fast-rotting |
| MicroVM hosts | 9 | 12,689 | 12/8/6/4 | 17% of the site; vendor how-tos; two cost pages |
| Software factories | 13 | 18,128 | 26/16/12/6 | 25% of the site; mixes stories, how-to, vendor survey and opinion |
| Versioning | 8 | 8,860 | 16/5/4/1 | Solid; some CLI-level detail; landscape duplicates index |
| Shortcomings | 9 | 5,478 | 1/8/9/0 | Mostly anecdotal evidence; overlaps goals and factories |
| Field reports | 2 | 913 | 3/5/5/0 | No community submissions yet |
| Remedies | 4 | 4,646 | 7/7/3/1 | Business-plan voice ("thin moat", "partner, pass through or build?") |
| **Total** | **74** | **~73,700** | | |

Largest pages: `hosts/fleet-economics` 3,361 · `factories/languages` 2,592 · `sources` 2,474 · `foundations/harness-loop-graph` 2,325 · `factories/home-lab` 2,310 · `factories/starter-repo` 1,983 · `hosts/firecracker` 1,844 · `factories/factory-as-code` 1,733.

Three of the eight largest pages are built on **one source each** (`home-lab` on one blog post, `harness-loop-graph` on one X article, `factory-as-code` on a one-week-old v0.1 vendor spec).

---

## 3. Tree-shaking: what is duplicated, off-mission or at risk

### 3.1 Facts retold on many pages

Each of these should have **one canonical home** and be linked, not retold, everywhere else.

| Fact or story | Pages that tell it | Proposed canonical home |
|---|---:|---|
| arXiv 2608.21884 adoption study ("Loop Engineering: Building Blocks, Adoption, and Impact") | 11 | State of the art |
| Anthropic "Harness design for long-running apps" | 10 | What a loop is (harness section) |
| Stop hook as the loop mechanism | 10 | State of the art (Claude Code tab) |
| Managed Agents (DigitalOcean and others) | 12 | Fleet economics |
| The Ralph story (bash one-liner → plugin → `/goal`) | ~8 | Patterns: Ralph |
| Dex Horthy / HumanLayer "lights-off" rewrite | 8 | Stories from the trenches |
| Graph engineering / harness-loop-graph | 8 | Patterns: graphs and teams |
| Mori X article (`x.com/0xjmori/...`) plus glossary terms it coined (stall, `done_when`, join rule, undo-price gate, decay check) | 6 + glossary | One mention in Patterns: graphs; glossary entries labelled as one practitioner's terms |
| Hermes `/goal` docs ("our take on the Ralph loop") | 7 | State of the art (Hermes tab) |
| AgentLoop paper (arXiv 2609.33315) | 7 | What's open: research agenda |
| relux.works Codex token burn (0.03 s, 173 continuations) | 6 | Tokens, plans and cost |
| SlopCodeBench | 6 | Judges and verification |
| Holdout tests | 6 | Judges and verification |
| Stripe "two CI rounds" | 5 | Stories from the trenches |
| 264-hour ping-pong | 5 | Stories from the trenches |
| Haiku as a cheap judge | 5 | Judges and verification |
| Vercel factory | 5 | Stories from the trenches |
| `HEARTBEAT_OK` | 4 | Standing goals and ambient loops |
| Weekly plan limits | 4 | Tokens, plans and cost |
| Hosting retention and runtime caps | 4 (hosts index `Defs`, firecracker table, costs, operations) | Choosing a host (one table) |
| $47,000 runaway bill, 22× figure, 17% sandbox escape, Blake Crosley 15 to 20% | 2 to 3 each | One home each, see issue #5 |

### 3.2 Topics explained in several places

| Topic | Where it is explained now | Fix |
|---|---|---|
| **Verification / false "done"** | `goals/judges`, `shortcomings/verification`, `patterns/maker-checker`, `factories/leverage` #1 | One page "Judges and verification"; maker/checker becomes a short pattern card |
| **Security and prompt injection** | `shortcomings/security`, `factories/pitfalls`, `factories/triggers`, `goals/standing-goals`, `environments/openclaw`, `factories/home-lab` | One page in Part 3, others link |
| **Review bottleneck** | `shortcomings/humans`, `factories/pitfalls`, `foundations/three-loops`, `factories/leverage` | `humans` is canonical, others link |
| **Context, state, memory** | `shortcomings/context-and-memory`, `patterns/ralph`, `foundations/what-is-a-loop`, `factories/anatomy`, `versioning/skills-and-memory`, `goals/budgets-and-lifecycle`, `hosts/harnesses` | One page in Part 2 ("Context, memory and skills") |
| **Cost and duty cycle** | `hosts/costs` and `hosts/fleet-economics` both model duty cycles; `shortcomings/cost`; `remedies/off-peak-tokens` | Compute cost → Fleet economics; token cost → new "Tokens, plans and cost" |
| **What's still open** | `goals/open-questions`, `idea-board`, `remedies/*`, `factories/why-factories-fail`, `versioning/goal-loops`, `factories/languages` | One research agenda in Part 4 |
| **History** | Home page milestones, `index.mdx` "Why loops matter now", `foundations/timeline` | One timeline |

### 3.3 Competing mental models

A reader meets at least seven ways of slicing the same thing:

1. Four layers (`foundations/four-layers`)
2. Harness / loop / graph plus rungs L0 to L5 (`foundations/harness-loop-graph`)
3. Andrew Ng's three nested loops (`foundations/three-loops`)
4. Versioning's four layers (`versioning/index`)
5. Seven guardrail layers (`factories/guardrails-in-code`)
6. Working loops vs waiting loops (`hosts/index`)
7. Guides vs sensors / feedforward vs feedback (`factories/leverage`)

None is wrong, but the guide never says which one is the spine. **Proposal:** pick one spine for the whole site (the anatomy cycle *plan → act → check → decide*, wrapped by harness and goal) and present the others as lenses on one page ("Other ways to slice it"), each in a short paragraph with its source.

### 3.4 Navigation and naming

- The hosting section has **three names**: "MicroVM hosts" (sidebar), "Hosting" (home page), "Always on, mostly asleep" (page title).
- Shortcomings has three: "Shortcomings", "What holds loops back", and on the home page its card reads "Model choice and failure modes".
- The home page has **five competing navigations**: hero links, "Concepts" (8 cards), "Explore" (8 sections), "Recently updated", milestones timeline. The guide index has another 10 cards.
- Patterns, Goals and Foundations are split across "Understand", but goals are a pattern and patterns are foundations; the boundary is not obvious to a reader.

### 3.5 Off-mission content (against "explain concepts, don't document commands")

| Kind | Pages | Suggestion |
|---|---|---|
| Vendor how-tos and sign-up steps | `hosts/firecracker`, `hosts/custom-stacks`, `hosts/gvisor-and-kubernetes`, `hosts/self-hosted` | Keep the comparison and trade-offs, link the vendor docs for steps |
| CLI command walkthroughs | `versioning/local-history`, `versioning/provenance`, parts of `factories/starter-repo` | Keep the concept and one example; the rest belongs in the tools' docs or the starter repo README |
| Business-plan voice | `remedies/off-peak-tokens` ("The current lean: pass through..."), `remedies/control-plane`, `remedies/loop-reporting` | Recast as problem statements with known attempts |
| Single-source long reads | `factories/home-lab` (one blog post, 2.3k words), `foundations/harness-loop-graph` (one X article, 2.3k), `factories/factory-as-code` (v0.1 spec, 1.7k) | Home-lab becomes a case file in Stories; the other two condense to ~600 to 800 words |
| Tangential | `factories/languages` (2.6k words, includes thinly sourced claims about the Blood language) | Condense to ~800 words in Part 2 |

### 3.6 Freshness risk

Every page in Environments, Hosts and Factories describes products that change monthly, yet **no page carries a machine-readable review date**. Readers cannot tell a page checked last week from one written in the summer. A `lastReviewed` field rendered under the title, plus a `status: snapshot | evergreen` field, would make staleness visible and let a script list overdue pages.

### 3.7 Source quality

- **Originals cited secondhand.** The guide tells these stories without linking the original:
  - **Ralph:** `patterns/ralph` links 15 URLs (blogs, a GitHub mirror of the plugin, DeepWiki) but not Geoffrey Huntley's original post (verified, see §7.2).
  - **Karpathy autoresearch:** cited via Fortune, Noqta, memclaw and a newsletter; the repository itself is not linked.
  - **Stripe Minions:** cited via ByteByteGo and Lenny's Newsletter (6 + 2 links); Stripe's own engineering post is not.
  - **Böckeler, harness engineering:** cited via an "Archcore summary"; the martinfowler.com article is not.
- **One anecdotal source, six pages.** The Mori X article shapes `harness-loop-graph`, `graphs-and-teams`, `writing-goals`, `budgets-and-lifecycle`, `judges` and `reliability`, and several glossary terms come from it. It is tagged anecdotal where it appears, but its reach is out of proportion.
- **Aggregator and SEO domains.** Frequent domains include mindstudio.ai (16 links), futureagi.com, developersdigest.tech, agentconn.com, explainx.ai, aibuilderclub.com, launchmyopenclaw.com, morphllm.com (8 to 9 links each), and dev.to (27). Some are fine; each claim resting on one of them should be checked for a primary source and either relinked or tagged anecdotal.

---

## 4. Questioning the content

Points for the maintainers to argue about before restructuring.

1. **Who is the reader?** The site serves at least three: someone setting up their first `/goal` loop, someone running a fleet of agents, and someone tracking the field (researcher, investor, toolmaker). The start page doesn't route them. Three reading paths would do more than ten cards.
2. **Where is the judgement?** The guide's best pages (`goals/writing-goals`, `goals/budgets-and-lifecycle`, `patterns/maker-checker`) give advice. Much of the rest is survey: what vendor X does, what paper Y says. Surveys rot; judgement lasts. Each part should open with the few things that hold regardless of vendor.
3. **Is "does it work?" answered anywhere?** The honest answer is scattered: the pitfalls page's summary, the loopability table in writing-goals, metric loops, who-runs-them, the adoption study. A reader who wants to know *which tasks loops are proven for* has to assemble it. That page ("What to loop") should exist and be the most-linked page on the site.
4. **Is hosting the right depth?** 12,700 words on microVMs is deeper than the guide goes on goals. The trade-offs (suspend/resume, duty cycle, retention caps, where state lives) fit in three pages. Vendor-by-vendor detail is what the research notes in `research/` are for.
5. **Are remedies part of a field guide?** They are interesting, but written as product proposals they read as the maintainers' startup ideas, which clashes with the community voice. As problem statements on a research agenda ("nobody offers X; here is what has been tried") they fit.
6. **Field reports need a different mechanism.** A form-like template on GitHub has produced no submissions. Options: curate public write-ups as case files (the site already does this in "From the public record"), interview practitioners, or accept short reports as GitHub Discussions and promote the good ones.
7. **What's missing that readers will ask for:** running loops on local models (Ollama, LM Studio, vLLM), what plans and token tiers to buy, and how agent changes get deployed safely (CI/deploy split, secrets, review gates). These are covered only in fragments or not at all.

---

## 5. Proposed structure

### 5.1 Sidebar

```
Start here                      (one page: three reading paths, evidence legend, snapshot date)

── Why loop ──                  what goals and loops are good for
  What a loop is                (what-is-a-loop + four-layers + three-loops; one spine, other lenses)
  Anatomy of a loop
  Goals that end                (goals/index + writing-goals)
  Budgets and lifecycle
  Judges and verification       (goals/judges + shortcomings/verification)
  Patterns/                     (index, ralph, maker-checker, metric-loops, standing goals and ambient loops, graphs and teams)
  What to loop                  NEW: proven setups by task type, with evidence
  Stories from the trenches/    (field reports, public record, home lab, who runs one, HumanLayer, Stripe, StrongDM case files)
  State of the art              (environments/* as one dated comparison with tabs, plus timeline)

── Repos and code ──            how you manage repos and code
  Versioning agent work         (versioning/index + landscape)
  Why git stops being enough
  Versioning a goal loop
  Local history and provenance  (local-history + provenance, trimmed of CLI walkthroughs)
  Context, memory and skills    (versioning/skills-and-memory + shortcomings/context-and-memory)
  Forges at agent scale
  Guardrails in code            (moved from factories)
  A starter repo                (moved from factories, trimmed)
  Languages for agents          (factories/languages, condensed)

── Running factories ──         deployment, tokens, local inference
  What a factory is             (factories/index: five levels)
  Inside the factory            (anatomy + triggers)
  Where the leverage is
  Choosing a host               (hosts/index + firecracker + gvisor-and-kubernetes + custom-stacks, as one comparison)
  Fleet economics               (fleet-economics + costs: one duty-cycle model)
  Running a harness on a host
  Operations                    (operations: secrets, upgrades, months-long running)
  Shipping agent changes        NEW: CI/deploy split, review gates, rollout
  Tokens, plans and cost        NEW: shortcomings/cost + off-peak tier table + plan limits
  Models and local inference    shortcomings/model-choice + NEW local inference + hosts/self-hosted
  Security of unattended loops
  Reliability and observability
  Tools and vendors             (tools + factory-as-code condensed)

── What's still open ──
  Failure-mode map              (shortcomings/index as one table: failure, symptom, mitigation, open?)
  The human bottleneck
  The debate                    (the-hype-debate + pitfalls + why-factories-fail)
  Research agenda               (goals/open-questions + idea-board + remedies/index)
  Proposals/                    (control plane, loop reporting, off-peak scheduling; recast as problem statements)

── Reference ──
  Glossary
  Sources
  Contribute a field report
```

Roughly 50 pages. Word target about 50,000, mostly from merging and from cutting vendor how-tos.

### 5.2 Fate of every current page

Actions: **keep** (light edit), **merge** (into the named page), **move** (to a new part), **condense** (keep, cut to the stated size), **split**, **cut** (content goes to `research/` or is dropped).

| Current page | Words | Action | New home |
|---|---:|---|---|
| `index` | 797 | rewrite | Start here (reading paths; drop the timeline) |
| `foundations/what-is-a-loop` | 865 | merge, host | Why loop › What a loop is |
| `foundations/four-layers` | 843 | merge | What a loop is (as the spine) |
| `foundations/three-loops` | 406 | merge | What a loop is (as a lens) |
| `foundations/anatomy` | 879 | keep | Why loop › Anatomy |
| `foundations/harness-loop-graph` | 2,325 | condense (~700) + merge | Patterns › Graphs and teams |
| `foundations/timeline` | 708 | merge | State of the art (single timeline) |
| `foundations/glossary` | 923 | keep, label one-source terms | Reference |
| `goals/index` | 650 | merge, host | Goals that end |
| `goals/writing-goals` | 950 | merge | Goals that end |
| `goals/budgets-and-lifecycle` | 1,024 | keep | Why loop |
| `goals/judges` | 1,069 | merge, host | Judges and verification |
| `goals/standing-goals` | 438 | merge | Patterns › Standing goals and ambient loops |
| `goals/open-questions` | 605 | merge | What's open › Research agenda |
| `patterns/index` | 291 | keep, add template | Patterns |
| `patterns/ralph` | 587 | keep, fix sources | Patterns (canonical Ralph story) |
| `patterns/maker-checker` | 509 | condense (~350) | Patterns (links to Judges) |
| `patterns/metric-loops` | 457 | keep | Patterns |
| `patterns/ambient-loops` | 518 | merge, host | Patterns › Standing goals and ambient loops |
| `patterns/graphs-and-teams` | 1,417 | condense (~900 incl. harness-loop-graph) | Patterns |
| `environments/index` | 611 | merge, host | State of the art (comparison table) |
| `environments/claude-code`, `codex`, `hermes`, `google`, `openclaw`, `frameworks` | 3,068 | merge as tabs (~150 to 250 each) | State of the art |
| `hosts/index` | 1,260 | merge, host | Running factories › Choosing a host |
| `hosts/firecracker` | 1,844 | condense (~400), cut how-to | Choosing a host |
| `hosts/gvisor-and-kubernetes` | 1,170 | condense (~300) | Choosing a host |
| `hosts/custom-stacks` | 1,038 | condense (~300) | Choosing a host |
| `hosts/fleet-economics` | 3,361 | merge, host, condense (~1,800) | Fleet economics |
| `hosts/costs` | 1,047 | merge | Fleet economics (compute) / Tokens (tokens) |
| `hosts/harnesses` | 1,176 | keep | Running factories |
| `hosts/operations` | 910 | keep, host secrets | Running factories › Operations |
| `hosts/self-hosted` | 883 | merge, cut sign-up steps | Models and local inference |
| `factories/index` | 1,164 | keep | What a factory is |
| `factories/anatomy` | 1,059 | merge, host | Inside the factory |
| `factories/triggers` | 752 | merge | Inside the factory |
| `factories/leverage` | 1,226 | keep, drop verification retelling | Running factories |
| `factories/who-runs-them` | 1,164 | split | Stories from the trenches (case files) |
| `factories/home-lab` | 2,310 | condense (~700) + move | Stories from the trenches (case file) |
| `factories/tools` | 1,134 | keep, host | Tools and vendors |
| `factories/factory-as-code` | 1,733 | condense (~400) + merge | Tools and vendors |
| `factories/guardrails-in-code` | 783 | move | Repos and code |
| `factories/starter-repo` | 1,983 | move, condense (~1,000) | Repos and code |
| `factories/languages` | 2,592 | move, condense (~800) | Repos and code |
| `factories/pitfalls` | 1,274 | merge | What's open › The debate |
| `factories/why-factories-fail` | 954 | merge, drop forbidden section | The debate |
| `versioning/index` | 602 | keep, host | Repos and code |
| `versioning/landscape` | 887 | merge | Versioning agent work |
| `versioning/why-git-breaks` | 1,079 | keep | Repos and code |
| `versioning/goal-loops` | 1,082 | keep, cut goal retelling | Repos and code |
| `versioning/local-history` | 1,204 | merge, cut CLI | Local history and provenance |
| `versioning/provenance` | 1,591 | merge, cut CLI | Local history and provenance |
| `versioning/skills-and-memory` | 1,110 | merge, host | Context, memory and skills |
| `versioning/forges` | 1,305 | keep | Repos and code |
| `shortcomings/index` | 596 | rewrite as table | What's open › Failure-mode map |
| `shortcomings/verification` | 654 | merge | Judges and verification |
| `shortcomings/context-and-memory` | 650 | merge | Context, memory and skills |
| `shortcomings/cost` | 707 | merge, host | Tokens, plans and cost |
| `shortcomings/model-choice` | 539 | merge, host | Models and local inference |
| `shortcomings/security` | 518 | move, host | Running factories › Security |
| `shortcomings/reliability` | 714 | move | Running factories › Reliability |
| `shortcomings/humans` | 613 | keep (canonical review bottleneck) | What's open |
| `shortcomings/the-hype-debate` | 487 | merge, host | The debate |
| `field-reports/index` | 71 | rewrite | Stories from the trenches |
| `field-reports/public-record` | 842 | split into case files | Stories from the trenches |
| `remedies/index` | 677 | merge | Research agenda |
| `remedies/control-plane`, `loop-reporting`, `off-peak-tokens` | 3,969 | condense (~500 each), recast | What's open › Proposals (tier table from off-peak moves to Tokens) |
| `idea-board` | 573 | merge | Research agenda |
| `sources` | 2,474 | regroup by part | Reference |

### 5.3 Page types (Diátaxis lens)

Diátaxis splits documentation into tutorials, how-to guides, reference and explanation. loop.fun is mostly **explanation**, which is right for its mission. The restructure should make the other types explicit and rare:

| Type | Where it lives on loop.fun |
|---|---|
| Explanation | Most pages in all four parts |
| How-to | Only the starter repo and its README; everything else links to vendor docs |
| Reference | Glossary, sources, comparison tables (state of the art, choosing a host) |
| Tutorial | None on the site; the starter repo is the closest |
| Case file (loop.fun's own fifth type) | Stories from the trenches |

Each type gets a short page template (see issue #4) so readers learn where to look on any page.

---

## 6. Editorial rules to add to `AGENTS.md`

1. **Canonical home per fact.** Before adding a figure, quote or story, `grep -rn` for it. If it already lives somewhere, link there. A registry (`research/canonical-facts.md`) lists the 20 most reused facts and their homes.
2. **One-source cap.** A page built on a single source stays under ~800 words, says so in its first paragraph, and is a case file unless the source is primary research.
3. **Freshness fields.** Every page gets `lastReviewed: YYYY-MM-DD` and `status: snapshot | evergreen`. Snapshot pages older than 90 days are listed by a script and flagged on the page.
4. **Prefer the original.** Link the original post, repo, paper or docs. A summary or newsletter is a second link, never the only one.
5. **One spine.** Use the anatomy cycle and the harness/goal wrapper. Other models appear as lenses on "What a loop is", not as new frameworks on other pages.
6. **No command walkthroughs.** At most one short example per concept; steps belong in vendor docs or the starter repo.

---

## 7. Sources and original material

### 7.1 Originals the guide already builds on (keep as anchors)

| Part | Source | Link |
|---|---|---|
| Why loop | Claude Code docs: *Keep Claude working toward a goal* | https://code.claude.com/docs/en/goal |
| Why loop | OpenAI: *Unrolling the Codex agent loop* | https://openai.com/index/unrolling-the-codex-agent-loop/ |
| Why loop | OpenAI: *Run long-horizon tasks with Codex* | https://developers.openai.com/blog/run-long-horizon-tasks-with-codex |
| Why loop | Hermes Agent: *Persistent Goals* | https://hermes-agent.nousresearch.com/docs/user-guide/features/goals |
| Why loop | Anthropic: *Harness design for long-running apps* | https://www.anthropic.com/research/harness-design-long-running-apps |
| Why loop | Andrew Ng, The Batch issue 359 (three loops) | https://www.deeplearning.ai/the-batch/issue-359 |
| Why loop | Simon Willison on Codex goals | https://simonwillison.net/2026/Apr/30/codex-goals/ |
| Why loop / open | *Loop Engineering: Building Blocks, Adoption, and Impact* (arXiv 2608.21884) | https://arxiv.org/abs/2608.21884 |
| Open | *AgentLoop: Runtime Control of Slot-closed Execution Loops* (arXiv 2609.33315) | https://arxiv.org/abs/2609.33315 |
| Judges | SlopCodeBench (arXiv 2603.24755) | https://arxiv.org/abs/2603.24755 |
| Factories | Dan Shapiro: *The Five Levels* | https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/ |
| Factories | StrongDM factory weather report | https://factory.strongdm.ai/weather-report |
| Trenches | Dex Horthy via AAIF: *Dex still thinks long-running coding agents stink* | https://aaif.io/blog/dex-still-thinks-long-running-coding-agents-stink |
| Trenches | Dmitry Kudryavtsev: *Self-hosted software development factory* | https://kudmitry.com/articles/self-hosted-software-development-factory/ |
| Repos | Armin Ronacher: *A language for nobody* | https://lucumr.pocoo.org/2026/12/13/a-language-for-nobody/ |
| Factories | Thoughtworks Technology Radar, techniques | https://www.thoughtworks.com/radar/techniques |

### 7.2 Originals that should replace or join secondhand citations (verified 18 Dec 2026)

| Story | Original | What it confirms |
|---|---|---|
| Ralph | Geoffrey Huntley, *Ralph Wiggum as a "software engineer"*, 14 Jul 2025, https://ghuntley.com/ralph/ | The loop in its purest form is `while :; do cat PROMPT.md \| claude-code ; done`; one task per loop, backpressure |
| Karpathy autoresearch | https://github.com/karpathy/autoresearch | An agent edits `train.py`, runs 5-minute experiments, keeps or discards; the human edits `program.md` |
| Stripe Minions | Alistair Gray, *Minions: Stripe's one-shot, end-to-end coding agents*, 9 Feb 2026, https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents | Slack message to CI-passing PR with no human in between; over a thousand merged PRs a week; core loop on a fork of Block's goose |
| Harness engineering | Birgitta Böckeler, *Harness engineering for coding agent users*, martinfowler.com, 2 Apr 2026, https://www.martinfowler.com/articles/harness-engineering.html | Guides vs sensors, computational vs inferential controls (replace the Archcore summary in `factories/leverage`) |

Note: the Ralph page links a mirror of Anthropic's Ralph Wiggum plugin (`github.com/AI-App/...`) and DeepWiki. The path `github.com/anthropics/claude-code/tree/main/plugins/ralph-wiggum` returned 404 on 18 Dec 2026, so find the plugin's current official location before relinking.

### 7.3 New sources for the gaps (verified 18 Dec 2026 unless marked)

| Gap | Source | Notes |
|---|---|---|
| Overnight / unattended runs | Thoughtworks Radar, *Unattended overnight agentic builds* (Trial, Nov 2026), https://www.thoughtworks.com/radar/techniques/unattended-overnight-agentic-builds | Conditions: sandboxing, up-front specs, feedback sensors |
| Overnight / unattended runs | J.A. Watte, *Running coding agents unattended*, 9 Dec 2026, https://jwatte.com/blog/running-coding-agents-unattended.md | Seven silent failure modes; "Never treat the exit code as the result." Anecdotal but concrete |
| Local inference | Sebastian Raschka, *Using local coding agents*, 29 Jun 2026, https://www.sebastianraschka.com/blog/2026/using-local-coding-agents.html | Local open-weight models in Claude Code and Codex; checklist: RAM at long context, prefill/decode speed, tool calling, security audit, harder tasks |
| Local inference | Ollama, *Anthropic compatibility*, https://docs.ollama.com/api/anthropic-compatibility | Partial Messages API at `/v1/messages`; tool use supported, `tool_choice` not |
| Local inference | Ollama, *Claude Code* integration, https://docs.ollama.com/integrations/claude-code | `ollama launch claude`, or `ANTHROPIC_BASE_URL=http://localhost:11434` |
| Local inference (search only, verify) | vLLM and SGLang serving docs; LM Studio's Anthropic-compatible endpoint | For the "serving several agents" angle: KV cache per agent, concurrency |
| Patterns | Simon Willison, *Agentic Engineering Patterns*, https://simonwillison.net/guides/agentic-engineering-patterns/ | Chapters include red/green TDD, subagents, using git with coding agents; a peer guide to link, not copy |
| Patterns | Dex Horthy, *12-Factor Agents*, 3 Apr 2025, https://humanlayer.dev/blog/12-factor-agents | Factors such as "own your context window", "launch/pause/resume with simple APIs", "contact humans with tool calls", "make your agent a stateless reducer" |

### 7.4 Sources to de-weight

| Source | Reach | Action |
|---|---|---|
| Mori X article, https://x.com/0xjmori/status/2131733742292963674 | 6 pages + glossary | Keep once (Patterns: graphs), label coined terms |
| relux.works Codex token burn | 6 pages, 7 links | Keep once (Tokens), tagged anecdotal |
| mindstudio.ai | 8 pages, 16 links | Replace with primary where one exists |
| baeseokjae, softwareseni cost stories | 5 and 3 pages | Keep at most one, tagged anecdotal |
| Archcore summary of Böckeler | 2 pages | Replace with martinfowler.com |
| ByteByteGo / Lenny's on Stripe | 8 links | Primary first (stripe.dev), these as secondary |
| Fortune / Noqta / memclaw on Karpathy | 9 links | Primary first (GitHub repo) |
| futureagi, developersdigest, agentconn, explainx, aibuilderclub, launchmyopenclaw, morphllm | 8 to 9 links each | Audit each claim; relink or tag anecdotal |

### 7.5 Method sources for the restructure itself

- Diátaxis, a framework for documentation types: https://diataxis.fr/ (start: https://diataxis.fr/start-here/); Canonical's adoption write-up: https://ubuntu.com/blog/diataxis-a-new-foundation-for-canonical-documentation
- ROT content audits (redundant, outdated, trivial): Smashing Magazine, https://www.smashingmagazine.com/2015/06/dealing-with-redundant-out-of-date-trivial-rot-content/
- Google's open-source docs audit inventory template: https://github.com/google/opendocs/blob/main/audit/inventory.md

(The method links were found by search and not opened for this note.)

---

## 8. Prompts for the editor

Copy-paste prompts for an editing agent (or a human editor). Each assumes the agent has read `AGENTS.md`, `brand/STYLEGUIDE.md` §7 and this file.

### 8.1 Shared preamble (put in front of every prompt)

```text
You are editing loop.fun, a field guide to loop engineering (content in content/guide/, MDX, Fumadocs).
Read AGENTS.md, brand/STYLEGUIDE.md section 7, and research/restructure-audit-2026-12.md first.
Rules: community voice (no "we/our"), no em dashes, no self-reference sections, every claim linked,
<Evidence /> on shaky claims, prefer original sources over summaries. Keep the page's spelling.
Before adding any fact, grep content/ for it; if it already has a home, link there instead.
When you move or merge a page, add a redirect (see issue #3) and fix every inbound link
(grep for the old path). Run `npm run build` and the icon check before committing.
In the PR description list: pages touched, words before/after, facts moved and their new home,
and the least certain claims.
```

### 8.2 Merge pages

```text
Merge <PAGE A> and <PAGE B> into <NEW PAGE PATH> titled "<TITLE>".
Goal: one page a reader can finish in under 8 minutes (~1,200 words max).
1. List every distinct claim in both pages with its source. Drop exact repeats.
2. For each claim that also appears elsewhere on the site (grep), keep it only if this page is
   its canonical home per research/canonical-facts.md; otherwise replace with a link.
3. Structure: one-paragraph answer first, then sections in sentence case, then "Sources".
4. Delete the old pages, update meta.json, add redirects, fix inbound links.
5. Report words before/after and anything you dropped that you think might matter.
```

### 8.3 Condense a page

```text
Condense <PAGE> from ~<N> to ~<M> words without losing any claim a reader would act on.
Cut, in this order: command walkthroughs and sign-up steps (link vendor docs instead),
retold stories that have a canonical home elsewhere (link), hedging and narration,
repeated examples. Keep: trade-offs, numbers with sources, evidence badges, the snapshot callout.
If the page rests on one source, say so in the first paragraph.
```

### 8.4 Write a new page

```text
Write <NEW PAGE> for the "<PART>" part of the guide.
Reader: <who>. Question it answers: "<question>".
Use only these sources plus what is already on the site (link the site's pages, don't retell):
<URLs>. For each claim decide the evidence level: vendor docs or papers = primary,
reporting = secondary, one person's numbers = anecdotal, disagreement = contested.
Leave out anything you cannot confirm from a source you opened. Do not narrate what you
couldn't confirm. Open with a dated snapshot callout if the topic is market- or product-specific.
Length: 800 to 1,400 words. Add new sources to sources.mdx in the matching section.
```

### 8.5 Deduplication sweep for one fact

```text
Fact: "<FACT>" (canonical home: <PAGE>#<anchor>).
grep -rn for its distinctive words and source URL across content/.
On the canonical page, make sure the full telling, number, date and source are correct and current.
On every other page, replace the retelling with at most one sentence plus a link to the canonical
anchor. Don't change surrounding argument. List the pages you changed.
```

### 8.6 Source upgrade

```text
For each link in <PAGE> to a summary, newsletter, aggregator or mirror, find the original
(author's post, repo, paper, vendor docs). Open it. If it supports the claim, link it first and
keep the summary only if it adds something. If it contradicts the claim, fix the claim.
If no original exists, keep the link and tag the claim <Evidence level="secondary|anecdotal" />.
```

---

## 9. Suggested order

1. **Hygiene (one PR each, small):** style violations, dangling reference, Böckeler and other original-source upgrades, description lengths. Issues #1, #2, #6, #15.
2. **Skeleton:** new sidebar groups and names, redirects, start page with reading paths. No content moves beyond `meta.json`. Issues #3, #4.
3. **Canonical facts:** write the registry, then run the dedupe sweep fact by fact. Issue #5.
4. **Merges, part by part:** Why loop (#7, #8, #10), Repos and code (#12), Running factories (#13), What's open (#16, #17).
5. **New pages:** What to loop (#9), Tokens and plans (#14a), Local inference (#14b), Shipping (#14c), Stories case files (#11).
6. **Freshness:** `lastReviewed`/`status` fields and the overdue script (#18). Home page simplification (#19).

Doing the skeleton before the merges means each later PR moves pages into a structure that already exists, and readers never see a half-old, half-new sidebar for long.
