# Agent clouds: running a fleet economically (Dec 2026)

Working notes for a new page under `content/guide/hosts/`: how to run a **fleet** of agents (3 to 100) cheaply and with little ops on hosting products built *specifically* for agents.

## Scope

- 5 to 10 vendors with a **dedicated agent-hosting product** (not just generic VMs): candidates are Modal, DigitalOcean, Cloudflare (Agents SDK on Durable Objects), MyClaw, Fly.io Sprites, E2B, Blaxel, Daytona, Vercel Sandbox, AWS Bedrock AgentCore, Claude Managed Agents.
- For each: the **narrative** (what the vendor says an agent is), billing meter, idle behaviour, what survives sleep, limits.
- A feature matrix.
- Sample cost for 3, 5, 10, 20, 50 and 100 agents on a common metric (an "agent-month" at a stated duty cycle), not fully autonomous always-on boxes.

## Status

- [ ] Vendor research (pricing pages, docs), dated December 2026
- [ ] Cost model and worked numbers
- [ ] Page draft, sidebar entry, sources
- [ ] Build and visual check
