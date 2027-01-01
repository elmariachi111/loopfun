# Agent clouds: running a fleet economically (Dec 2026)

Working notes for a new page under `content/guide/hosts/`: how to run a **fleet** of agents (3 to 100) cheaply and with little ops on hosting products built *specifically* for agents.

## Scope

- 5 to 10 vendors with a **dedicated agent-hosting product** (not just generic VMs): candidates are Modal, DigitalOcean, Cloudflare (Agents SDK on Durable Objects), MyClaw, Fly.io Sprites, E2B, Blaxel, Daytona, Vercel Sandbox, AWS Bedrock AgentCore, Claude Managed Agents.
- For each: the **narrative** (what the vendor says an agent is), billing meter, idle behaviour, what survives sleep, limits.
- A feature matrix.
- Sample cost for 3, 5, 10, 20, 50 and 100 agents on a common metric (an "agent-month" at a stated duty cycle), not fully autonomous always-on boxes.

## Status

Published as `content/guide/hosts/fleet-economics.mdx` (merged with the old costs page in #32). The cost model is `research/agent-clouds-fleet-model.py` (rerun it when rates change).

## Update, 25 December 2026

Rates were re-read for issue #32 and the model script updated: Sprites now run on Fly.io's own plans (Hero is no longer sold), Cloudflare rounds Durable Object duration up to the next million GB-s, and MyClaw runs several harnesses. The rest of the table below is unchanged. Vendor detail and corrections: `hosting-vendor-detail-2026-12.md`.

## Rates used (read 2026-12-01, vendor pages unless noted)

| Vendor | Rates | Meter | Fees and allowances |
|---|---|---|---|
| Cloudflare DO | $12.50/M GB-s, 128 MB fixed; $0.15/M requests | wall-clock while awake, free when hibernated | $5 Workers Paid, 400k GB-s and 1M requests included |
| Cloudflare Containers | $0.000020/vCPU-s, $0.0000025/GiB-s, $0.00000007/GB-s disk | active CPU; provisioned memory/disk; per 10 ms | 375 vCPU-min, 25 GiB-h, 200 GB-h included |
| Modal Sandboxes | $0.00003942/core-s (core = 2 vCPU), $0.00000667/GiB-s | max(request, used), 3x list | Starter $0 + $30 credit, 250 concurrent; Team $250 + $100 |
| DigitalOcean Harness Runtime | $0.044/vCPU-h, $0.0095/GB-h, $0.05/GiB-mo snapshots | actual CPU, allocated memory | none; Agent Droplets $50/$200 = 15/20% discount |
| MyClaw | Pro $20/mo ($17 yearly) 4 vCPU/8 GB; Max $40; ULTRA $200 | flat | llms.txt lists Lite $19/Pro $39/Max $79 instead [C] |
| Fly Sprites | $0.0385/CPU-h, $0.021875/GB-h, hot $0.000683/GB-h, cold $0.000027/GB-h | actual use while running | Free $5/mo; Hero $100 (1,200 CPU-h, 4,800 GB-h, 150 GB) [DO quotes 2x these rates: C] |
| E2B | $0.000014/vCPU-s, $0.0000045/GiB-s, disk free | provisioned | Hobby $0 (one-time $100, 1 h, 10 concurrent); Pro $150 (24 h, 100) |
| AgentCore Runtime v2 (Arm) | $0.1276/vCPU-h, $0.0169/GB-h | consumption; CPU free in I/O wait; memory reclaimed after 120 s idle | none; 8 h sessions, 15 min idle timeout default |
| Claude Managed Agents | $0.08/running session-hour | running only; idle free; no container fee | none; beta |

## Least certain

- MyClaw plan lineup (two conflicting pages) and what "credits" buy.
- Sprites rates (Fly's own page vs DigitalOcean's comparison quoting double).
- AgentCore: DigitalOcean's September comparison quotes older rates ($0.0895/vCPU-h); we used the current v2 table.
- DigitalOcean's Agent Droplet plan mechanics (allowance vs discount) are worded ambiguously.
- The reference agent (0.5 vCPU and 2 GB actually used while active) is our assumption.
