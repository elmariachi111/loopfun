import Link from 'next/link';
import {
  ArrowRight,
  BookOpenText,
  Boxes,
  Compass,
  Crosshair,
  Factory,
  GitFork,
  NotebookPen,
  Server,
  TriangleAlert,
} from 'lucide-react';
import type { Metadata } from 'next';
import { docsRoute, starterRepoUrl } from '@/lib/shared';
import { siteJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { GitHubMark } from '@/components/github-mark';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const sections = [
  {
    href: `${docsRoute}/foundations/what-is-a-loop`,
    icon: Compass,
    title: 'Foundations',
    body: 'The vocabulary for designing a loop: the four layers, the building blocks and how the practice got here.',
  },
  {
    href: `${docsRoute}/goals`,
    icon: Crosshair,
    title: 'Goals',
    body: 'Write goals a machine can check, pick who judges them, and set budgets and lifecycles before the loop starts.',
  },
  {
    href: `${docsRoute}/patterns`,
    icon: Boxes,
    title: 'Patterns',
    body: 'Ralph loops, maker/checker, metric loops, heartbeats and graphs: shapes to borrow and recombine.',
  },
  {
    href: `${docsRoute}/environments`,
    icon: BookOpenText,
    title: 'Environments',
    body: 'Which harness to run a loop in: Claude Code, Codex, Hermes, Antigravity, OpenClaw and the SDKs, side by side.',
  },
  {
    href: `${docsRoute}/hosts`,
    icon: Server,
    title: 'Hosting',
    body: 'Where loops run: Firecracker-style microVMs that sleep between tasks, providers, costs, self-hosting and how to put a harness on one.',
  },
  {
    href: `${docsRoute}/factories`,
    icon: Factory,
    title: 'Software factories',
    body: 'Loops as infrastructure: triggers, stations, leverage, who runs them, why they fail, and the coding guardrails that let a codebase govern itself.',
  },
  {
    href: `${docsRoute}/shortcomings`,
    icon: TriangleAlert,
    title: 'Model choice and failure modes',
    body: 'Which model for which step, plus the failure modes to design around: verification, cost, memory, security and review load.',
  },
  {
    href: `${docsRoute}/field-reports`,
    icon: NotebookPen,
    title: 'Field reports',
    body: 'Stories from people running loops: what worked, what broke, what it cost.',
  },
];

const topics = [
  { href: `${docsRoute}/hosts`, label: 'Hosting' },
  { href: `${docsRoute}/shortcomings/model-choice`, label: 'Model selection' },
  { href: `${docsRoute}/factories`, label: 'Software factories' },
  {
    href: `${docsRoute}/factories/guardrails-in-code`,
    label: 'Coding guardrails',
  },
  { href: `${docsRoute}/factories/starter-repo`, label: 'Factory starter repo' },
  { href: `${docsRoute}/versioning`, label: 'Versioning agent work' },
  { href: `${docsRoute}/shortcomings`, label: 'Failure modes' },
];

// Newest first. Add an entry when a page is added or substantially rewritten; keep it to the last few.
const recentlyUpdated = [
  {
    date: '2026-12-14',
    href: `${docsRoute}/factories/starter-repo`,
    section: 'Software factories',
    title: 'A factory starter repo',
    body: 'A forkable web app whose quality gates are code you own: what it does, how to use it, what it leaves out.',
  },
  {
    date: '2026-12-14',
    href: `${docsRoute}/factories/languages`,
    section: 'Software factories',
    title: 'Languages for nobody',
    body: 'Languages and Rust toolchains built by or for agents, where each stands, and what a stricter compiler buys a factory.',
  },
  {
    date: '2026-12-13',
    href: `${docsRoute}/factories/factory-as-code`,
    section: 'Software factories',
    title: 'Factories as code',
    body: "Warp's Open Factory Spec: a whole factory as versioned files, how it maps to loops, and what v0.1 leaves open.",
  },
];

// What the starter repo gives you, in the home page callout. Details on the guide page.
const starterFeatures = [
  'One verify command, the same locally and in CI',
  'Agent hooks that block "done" while checks are red',
  'A gate guard against weakened tests and lint rules',
  'Evals that measure whether any of it helps',
];

function StarterRepo() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pt-14 sm:px-6">
      <div className="grid gap-8 rounded-2xl bg-fd-primary p-6 text-fd-primary-foreground shadow-lg md:grid-cols-[1fr_auto] md:items-center md:p-8">
        <div>
          <p className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-fd-primary-foreground/85">
            <GitFork className="size-4" aria-hidden="true" /> starter repo · MIT
          </p>
          <h2 className="mb-2 text-2xl font-semibold tracking-tight">A software factory you can fork</h2>
          <p className="mb-4 max-w-3xl text-fd-primary-foreground/85 text-pretty">
            This guide, turned into a template repository: a small web app whose quality gates are code you own, so a
            coding agent gets fast, deterministic answers from tools and saves its judgment for the rest.
          </p>
          <ul className="grid max-w-3xl gap-x-6 gap-y-1 text-sm min-[1120px]:grid-cols-2">
            {starterFeatures.map((feature) => (
              <li key={feature} className="border-l-2 border-fd-primary-foreground/50 pl-3">
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap items-center gap-3 md:flex-col">
          <a
            href={starterRepoUrl}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-fd-primary-foreground px-6 py-3 text-lg font-semibold text-fd-primary shadow-md transition-opacity hover:opacity-90"
          >
            <GitHubMark className="size-5" /> Use the template
          </a>
          <Link
            href={`${docsRoute}/factories/starter-repo`}
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-fd-primary-foreground/50 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-fd-primary-foreground/10"
          >
            How it works <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

const concepts = [
  {
    term: 'Loop',
    href: `${docsRoute}/foundations/what-is-a-loop`,
    body: 'The mechanism: run the agent, check the result, decide whether to go again.',
  },
  {
    term: 'Goal',
    href: `${docsRoute}/goals`,
    body: "What the loop is for, written so a machine can tell when it's met.",
  },
  {
    term: 'Judge',
    href: `${docsRoute}/goals/judges`,
    body: 'Whatever decides the goal is met: a test, a second model or a person.',
  },
  {
    term: 'Harness',
    href: `${docsRoute}/environments`,
    body: 'The runtime around the model: tools, hooks, budgets, sandbox and schedule.',
  },
  {
    term: 'State',
    href: `${docsRoute}/shortcomings/context-and-memory`,
    body: 'What survives between iterations: files, git and logs, not the context window.',
  },
  {
    term: 'Host',
    href: `${docsRoute}/hosts`,
    body: 'Where a loop runs, often a microVM that sleeps between tasks.',
  },
  {
    term: 'Factory',
    href: `${docsRoute}/factories`,
    body: 'Loops wired together and left running, started by events instead of people.',
  },
  {
    term: 'Guardrail',
    href: `${docsRoute}/factories/guardrails-in-code`,
    body: "A rule enforced in code, like a type, lint or test, that the agent can't talk its way past.",
  },
];

// Milestones for the home page timeline. Each links to the guide page that covers the idea.
// The full, sourced history is in foundations/timeline.
const milestones = [
  {
    month: 'Jul 2025',
    title: 'The Ralph loop',
    body: 'Geoffrey Huntley runs a coding agent in an endless shell loop, with progress kept in files.',
    href: `${docsRoute}/patterns/ralph`,
  },
  {
    month: 'Jan 2026',
    title: 'Software factories',
    body: "Dan Shapiro's five levels and StrongDM's factory, where nobody reads the code, give an old word a new meaning.",
    href: `${docsRoute}/factories`,
  },
  {
    month: 'Mar 2026',
    title: 'Planner, generator, evaluator',
    body: "Anthropic splits the agent that builds from the one that checks. Karpathy's autoresearch runs about 700 experiments in two days.",
    href: `${docsRoute}/patterns/maker-checker`,
  },
  {
    month: 'Apr 2026',
    title: 'Goals in the harness',
    body: 'Codex CLI ships /goal: an objective the agent keeps pursuing until it is met or a budget runs out.',
    href: `${docsRoute}/goals`,
  },
  {
    month: 'May 2026',
    title: 'Independent judges',
    body: "Claude Code's /goal checks completion with a separate evaluator model instead of the agent's own word.",
    href: `${docsRoute}/goals/judges`,
  },
  {
    month: 'Jun 2026',
    title: '"Loop engineering" gets a name',
    body: 'Peter Steinberger, Addy Osmani and Boris Cherny argue for designing the loops that prompt agents.',
    href: `${docsRoute}/foundations/what-is-a-loop`,
  },
  {
    month: 'Jul 2026',
    title: 'The backlash',
    body: 'Critics call it a buzzword for a while loop, and "graph engineering" briefly trends.',
    href: `${docsRoute}/shortcomings/the-hype-debate`,
  },
  {
    month: 'Oct 2026',
    title: 'Continuous AI',
    body: 'GitHub Agentic Workflows reach general availability: agent tasks written in Markdown, run as Actions.',
    href: `${docsRoute}/factories/tools`,
  },
  {
    month: 'Dec 2026',
    title: 'Factories as code',
    body: "Warp's Open Factory Spec describes a whole factory, from workers to benchmarks, as versioned files.",
    href: `${docsRoute}/factories/factory-as-code`,
  },
];

// Three nested loops (inner tool loop, goal loop, outer loop) around one goal, all turning clockwise.
// Each orbit has a faint track, a trailing arc of the same angle and a dot at the arc's head.
const orbits = [
  {
    r: 100,
    className: 'loop-orbit-outer',
    track: 'stroke-fd-border',
    arc: 'stroke-fd-primary',
    dot: 'fill-fd-primary',
    dotR: 7,
    width: 3,
  },
  {
    r: 72,
    className: 'loop-orbit-mid',
    track: 'stroke-loop-blue/40',
    arc: 'stroke-loop-blue',
    dot: 'fill-loop-blue',
    dotR: 5,
    width: 2.5,
  },
  {
    r: 46,
    className: 'loop-orbit-inner',
    track: 'stroke-fd-muted-foreground/30',
    arc: 'stroke-fd-muted-foreground/70',
    dot: 'fill-fd-muted-foreground',
    dotR: 3.5,
    width: 2,
  },
];

// The arc covers the same angle on every orbit and ends at 12 o'clock, where the dot sits.
const ARC_DEGREES = 68.75;

function HeroLoop() {
  return (
    <svg viewBox="0 0 240 240" className="w-56 sm:w-64" aria-hidden="true">
      {orbits.map(({ r, className, track, arc, dot, dotR, width }) => {
        const circumference = 2 * Math.PI * r;
        const arcLength = (circumference * ARC_DEGREES) / 360;
        return (
          <g key={r}>
            <circle
              cx="120"
              cy="120"
              r={r}
              className={`fill-none ${track}`}
              strokeWidth="1.5"
              strokeDasharray={r === 100 ? undefined : '3 6'}
            />
            <g className={className}>
              <circle
                cx="120"
                cy="120"
                r={r}
                className={`fill-none ${arc}`}
                strokeWidth={width}
                strokeDasharray={`${arcLength} ${circumference - arcLength}`}
                strokeLinecap="round"
                transform={`rotate(${-90 - ARC_DEGREES} 120 120)`}
              />
              <circle cx="120" cy={120 - r} r={dotR} className={dot} />
            </g>
          </g>
        );
      })}
      <circle cx="120" cy="120" r="24" className="fill-fd-card stroke-fd-border" strokeWidth="1.5" />
      <text
        x="120"
        y="120"
        textAnchor="middle"
        dominantBaseline="central"
        className="fill-fd-muted-foreground font-mono text-[9px] uppercase tracking-widest"
      >
        goal
      </text>
    </svg>
  );
}

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <JsonLd data={siteJsonLd()} />
      <section className="loop-hero-bg border-b">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-16 sm:px-6 md:flex-row md:py-24">
          <div className="flex-1">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-fd-primary">
              knowledge base · updated {formatDate(recentlyUpdated[0].date)}
            </p>
            <h1 className="mb-5 text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
              Agent loops and
              <br />
              <span className="text-fd-primary">software factories.</span>
            </h1>
            <p className="mb-8 max-w-2xl text-lg text-fd-muted-foreground text-pretty">
              A sourced knowledge base on keeping coding agents working toward a goal, and on where it breaks.
            </p>
            <ul className="mb-8 flex max-w-xl flex-wrap gap-2">
              {topics.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="inline-block rounded-full border bg-fd-card px-3 py-1 text-xs font-medium transition-colors hover:border-fd-primary/50 hover:bg-fd-accent"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link
                href={docsRoute}
                className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
              >
                Start here <ArrowRight className="size-4" />
              </Link>
              <Link
                href={`${docsRoute}/sources`}
                className="inline-flex items-center gap-2 rounded-lg border bg-fd-card px-5 py-2.5 font-medium transition-colors hover:bg-fd-accent"
              >
                Source library
              </Link>
            </div>
          </div>
          <div className="flex shrink-0 justify-center">
            <HeroLoop />
          </div>
        </div>
      </section>

      <StarterRepo />

      <section className="mx-auto w-full max-w-6xl px-4 pt-14 sm:px-6">
        <h2 className="mb-2 text-2xl font-semibold tracking-tight">Recently updated</h2>
        <p className="mb-4 max-w-2xl text-fd-muted-foreground">New and rewritten pages, newest first.</p>
        <ul className="max-w-3xl divide-y border-y">
          {recentlyUpdated.map(({ date, href, section, title, body }) => (
            <li key={href} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
              <time
                dateTime={date}
                className="w-28 shrink-0 pt-0.5 font-mono text-xs uppercase tracking-wider text-fd-muted-foreground"
              >
                {formatDate(date)}
              </time>
              <span className="text-sm">
                <Link href={href} className="font-semibold underline-offset-2 hover:underline">
                  {title}
                </Link>
                <span className="text-fd-muted-foreground">
                  {' '}
                  · {section}. {body}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="mb-2 text-2xl font-semibold tracking-tight">Concepts</h2>
        <p className="mb-6 max-w-2xl text-fd-muted-foreground">
          The building blocks the guide is organised around. Most confusion about loops comes from blending them.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {concepts.map(({ term, href, body }) => (
            <Link
              key={term}
              href={href}
              className="rounded-xl border bg-fd-card p-4 transition-colors hover:border-fd-primary/50 hover:bg-fd-accent"
            >
              <span className="mb-1 block font-mono text-sm font-semibold text-fd-primary">{term}</span>
              <span className="block text-sm text-fd-muted-foreground">{body}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-6 sm:px-6">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight">Explore</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sections.map(({ href, icon: Icon, title, body }) => (
            <Link
              key={title}
              href={href}
              className="group flex flex-col rounded-xl border bg-fd-card p-5 transition-colors hover:border-fd-primary/50 hover:bg-fd-accent"
            >
              <Icon className="mb-3 size-5 text-fd-primary" />
              <span className="mb-1 flex items-center gap-1 font-semibold">
                {title}
                <ArrowRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
              <span className="text-sm text-fd-muted-foreground">{body}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8 rounded-2xl border bg-fd-card p-6 md:p-8">
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-loop-blue">july 2025 to today</p>
          <h2 className="mb-2 text-2xl font-semibold tracking-tight">How we got here</h2>
          <p className="mb-6 max-w-2xl text-sm text-fd-muted-foreground">
            When the ideas in this guide appeared. The{' '}
            <Link href={`${docsRoute}/foundations/timeline`} className="underline underline-offset-2">
              full timeline
            </Link>{' '}
            has the sources.
          </p>
          <ol className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {milestones.map(({ month, title, body, href }) => (
              <li key={title} className="border-l-2 border-fd-primary/40 pl-4">
                <p className="mb-1 font-mono text-xs uppercase tracking-wider text-fd-primary">{month}</p>
                <Link href={href} className="font-semibold underline-offset-2 hover:underline">
                  {title}
                </Link>
                <p className="mt-1 text-sm text-fd-muted-foreground">{body}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="text-center text-xs text-fd-muted-foreground">
          Every claim links to its source. Browse the{' '}
          <Link href={`${docsRoute}/sources`} className="underline underline-offset-2">
            full source library
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
