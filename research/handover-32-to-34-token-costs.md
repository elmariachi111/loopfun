# Handover from #32 (hosting) to #34 (tokens, plans and cost)

Token-cost passages removed from the hosting pages in issue #32, verbatim, with their sources. #34 decides what to publish and where. The compute side of each sum stays on [`hosts/fleet-economics`](../content/guide/hosts/fleet-economics.mdx).

## From `hosts/costs`

### The waiting loop's token row

Assumptions, from the page: a standing goal on a 1 vCPU, 2 GB machine that wakes 48 times a day (every 30 minutes, OpenClaw's default heartbeat) and is busy for 90 seconds each time.

| | Compute per month |
|---|---|
| Tokens: 1,440 wakes, each re-reading about 40k tokens of instructions, memory and tool definitions at $3 per million, plus about 2k output tokens at $15 per million | **about $215**, on any host |

The same table put compute at about $60 a month always on and about $3 hibernating.

### The working loop's token row

| Tokens | Far larger, and set by the model and the task, not the host |

### Accordions

**For one agent, hibernation is a rounding error.** In the waiting-loop example, hibernation saves about $57 a month on a bill of about $275. Tokens dominate, which matches Anthropic's own hosting guidance that containers cost around 5 cents an hour and tokens usually dwarf that ([Agent SDK hosting](https://code.claude.com/docs/en/agent-sdk/hosting)). A small always-on VM or a machine at home is a perfectly good choice for one personal agent.

**The prompt cache cares about how long you sleep.** Providers cache long prompt prefixes for minutes to an hour. If your agent sleeps longer than the cache lasts, every wake pays full price to re-read its instructions and memory. In the example above, that is most of the token bill. Choosing a wake interval shorter than the cache lifetime, or a longer-lived cache, can matter more than which host you pick. Better still, wake on events and skip the model call when a cheap check finds nothing to do ([Cost levers](/guide/shortcomings/cost#levers-that-help)).

### Where it doesn't (the token-related lines)

- **A single personal agent**, where compute is noise next to tokens.
- **Polling every minute**: resume overhead and cold prompt caches cancel out the savings. Push events instead.

## From `hosts/fleet-economics`

### Opening paragraph

This page compares eight of them. The short version: **how a vendor meters an agent matters more than its hourly rate**, a fixed plan fee dominates small fleets, and on the usage-metered hosts **tokens cost roughly 10 to 30 times more than the compute** at every fleet size. That last point is why the most interesting products are starting to bundle inference.

### The token row of the fleet table

| Agents | 3 | 5 | 10 | 20 | 50 | 100 |
|---|---|---|---|---|---|---|
| **Tokens, for comparison** ³ | **$324** | **$540** | **$1,080** | **$2,160** | **$5,400** | **$10,800** |

- ³ A light load of 500k input and 20k output tokens per active hour at $3 and $15 per million, uncached. Prompt caching can cut this by half or more ([Cost](/guide/shortcomings/cost)). It is still the biggest line on every row.

(Compute for the same fleet at 100 agents ranges from about $43 to $1,144 a month; see the updated table on the page.)

### "Tokens are the bill. Compute is the rounding."

At 100 agents the spread between the cheapest and the dearest usage-metered host is about $1,100 a month. The token line for the same fleet is about $10,800. Picking the best host saves **10% of the bill**; halving tokens per wake saves 50%. This is why the most aggressive pricing story on the page is DigitalOcean's: it bundles DO-hosted open models, quoting about $0.78 per million tokens blended for GLM 5.3 in its own estimates ([Agent Droplets](https://digitalocean.com/blog/introducing-agent-droplets)). A cheaper model on a mostly idle fleet moves the total far more than any meter. <Evidence level="anecdotal" />

### From "Picking one"

| Price-sensitive at 50+ agents | Whichever host lets you put the **cheapest adequate model** behind it ([Model choice](/guide/shortcomings/model-choice)) |

## From `hosts/operations`

Stays on the page in short form; the pointer to the caching passage is what moves.

- **Prompt-cache hit rate per wake**, if your provider reports it. See [Costs](/guide/hosts/costs).

## From `hosts/harnesses`

| [**Claude Code**](/guide/environments/claude-code) and the Agent SDK | `claude -p`, `/goal`, session resume | E2B `claude` template, Docker Sandboxes, Vercel and Morph guides, Agent SDK hosting guide (Modal, E2B, Vercel, Daytona and others) | **Yes.** Sessions and goals resume from disk. Anthropic's hosting guide notes that tokens, not containers, dominate the bill ([hosting](https://code.claude.com/docs/en/agent-sdk/hosting)). |

## Checked on 25 December 2026

- Agent SDK hosting guide (https://code.claude.com/docs/en/agent-sdk/hosting): "Anthropic token cost typically dominates container infrastructure cost by an order of magnitude or more. A minimally provisioned container runs roughly $0.05 per hour, while a single long agent session can spend dollars in tokens."
- DigitalOcean's blended GLM 5.3 figure (https://digitalocean.com/blog/introducing-agent-droplets) is $0.7766 per 1M tokens, given as an estimate, not a price.
- Not re-checked: the $3 and $15 per million token rates and the 40k-token wake, which are assumptions from the page.
