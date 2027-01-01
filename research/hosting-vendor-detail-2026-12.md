# Hosting: vendor detail (removed from the guide, December 2026)

The four pages `hosts/index`, `hosts/firecracker`, `hosts/custom-stacks` and `hosts/gvisor-and-kubernetes`, and the vendor accordions of `hosts/fleet-economics`, were merged in issue #32. This file keeps the sign-up steps, SDK names and per-vendor detail the merged pages dropped. The text under "As published" is from November and early December 2026 and is **not** maintained: check the corrections first.

## Corrections found on 25 December 2026 (vendor docs opened that day)

| Vendor | Published text says | Vendor docs now say | Source |
|---|---|---|---|
| Fly.io Sprites | One lifecycle: warm (memory kept), then cold (memory lost) | True for Sprites 1 (legacy). New organisations start on **Sprites 2**: suspended after 30 s idle with memory; warm-stopped or cold (disk only) if it can't be suspended (over 16 GB of memory, ephemeral disk, some network policies). Idle timeout 10 s to 24 h, always-on mode, forking from checkpoints, automations on a cron. One region (iad), not yet under the SOC 2 report or EU terms | https://docs.fly.io/sprites/concepts/lifecycle, https://docs.fly.io/sprites/sprites-2/overview |
| Fly.io Sprites | Hero plan ($100) and other Sprites plans | No longer sold. Sprites run on Fly.io plans: Free ($5 of usage a month with a card, 3 Sprites), Developer (no fee, 100 running), Team ($250 with $150 of usage, 2,500 running). When the Free plan's $5 runs out, the organisation moves to Developer and the whole month is billed | https://fly.io/pricing, https://docs.fly.io/about/free-plan |
| Fly.io Sprites | Keep awake with "tasks" | `sprite-env tasks` on Sprites 1; keep-awake leases (up to an hour, renewable) on Sprites 2 | https://docs.fly.io/sprites/keeping-sprites-running |
| Modal | gVisor by default, VM on request; memory snapshots experimental | Runs gVisor containers or microVMs; recommends the VM runtime for memory snapshots (alpha, 7 days from creation, can't be extended). Filesystem and directory snapshots 30 days by default, configurable or no expiry | https://modal.com/docs/guide/sandbox-snapshots |
| Blaxel | "Lowest tiers enforce a TTL"; standby after 5 or 15 s | Tier 0 up to 7 days, tier 1 up to 30 days, no limit above. Standby after about 15 s. An idle TTL counts from the last wake, so a sandbox that stays busy for longer than it is deleted mid-run | https://docs.blaxel.ai/Sandboxes/Expiration, https://docs.blaxel.ai/Sandboxes/Overview |
| Unikraft Cloud | No public rates; no host keeps connections through a pause | Plans at $0, $39 and $199 a month by running and standby instances. The `idle` scale-to-zero policy keeps inbound TCP connections established while the instance is in standby | https://unikraft.com/pricing, https://unikraft.com/docs/features/scale-to-zero |
| Cloudflare Sandbox | Sleeps after 10 minutes; R2 backups kept 3 days | That is Sandbox SDK 0.x. New applications use container snapshots (public beta, disk only, expire 30 days after creation or last restore) and an inactivity timeout you set, up to 6 hours | https://developers.cloudflare.com/sandbox/concepts/lifetime/ |
| Cloudflare Agents | 1 GB of state per agent | 10 GB on Workers Paid. Duration beyond the allowance is rounded up to the next million GB-s | https://developers.cloudflare.com/agents/platform/limits/, https://developers.cloudflare.com/durable-objects/platform/pricing/ |
| Docker cloud sandboxes | Expire after one hour | One hour is the default deadline on pay-as-you-go; `--ttl none` removes it, and `--on-timeout stop` keeps the state | https://docs.docker.com/sandboxes-cli/cloud/lifetimes/ |
| DigitalOcean Harness Runtime | Auto-pauses when there are no outgoing LLM or tool calls | Default idle timeout is 15 minutes, configurable. Up to 100 sessions at once per team. 744 active hours a month per session | https://docs.digitalocean.com/products/managed-agents/agent-harness-runtime/details/limits/ |
| AWS AgentCore | Session storage in preview | Still in preview; data is reset after 14 days without an invocation, or on a runtime version update | https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-persistent-filesystems.html |
| MyClaw | Managed OpenClaw; `llms.txt` lists other plans | Runs OpenClaw, Hermes Agent, Pi, Claude Code, Codex or DeepSeek Harness. Pro $20, Max $40, ULTRA $200 a month; `llms.txt` no longer lists prices | https://myclaw.ai/pricing, https://myclaw.ai/llms.txt |
| Agent Substrate | Snapshots an agent when it goes idle | Never suspends on its own: your application (or kagent) calls the suspend API. Isolation is gVisor or Cloud Hypervisor | https://docs.cloud.google.com/kubernetes-engine/ai-ml/about-agent-substrate |

Unchanged when checked the same day: E2B limits and rates, Vercel Sandbox limits and rates, Daytona lifecycle defaults, Morph rates, Modal rates, AgentCore rates and caps, Claude Managed Agents rate, DigitalOcean rates, Cloudflare rates.

## As published: Firecracker hosts

**Firecracker** is the open-source microVM technology AWS built for Lambda. For you as a user, the only things that matter are that each agent gets **its own kernel** (much stronger isolation than a container), the machine **starts in well under a second**, and the platform can **pause and snapshot it**. That makes it the default choice for agent hosts. The four hosts on this page all state that they run on Firecracker, but they use the pause button very differently.

### At a glance

| | [Fly.io Sprites](#flyio-sprites) | [E2B](#e2b) | [Blaxel](#blaxel) | [Vercel Sandbox](#vercel-sandbox) |
|---|---|---|---|---|
| **Feels like** | A personal Linux computer per agent | A programmable sandbox you pause and resume | A sandbox that's always in standby | A disposable box that remembers its disk |
| **Goes to sleep** | About 30 s after the last activity | When the timeout you set runs out (if set to pause) | Seconds after the last connection | When stopped or timed out (default 5 min) |
| **Memory on wake** | Kept after a short nap, lost after a long sleep | Kept | Kept | Not kept (disk only) |
| **Wakes on** | HTTP request to its URL, a command | SDK call, or traffic to a port URL with auto-resume | Reconnecting | Next call or command |
| **Sleeping machine kept** | Until you destroy it | Indefinitely | 7–60 days is typical; TTL on low tiers | Snapshots expire 30 days after last use |
| **Runtime cap** | None stated | 1 h (Hobby) / 24 h (Pro) without a pause | Hours | 45 min (Hobby) / 24 h (Pro) per session |
| **Harness ready-made** | Common toolchains; install the agent yourself | `claude` and `codex` templates, guides for many more | Skills and MCP for coding agents | Claude Agent SDK guide |

Sources for this table are linked in each section below. Treat the numbers as of November 2026.

### Fly.io Sprites

Launched in January 2026, Sprites are Fly.io's take on "a computer for your agent": a persistent Linux machine with 100 GB of disk and a public URL that sleeps whenever nothing is happening ([Fly.io](https://fly.io/sprites), [DevClass](https://www.devclass.com/ai-ml/2026/01/13/flyio-introduces-sprites-lightweight-persistent-vms-to-isolate-agentic-ai/4079557)).

<Steps>
<Step>

**Get in.** Sign up with a Fly.io account, install the `sprite` CLI and run `sprite login`. For CI or another agent, create an org token (`sprite org auth`). SDKs exist for JavaScript (`@fly/sprites`), Python, Go and Elixir, plus a REST API ([quickstart](https://docs.fly.io/sprites/quickstart), [CLI reference](https://docs.fly.io/sprites/cli/commands)).

</Step>
<Step>

**Make a machine.** `sprite create my-agent`, then `sprite console` for a shell. It comes with Node.js, Python, Go and Git. You install Claude Code, Codex, Hermes or any other harness the usual way.

</Step>
<Step>

**Keep the agent alive across wakes.** Register the harness as a **service** (`sprite-env services create …`). Services start at boot and come back after a cold wake, so the agent is always there when a request arrives. While the agent works, it holds a **task** (renewable, up to an hour at a time) so the machine doesn't fall asleep mid-run. When the task expires, the Sprite is free to sleep ([services](https://docs.fly.io/sprites/concepts/services), [keeping Sprites running](https://docs.fly.io/sprites/keeping-sprites-running)).

</Step>
<Step>

**Let the world reach it.** Every Sprite has an HTTPS URL. It's private by default, and you can make it public for webhooks (`sprite url update --auth public`). Traffic goes to port 8080. Fly's docs warn to "treat every HTTP service as potentially internet-facing".

</Step>
</Steps>

**How it sleeps.** About 30 seconds after the last command, output or connection, the Sprite goes **warm**: suspended with its memory, not billed for compute, back in 100 to 500 ms "mid-thought". After a longer idle it goes **cold**: memory is dropped, and the next wake takes 1 to 2 s and starts services fresh. Files, installed packages and git repos always survive. Open TCP connections never do ([lifecycle](https://docs.fly.io/sprites/concepts/lifecycle)). <Evidence level="primary" />

**Checkpoints** are a separate feature: a snapshot of the disk in about a second, which you can restore if the agent wrecks its environment. They don't capture memory, and Fly is blunt that they "are not version control", so keep code in git ([checkpoints](https://docs.fly.io/sprites/concepts/checkpoints)).

**Cost.** $0.0385 per CPU-hour and $0.021875 per GB-hour of memory while active. Disk is $0.50 per GB-month hot and $0.02 cold. Fly's own example puts a 4-hour Claude Code session at $0.23. A $100/month plan includes 1,200 CPU-hours. Some Fly pages list double these rates, and the free trial differs between pages, so check before you budget ([pricing](https://fly.io/sprites)). <Evidence level="contested" />

**Good for:** one long-lived agent per person, project or customer that should feel like "its own computer". **Watch out for:** a forgotten task heartbeat keeps the machine (and the bill) awake, and anything you started by hand in a shell is gone after a cold wake.

### E2B

E2B started as a code-execution sandbox for AI apps and has become one of the most widely used agent hosts. It is the most explicit about pausing: you decide when a sandbox pauses, it keeps **memory and running processes**, and a paused sandbox is **kept indefinitely** ([persistence](https://docs.e2b.dev/sandbox/persistence)). <Evidence level="primary" />

<Steps>
<Step>

**Get in.** Sign up at the E2B console, create an API key (`E2B_API_KEY`) and install the SDK (`npm install e2b` or `pip install e2b`). The Hobby tier needs no credit card ([API key](https://docs.e2b.dev/api-key), [pricing](https://e2b.dev/pricing)).

</Step>
<Step>

**Start from a template.** E2B ships ready-made **`claude`** and **`codex`** templates with the CLIs installed (`e2b sbx create claude`), and its agent docs cover OpenCode, Gemini CLI, Amp, Droid, Kimi, Kiro, Hermes, Copilot CLI and others. For your own setup, define a template in code with your harness and its config baked in ([Claude Code](https://docs.e2b.dev/agents/claude-code), [Codex](https://docs.e2b.dev/agents/codex), [templates](https://docs.e2b.dev/template/quickstart)).

</Step>
<Step>

**Run the harness headless.** The docs drive the agent through its headless mode (`claude -p …`, `codex exec …`) as a sandbox command with no timeout, and resume the same conversation later by session or thread ID. An MCP gateway gives the agent access to many external tools.

</Step>
<Step>

**Turn on auto-pause.** Set the sandbox's timeout behaviour to *pause* instead of *kill*, and enable **auto-resume** so that the next SDK call or request to one of its port URLs wakes it. Keep the sandbox ID somewhere durable so your scheduler can reconnect ([auto-resume](https://docs.e2b.dev/sandbox/auto-resume)).

</Step>
</Steps>

**How it sleeps.** Pausing takes about 4 seconds per GiB of RAM, and resuming about a second. Paused sandboxes don't bill compute and don't count against concurrency. Clients disconnect and must reconnect after resume. There is also a cheaper *filesystem-only* pause that reboots on resume.

**Caps.** A sandbox may run continuously for at most 1 hour on Hobby and 24 hours on Pro. Pausing and resuming resets the clock, which suits a waiting loop but can cut off a long working loop ([sandbox docs](https://docs.e2b.dev/sandbox)).

**Cost.** $0.000014 per vCPU-second and $0.0000045 per GiB-second while running, so about $0.17 an hour for 2 vCPU and 4 GiB. Pro is $150/month plus usage. Hobby includes one-time credits ([pricing](https://e2b.dev/pricing)).

**Ports and webhooks.** Every port gets a public URL (`<port>-<sandbox-id>.e2b.app`) that is reachable by anyone who knows it unless you restrict it with an access token ([public URLs](https://docs.e2b.dev/network/public-url)).

**Good for:** programmatic fleets, where your own code decides when each agent runs and pauses. **Watch out for:** the public-by-default port URLs, and the runtime cap on long working loops.

### Blaxel

Blaxel bills itself as a "perpetual sandbox": a Firecracker microVM that drops into **standby** within seconds of the last connection and resumes in **under 25 ms**, "even after weeks", with memory, processes and files intact ([docs](https://docs.blaxel.ai/), [perpetual sandbox](https://blaxel.ai/blog/perpetual-sandbox)). <Evidence level="anecdotal" /> The resume time is the vendor's own figure. Its pages disagree on whether standby starts after 5 or 15 seconds.

- **Get in:** sign up at app.blaxel.ai and install the `bl` CLI. `bl setup` also installs Blaxel skills and an MCP server into Claude Code, Codex, Cursor and others, so your coding agent can create and drive sandboxes itself. SDKs exist for TypeScript, Python and Go ([CLI](https://docs.blaxel.ai/cli-reference/introduction)).
- **Make a machine:** create a sandbox from a Blaxel base image or your own image (`bl deploy`), then `bl connect sandbox <name>` for a terminal. Blaxel links a guide for connecting Claude Code to a sandbox.
- **Sleep and wake:** reconnecting wakes the sandbox. Long-lived WebSocket or TCP connections time out after 15 minutes of inactivity, and outbound connections (databases, Redis) need reconnect logic after standby ([best practices](https://docs.blaxel.ai/Sandboxes/best-practices)).
- **Retention:** the lowest quota tiers enforce a maximum TTL. From tier 2 up there is no default expiry, and Blaxel says most customers keep sandboxes in standby for 7 to 60 days. A separate **archive** mode keeps only the disk, for cheaper long-term storage.
- **Cost:** $0.0000115 per GB of RAM per second while active (about $0.08 an hour for 2 GB), nothing for compute in standby, and $0.20 per GB-month for snapshot storage ([pricing](https://blaxel.ai/pricing)).

**Good for:** many agents that each wake briefly and often, where resume latency matters. **Watch out for:** a young vendor whose numbers are mostly self-reported.

### Vercel Sandbox

Vercel Sandbox (GA January 2026) runs each sandbox in a Firecracker microVM. It is the most "serverless" of the four: a sandbox is **persistent by default**, but what persists is the **disk**. When it stops, Vercel snapshots the filesystem automatically, and the next session starts from that snapshot ([docs](https://vercel.com/docs/sandbox), [persistent sandboxes](https://vercel.com/docs/sandbox/concepts/persistent-sandboxes)). <Evidence level="primary" />

- **Get in:** any Vercel account. Authenticate from a linked project or with an access token. Use the `@vercel/sandbox` SDK, the Python package or the `sandbox` CLI.
- **Put a harness on it:** Vercel's guide installs Claude Code and the Claude Agent SDK into a sandbox ([guide](https://vercel.com/kb/guide/using-vercel-sandbox-claude-agent-sdk)). Pair it with Vercel's **Workflow** kit when the loop itself should survive restarts, with durable steps, sleeps and retries outside the sandbox.
- **Sleep and wake:** sessions time out after 5 minutes by default, up to 45 minutes on Hobby and 24 hours on Pro. The limit resets on each resume, so a sandbox can live indefinitely as a series of sessions. Running processes don't survive a stop, so the harness must restart from its files.
- **Retention:** snapshots expire 30 days after last use by default and are tied to a region ([snapshots](https://vercel.com/docs/sandbox/concepts/snapshots)).
- **Cost:** CPU is billed only while it's actually busy ($0.128 per Active CPU hour in iad1), plus $0.0212 per GB-hour of provisioned memory. Vercel's example: a 1 vCPU, 2 GB sandbox busy all day costs about $4 ([pricing](https://vercel.com/docs/sandbox/pricing)).

**Good for:** teams already on Vercel, agents whose state lives in files and git, and bursty work that waits on model responses (I/O wait doesn't bill CPU). **Watch out for:** anything that must stay resident in memory between wakes.

### Further reading

- [AI agent sandboxes compared: 15 providers](https://upstash.com/blog/ai-agent-sandbox-providers-compared-2026) (Upstash, a vendor in the space)
- [Your AI coding agent needs more than a sandbox](https://fly.io/learn/sprites-for-ai-agents/) (Fly.io)
- [CPU-hour vs wall-clock pricing for sandboxes](https://upstash.com/blog/ai-sandbox-pricing-active-cpu-vs-wall-clock)

## As published: custom VM stacks

The hosts on this page either don't say which hypervisor they use or have built a substantial layer of their own on top of it. What you get from that layer is two things the [Firecracker hosts](/guide/hosts/firecracker) mostly don't offer: **branching** (clone a running machine, memory included, into many copies) and **extreme density** (thousands of mostly sleeping agents on one server).

### At a glance

| | [Morph Cloud](#morph-cloud) | [Unikraft Cloud](#unikraft-cloud) | [Daytona](#daytona) |
|---|---|---|---|
| **Underlying tech (as stated)** | "MorphVM" with its own snapshot stack, Infinibranch. Hypervisor not named | Its own microVM platform. The default `micro` instances run on Firecracker, `full` ones on QEMU | Containers by default, full VMs as an option |
| **Sleep** | Pause on demand, or auto-sleep on devboxes | Scale to zero after a cooldown (1 s by default) | Auto-stop after 15 min (containers), auto-pause after 60 min (VMs) |
| **Memory on wake** | Kept | Kept in *stateful* mode | Kept on VM pause only |
| **Wakes on** | HTTP to an exposed service, SSH or `exec`, if enabled | The next connection | `start()` / API |
| **Signature feature** | Branch one running VM into N copies | Thousands of instances per server, millisecond wake | Familiar dev-environment model |

### Morph Cloud

Morph's pitch is **"git for compute"**: snapshot a running VM, then start any number of copies from that snapshot with memory and processes intact. The vendor claims snapshot, branch and restore in under 250 ms ([developers](https://cloud.morph.so/docs/developers)). <Evidence level="anecdotal" />

- **Get in:** create a free account at cloud.morph.so, make an API key (`MORPH_API_KEY`) and install the `morphcloud` Python package (which includes the CLI) or the TypeScript SDK.
- **Two ways to use it.** **Devboxes** are ready-made development machines started from templates, with auto-sleep and TTL policies you can switch off to make one behave like a persistent server. **Instances** are the lower-level primitive: build a snapshot from a base image, start instances from it, pause, resume and branch them.
- **Waking a paused machine:** turn on **wake-on-HTTP** (requests to an exposed service URL wake it) and/or **wake-on-SSH** (which also covers `exec` calls from the SDK or CLI). Without these, a paused instance stays paused until you resume it ([wake-on](https://cloud.morph.so/docs/documentation/instances/wake-on), [pause and resume](https://cloud.morph.so/docs/documentation/instances/pause-resume)).
- **Harnesses:** Morph has a guide for running Claude Code on a devbox in tmux ([guide](https://cloud.morph.so/docs/examples/claude-code)). It recommends scoped "agent tokens" instead of handing the session your main API key. Its sample setup also writes the Anthropic key into `~/.bashrc`, which you shouldn't copy (see [Operations](/guide/hosts/operations#secrets)).
- **Cost:** billed in "MCUs", where one MCU is 1 vCPU-hour plus 4 GB RAM-hours plus 16 GB disk-hours, at $0.05 each. A paused VM bills only for its snapshot; Morph's example puts a snapshot of an 8 vCPU / 8 GB VM at $0.12 a month ([pricing](https://cloud.morph.so/pricing)).

**Where it shines for loops:** [maker/checker](/guide/patterns/maker-checker) and best-of-N patterns. Bring one environment to the interesting point (repo cloned, dependencies installed, tests half-run), then branch it so five agents try five fixes from the same state ([branching](https://cloud.morph.so/docs/documentation/instances/branch)).

### Unikraft Cloud

Unikraft comes from unikernel research and sells **density and speed**: instances that drop to zero resources when idle and wake on the next connection. The vendor claims about 10 ms for a stateful wake and "100K+" scale-to-zero instances per server ([Unikraft AI](https://unikraft.com/ai), [blog](https://unikraft.com/blog/ai-sandboxes-at-scale)). <Evidence level="anecdotal" />

- **Get in:** create an account at console.unikraft.cloud, install the `unikraft` CLI (Homebrew, a shell installer or apt/rpm) and run `unikraft login`. SDKs exist for JavaScript, Python and Go.
- **Run something:** `unikraft run` deploys an OCI image (for example one you built from a Dockerfile with your harness inside) to a region, with a public `*.unikraft.app` address.
- **Scale to zero:** pick a policy per instance. `on` puts it in standby when there have been no connections or requests for the cooldown period, and `idle` also does so when connections stay open but go quiet. In **stateful** mode the platform snapshots memory before standby and pages it back in on wake, so the first requests after a wake can be slower. An app can temporarily block scale-down while it's busy, the same idea as Sprites' tasks ([scale to zero](https://unikraft.com/docs/features/scale-to-zero)).
- **Templates and clones:** snapshot an instance as a template and clone it, skipping boot entirely. Useful for spinning up many identical agents.
- **Cost:** "active vCPU" pricing, but no public rates. GPUs and nested virtualisation are enterprise-only.

**Where it shines for loops:** large fleets of event-driven agents, such as one per user or per inbox, that sleep almost all the time. **Watch out for:** no ready-made harness guides yet, and pricing you have to ask for.

### Daytona

Daytona is the most conventional of the three: **development sandboxes** that run as containers by default, with full VMs available when you need memory snapshots ([sandboxes](https://www.daytona.io/docs/en/sandboxes), [isolation](https://www.daytona.io/docs/en/isolation)).

- **Get in:** sign up at app.daytona.io, create an API key (`DAYTONA_API_KEY`) and use the Python or TypeScript SDK.
- **Lifecycle defaults:** containers auto-stop after 15 minutes of inactivity (memory cleared, disk kept) and are archived to object storage after 7 days stopped. VMs auto-pause after 60 minutes with memory kept. Set auto-stop to 0 to run indefinitely ([persistence](https://www.daytona.io/docs/en/persistence)).
- **Snapshots:** "cold" snapshots (disk) on any sandbox, and "hot" snapshots with memory on VMs only. Snapshots survive deletion of the original sandbox, and you can fork a sandbox.
- **Preview URLs** expose ports with a token header, or publicly if you choose.
- **Harnesses:** Hermes Agent supports Daytona natively as a terminal backend, so Hermes can run its commands in a Daytona sandbox that hibernates when idle (see [Running a harness](/guide/hosts/harnesses)).

<Callout type="warn" title="Open source no more">
  Daytona's GitHub README says core development moved to a private codebase in June 2026, and the public repository was
  archived in October 2026. The old code remains available under its original license, but if self-hosting was a reason
  to choose Daytona, it no longer is ([GitHub](https://github.com/daytonaio/daytona)).
</Callout>

### Further reading

- [Morph Cloud docs](https://cloud.morph.so/docs/developers) and [AI Engineer talk on Infinibranch](https://ai.engineer/talks/the-infrastructure-for-the-singularity)
- [Unikraft Cloud docs](https://unikraft.com/docs)
- [Daytona docs](https://www.daytona.io/docs)

## As published: gVisor and Kubernetes

**gVisor** is Google's sandboxed kernel. It sits between a container and the host and can **checkpoint an entire container**, memory included. You'll meet it in two very different places: as the default isolation in **Modal**'s hosted sandboxes, and inside the new **Kubernetes projects for agents** that let you run your own hibernating fleet instead of renting one.

### Modal

Modal is a serverless platform for Python-heavy and GPU workloads. Its **Sandboxes** are containers your code creates on demand, isolated with gVisor by default, or in a VM with its own kernel if you ask for one ([guide](https://modal.com/docs/guide/sandbox)).

- **Get in:** sign up at modal.com and use the Python, JavaScript or Go SDK. A sandbox belongs to an `App`, which you can look up or create from outside Modal.
- **Lifetime:** 5 minutes by default, up to 24 hours. An idle timeout ends a sandbox after inactivity.
- **No pause button.** Ordinary sandboxes don't hibernate. You **persist** by snapshotting the filesystem (kept 30 days by default, or forever if you choose) and starting a new sandbox from that snapshot later. **Memory snapshots** exist but are experimental. They end the sandbox, expire after 7 days, need the same instance type to restore, and don't work with GPUs ([snapshots](https://modal.com/docs/guide/sandbox-snapshots)). <Evidence level="primary" />
- **Inbound traffic:** `modal.forward()` opens a tunnel to a random public URL. The docs point out that anyone with the URL can reach it ([tunnels](https://modal.com/docs/guide/tunnels)).
- **Cost:** sandboxes are billed at three times Modal's base rates, about $0.14 per core-hour and $0.024 per GiB-hour. The free Starter plan includes $30 of monthly credit ([pricing](https://modal.com/pricing)).
- **Harnesses:** Hermes Agent supports Modal natively as a terminal backend. A third-party guide notes that local state is lost when the container shuts down after a few minutes idle, unless you set up persistence ([Fast.io](https://fast.io/resources/hermes-agent-modal-serverless-gpu-deployment/)). <Evidence level="secondary" /> Anthropic's Agent SDK hosting guide also links a Modal demo ([hosting](https://code.claude.com/docs/en/agent-sdk/hosting)).

**Good for:** loops that sit next to GPU jobs or Python data pipelines, and short bursts where "restore from a disk snapshot" is good enough. **Not a good fit for** a resident agent that should wake with its memory intact.

### Running your own fleet on Kubernetes

If you already run Kubernetes, or you need hundreds of agents on infrastructure you control, three open-source projects now fit together. They are young (all from 2025 and 2026), and their APIs are still moving.

| Layer | Project | What it gives you |
|---|---|---|
| **Front end** | [kagent](https://kagent.dev/) (Solo.io, CNCF Sandbox) | Declare agents, models, tools and chat channels as Kubernetes resources. Runs whole harnesses such as **Hermes and OpenClaw**. |
| **Packing and hibernation** | [Agent Substrate](https://docs.cloud.google.com/kubernetes-engine/ai-ml/about-agent-substrate) (Google, open source) | Many agents on a small pool of pre-warmed workers. Idle agents are snapshotted (memory and files) to object storage and restored onto any free worker when a request arrives. |
| **Isolation primitive** | [Agent Sandbox](https://github.com/kubernetes-sigs/agent-sandbox) (kubernetes-sigs) | One isolated, stateful pod per agent (gVisor, Kata or another runtime), with warm pools, and suspend and resume on GKE. |

#### Agent Sandbox: one isolated pod per agent

A Kubernetes SIG Apps project that adds a `Sandbox` resource: a single, stable, isolated pod with a persistent identity, which is what an agent needs and a normal Deployment isn't. Install its controller on any cluster, choose a runtime class (gVisor or Kata), and optionally keep a **warm pool** so new agents start in about half a second instead of ten ([Kubernetes blog](https://kubernetes.io/blog/2026/03/20/running-agents-on-kubernetes-with-agent-sandbox), [docs](https://agent-sandbox.sigs.k8s.io/docs/)).

On **GKE**, Agent Sandbox has been generally available since May 2026 and can **suspend idle sandboxes and resume them in seconds** using GKE Pod Snapshots, which require gVisor ([Google Cloud blog](https://cloud.google.com/blog/products/containers-kubernetes/bringing-you-agent-sandbox-on-gke-and-agent-substrate)). The docs don't say whether Pod Snapshots themselves are out of preview. <Evidence level="contested" />

#### Agent Substrate: many agents, few pods

Announced at Google I/O in May 2026, Substrate is for the case where you have far more agents than you want to pay pods for. Each agent is an **actor**. When a request names a suspended actor, Substrate takes a warm **worker** from the pool, restores the actor's snapshot "in under a second", lets it run, and snapshots it again when it goes idle. Solo.io's demo packed about 250 stateful agent sessions onto 8 pods ([GKE docs](https://docs.cloud.google.com/kubernetes-engine/ai-ml/about-agent-substrate), [Solo.io](https://www.solo.io/topics/ai-infrastructure/how-google-agent-substrate-works)). <Evidence level="anecdotal" />

- **Where it runs:** Google supports GKE Standard clusters (version 1.37 or later). The open-source project also runs on a local kind cluster for development ([kagent example](https://kagent.dev/docs/kagent/concepts/agent-substrate/)).
- **What to plan for:** your application, or kagent, decides when an agent is suspended. Open connections to databases or MCP servers **don't survive**, so agents must reconnect. GPU workloads can't be snapshotted.

#### kagent: declare the agent, its model and its channels

kagent turns agents into Kubernetes resources and is moving its default runtime onto Substrate. The kagent team says it is "fully embrac[ing] Agent Substrate". The new API is still a proposal, with breaking changes expected ([blog](https://kagent.dev/blog/the-future-of-kagent)). <Evidence level="primary" />

What a setup looks like, conceptually:

<Steps>
<Step>

**A cluster with Substrate installed**, plus a worker pool and an object-storage bucket for snapshots.

</Step>
<Step>

**kagent installed**, with a `ModelConfig` that points at your model provider and a Kubernetes secret holding the API key.

</Step>
<Step>

**An `AgentHarness`** that names the harness (`backend: hermes` or `openclaw` today), the worker pool and model to use, and the **channels** it should listen on (Slack, Discord and Telegram are documented). kagent builds a snapshot of the harness once (about a minute the first time), and every chat then wakes the agent from that snapshot ([agent harness](https://kagent.dev/docs/kagent/0.x/concepts/agent-harness/)).

</Step>
<Step>

**Talk to it.** Harnesses are reached over ACP through a small shim inside the sandbox. kagent's own declarative agents are also exposed over **A2A** and as **MCP** servers, so other agents can call them as tools.

</Step>
</Steps>

For agents you write yourself rather than an existing harness, kagent has declarative agents (Google's ADK in Go or Python, with LangGraph and CrewAI integrations) and bring-your-own containers. A `SandboxAgent` runs one of these on Substrate.

<Callout type="warn" title="Handing an LLM your cluster">
  kagent started life as an agent framework for operating Kubernetes itself. Thoughtworks' Technology Radar advises
  introducing it "with care" because of the risk of giving LLMs operational capabilities
  ([Radar](https://www.thoughtworks.com/radar/languages-and-frameworks/kagent)). Keep the agents that run your loops in
  their own namespace, with no rights over the cluster they live in.
</Callout>

**Good for:** platform teams that want per-user or per-repo agents on their own infrastructure, with Kubernetes-native policy, identity and observability. **Not a good fit for** one person with one agent: the setup is a project in itself.

### Further reading

- [Unleashing autonomous AI agents: why Kubernetes needs a new standard for agent execution](https://opensource.googleblog.com/2025/11/unleashing-autonomous-ai-agents-why-kubernetes-needs-a-new-standard-for-agent-execution.html) (Google Open Source blog)
- [Agent Substrate: from pods to sandboxes](https://www.solo.io/resources/report/agent-substrate-from-pods-to-sandboxes) (Solo.io)
- [Your agents are idle, your Kubernetes bill isn't](https://www.doit.com/blog/your-agents-are-idle-your-kubernetes-bill-isnt) (DoiT)
- [KubeCon Europe 2026: AI agents go to production](https://www.codecentric.de/en/knowledge-hub/blog/kubecon-europe-2026-ai-agents-go-to-production) (codecentric)

## As published: the "also in this space" list

- **AWS Bedrock AgentCore Runtime** gives every agent session its own microVM, but sessions end after at most 8 hours and are not hibernated. It behaves more like a managed session service than a sleeping computer ([AWS docs](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html)). AWS originally built Firecracker for Lambda.
- **Azure Container Apps Sandboxes** (Hyper-V isolation, built-in suspend and resume, reported GA in September 2026) and **Foundry hosted agents** (microVM isolation) ([Azure Updates](https://mc.merill.net/message/AZ561262), [Foundry blog](https://devblogs.microsoft.com/foundry/introducing-the-new-hosted-agents-in-foundry-agent-service-secure-scalable-compute-built-for-agents)). <Evidence level="secondary" />
- **Cloudflare Sandbox** runs containers next to Durable Objects. It sleeps after 10 minutes by default but keeps no memory, and you restore the workspace from an R2 backup on wake ([docs](https://developers.cloudflare.com/sandbox/concepts/backup-restore/)). Cloudflare's real hibernation story is Durable Objects, which means writing your agent for that platform.
- **Northflank**, **CodeSandbox SDK**, **Runloop** and **Koyeb** also offer isolated, agent-oriented machines.

## As published: eight players and the feature matrix (1 December 2026)

| Narrative | What you rent | Vendors | What it costs you |
|---|---|---|---|
| **"A computer for your agent"** | A Linux box that sleeps when idle | Fly.io Sprites, E2B, Modal | Runs any harness unchanged. You build the fleet tooling yourself. |
| **"A runtime for agent sessions"** | A managed session: sandbox, lifecycle and tool access, billed while the agent works | DigitalOcean Managed Agents, AWS Bedrock AgentCore, Claude Managed Agents | Less to operate. Sessions have caps, and the goal must live outside them. |
| **"The agent is an object"** | An addressable actor with its own storage and alarms | Cloudflare Agents on Durable Objects | By far the cheapest idle, if you rewrite the agent for the platform. |
| **"An AI teammate, always on"** | A private, always-on instance of one harness for a flat fee | MyClaw (managed OpenClaw) | Nothing to operate, predictable bill, no scale-to-zero. |

<Accordion title="Cloudflare: Agents SDK on Durable Objects (plus Sandbox)">
**Narrative:** "each agent has a durable identity, local SQL storage, real-time connections, scheduled work, and recoverable execution", and "each agent is a Durable Object" ([Agents docs](https://developers.cloudflare.com/agents/)). Cloudflare says a platform can hold "tens of millions+" of concurrent agents ([limits](https://developers.cloudflare.com/agents/platform/limits/)). <Evidence level="primary" />

**Why it is cheap:** an object that is idle and eligible for hibernation **is not billed for duration** at all. Awake time is billed at $12.50 per million GB-seconds on a fixed 128 MB, with 400,000 GB-s a month included in the $5 Workers Paid plan ([pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/)). An agent busy 60 hours a month uses about 27,000 GB-s, so **the first dozen or so agents are free**.

**The catch:** your agent is TypeScript written for the platform, not Claude Code or Codex. To run a real CLI harness you add a **Sandbox** container (a microVM with its own kernel), billed per 10 ms with CPU on active use only, but which sleeps without its memory and restores its workspace from an R2 backup ([Containers pricing](https://developers.cloudflare.com/containers/pricing/), [backup and restore](https://developers.cloudflare.com/sandbox/concepts/backup-restore/)).
</Accordion>

<Accordion title="Modal: Sandboxes">
**Narrative:** "designed to give agents the computers they need at the scale, speed, and reliability they demand", with sub-second starts and "1M+ sandboxes in under a minute" ([product page](https://modal.com/products/sandboxes), vendor claims). The story is **elastic, disposable compute**: fan out thousands of short sandboxes for coding agents, evals or RL. <Evidence level="primary" />

**The meter:** per second, on the **greater of what you requested and what you used**, at three times Modal's normal list price: $0.1419 per physical core-hour (a core is 2 vCPU) and $0.024 per GiB-hour ([resources and pricing](https://modal.com/docs/guide/sandbox-resources)). Request little and let it burst, and you pay roughly for actual use. Request a fixed 2 vCPU and 4 GiB and you pay for it the whole time.

**For a standing fleet:** sandboxes live at most 24 hours, memory snapshots are experimental and expire after 7 days, and filesystem snapshots after 30 by default ([snapshots](https://modal.com/docs/guide/sandbox-snapshots)). The free Starter plan includes $30 of credit a month and 250 concurrent sandboxes ([pricing](https://modal.com/pricing)).
</Accordion>

<Accordion title="DigitalOcean: Managed Agents and Agent Droplets">
**Narrative:** the Droplet, again. "Fourteen years ago we put a virtual machine on the internet for $5 a month with everything included" ([Agent Droplets](https://digitalocean.com/blog/introducing-agent-droplets), Oct 2026). The pitch is **one bill instead of "six vendors, six invoices"**: compute, inference, memory and tool access from one provider. <Evidence level="primary" />

**What it is:** a **Harness Runtime** that runs each session in its own Firecracker microVM and auto-pauses it when there are "no outgoing LLM or tool calls", plus an **Action Gateway** that exposes tools over one managed MCP endpoint ([public preview](https://digitalocean.com/blog/managed-agents-public-preview), Sept 2026). It runs Claude Code, Codex CLI, OpenCode, Hermes and LangGraph, or your own OCI image.

**The meter:** $0.044 per vCPU-hour of **CPU actually consumed**, $0.0095 per GB-hour of memory allocated, $0.05 per GiB-month for snapshots ([Harness Runtime pricing](https://www.digitalocean.com/pricing/harness-runtime)). That is the lowest compute rate on this page. Agent Droplet plans ($50 or $200 a month) are a usage discount of 15 or 20%, not a machine. Public preview.
</Accordion>

<Accordion title="MyClaw: managed OpenClaw">
**Narrative:** "AI teammates that understand your goals, work with your tools, and help you get real work done" ([about](https://myclaw.ai/about)). MyClaw is managed hosting for [OpenClaw](/guide/environments/openclaw): an "isolated private instance" with "always-on uptime, automatic updates, daily backups", used through a web terminal and chat ([pricing](https://myclaw.ai/pricing)).

**The meter:** none. A **flat monthly fee per instance**. The live pricing page lists Pro at $20 a month ($17 billed yearly) for 4 vCPU, 8 GB and 4,000 credits, up to ULTRA at $200 for 16 vCPU and 32 GB. The site's own `llms.txt` lists a different lineup (Lite $19, Pro $39, Max $79) ([llms.txt](https://myclaw.ai/llms.txt)). <Evidence level="contested" /> MyClaw doesn't publish what a credit buys, whether model usage is included or bring-your-own-key, or which cloud runs the instances.
</Accordion>

<Accordion title="Fly.io: Sprites">
**Narrative:** a persistent computer per agent. "The bill goes to zero when nobody's home", and "a Sprite that exists but does nothing costs nothing beyond its storage" ([Sprites](https://fly.io/sprites)). Fly also leans into [YOLO mode](https://fly.io/sprites/yolo-mode): let the agent run without permission prompts, and roll back with a checkpoint.

**The meter:** the most literal on the page. **CPU time actually used** ($0.0385 per CPU-hour, measured from `cpu.stat`) and **memory actually used** ($0.021875 per GB-hour), only while the Sprite is running; then hot storage while awake and $0.02 per GB-month cold. The free plan includes $5 of usage a month; Hero ($100) includes 1,200 CPU-hours and 4,800 GB-hours. DigitalOcean's comparison quotes Sprites at about double these rates, so check which is current. <Evidence level="contested" />
</Accordion>

<Accordion title="E2B">
**Narrative:** sandbox infrastructure that you embed in your own agent product, with ready-made templates for Claude Code and Codex, and open-source infrastructure you can self-host ([E2B](https://e2b.dev), [Claude Code template](https://docs.e2b.dev/agents/claude-code)). Paused sandboxes keep their memory and have no expiry ([persistence](https://docs.e2b.dev/sandbox/persistence)).

**The meter:** per second for **provisioned** CPU and RAM, $0.0504 per vCPU-hour and $0.0162 per GiB-hour, disk free, nothing while paused ([pricing](https://e2b.dev/pricing)). Hobby is free with a one-time $100 credit, 10 concurrent sandboxes and a 1-hour session cap. Pro costs **$150 a month** before usage, for 100 concurrent and 24-hour sessions. <Evidence level="primary" />
</Accordion>

<Accordion title="AWS: Bedrock AgentCore Runtime">
**Narrative:** enterprise agents as **sessions**: "each user session runs in a dedicated microVM with isolated CPU, memory, and filesystem resources", which is destroyed and sanitised at the end ([docs](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html)). Any framework, any model, wrapped in IAM, VPC and CloudWatch.

**The meter:** per second, on consumption. "CPU scales to zero during I/O wait (waiting for LLM responses, tool / API calls…)" and Runtime v2 reclaims idle memory after 120 seconds. Rates are $0.1276 per vCPU-hour and $0.0169 per GB-hour on Arm ([pricing](https://aws.amazon.com/bedrock/agentcore/pricing/)). Gateway, Memory and Web Search are metered separately. Sessions end after **8 hours** on microVMs (14 days on EC2-backed instances), with a 15-minute idle timeout by default ([lifecycle](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-lifecycle-settings.html)). <Evidence level="primary" />
</Accordion>

<Accordion title="Anthropic: Claude Managed Agents">
**Narrative:** you don't rent a computer at all. Managed Agents "provides the harness and infrastructure for running Claude as an autonomous agent" ([overview](https://platform.claude.com/docs/en/managed-agents/overview)), with the session log, harness and sandbox split so a crash loses nothing ([engineering post](https://anthropic.com/engineering/managed-agents)).

**The meter:** **$0.08 per session-hour**, measured to the millisecond, only while the session is `running`. Time spent `idle` waiting for your next message or a tool confirmation is free, and there is no separate container fee ([pricing](https://platform.claude.com/docs/en/about-claude/pricing)). Tokens are billed at normal model rates, and it only runs Claude. Beta. <Evidence level="primary" />
</Accordion>
</Accordions>

### Feature matrix

| | What you get | Runs your CLI harness? | Billed on | While idle | Survives sleep | Hard limits | Plan fee | Bundled models / tools |
|---|---|---|---|---|---|---|---|---|
| **Cloudflare Agents (DO)** | Actor with SQLite, alarms, WebSockets | **No**, TS on the platform | Wall-clock while awake, fixed 128 MB | Free once hibernated | Storage, schedules (not memory) | 30 s CPU per request, 1 GB state | $5 Workers Paid | Workers AI, AI Gateway |
| **Cloudflare Sandbox** | microVM container next to a DO | Yes | Active CPU; provisioned memory and disk | Sleeps after `sleepAfter` (10 min default) | Disk via R2 backup | Fixed instance types up to 4 vCPU | $5 Workers Paid | As above |
| **Modal** | Sandbox (gVisor) | Yes | max(request, used), 3× list | Billed until `idle_timeout` or stop | Filesystem snapshot; memory in alpha | 24 h lifetime | $0 (Starter, $30 credit) or $250 | No |
| **DigitalOcean** | Harness runtime, Firecracker per session | Yes, several built in | **Actual CPU**; allocated memory | Auto-pauses, compute free | Workspace and history | Preview; prepaid balance | None (plans are discounts) | **Yes**: open models, MCP gateway |
| **MyClaw** | Always-on OpenClaw instance | OpenClaw only | Flat fee | Always on | Always on | Per-plan size | $17 to $200 | "Credits" (unclear) |
| **Fly.io Sprites** | Persistent Firecracker VM | Yes | **Actual CPU and memory** | Sleeps in seconds, compute free | Disk, checkpoints | 100 running on Hero | $0 or $100 / $2,000 | No |
| **E2B** | Firecracker sandbox | Yes, templates | Provisioned CPU and RAM | Paused, compute free | **Memory and disk**, no expiry | 1 h / 24 h sessions; 10 / 100 concurrent | $0 (Hobby) or **$150** | No |
| **AWS AgentCore** | microVM per session | Yes, any container | Consumed CPU (free in I/O wait) and memory | Memory reclaimed after 120 s | Session storage (preview) | **8 h sessions** | None | Bedrock models, Gateway, Memory (metered) |
| **Claude Managed Agents** | Claude harness plus sandbox | Claude's harness only | Running session-hours | Free | Session log | Beta, rate limits | None | Claude only |
