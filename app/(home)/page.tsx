import Link from 'next/link';
import {
  ArrowRight,
  BookOpenText,
  Boxes,
  Compass,
  Cpu,
  Crosshair,
  Factory,
  GitBranch,
  GitFork,
  NotebookPen,
  Server,
  ShieldCheck,
  TriangleAlert,
} from 'lucide-react';
import type { Metadata } from 'next';
import { docsRoute, starterRepoUrl } from '@/lib/shared';
import { siteJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { GitHubMark } from '@/components/github-mark';
import { HeroSpiral } from '@/components/hero-spiral';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const sections = [
  {
    href: `${docsRoute}/foundations/what-is-a-loop`,
    icon: Compass,
    title: 'Foundations',
    body: 'What a loop is: one cycle with a goal and a harness around it, and the building blocks inside.',
  },
  {
    href: `${docsRoute}/goals`,
    icon: Crosshair,
    title: 'Goals that end',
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
    title: 'State of the art',
    body: 'Claude Code, Codex, Hermes, Antigravity, OpenClaw and the SDKs side by side, who uses loops, and how the practice got here.',
  },
  {
    href: `${docsRoute}/hosts`,
    icon: Server,
    title: 'Hosting',
    body: 'Where loops run: machines that sleep between tasks, what survives, runtime caps, fleet costs, self-hosting and how to put a harness on one.',
  },
  {
    href: `${docsRoute}/factories`,
    icon: Factory,
    title: 'Software factories',
    body: 'Loops as infrastructure: triggers, stations, leverage, who runs them, and why they fail.',
  },
  {
    href: `${docsRoute}/shortcomings`,
    icon: TriangleAlert,
    title: 'Shortcomings',
    body: 'Which model for which step, plus the failure modes to design around: verification, cost, memory, security and review load.',
  },
  {
    href: `${docsRoute}/field-reports`,
    icon: NotebookPen,
    title: 'Field reports',
    body: 'Stories from people running loops: what worked, what broke, what it cost.',
  },
];

// The five large links in the hero: the parts of the knowledge base people come for.
const heroLinks = [
  {
    href: `${docsRoute}/factories`,
    icon: Factory,
    title: 'Software factories',
    body: 'Loops as infrastructure, started by events',
  },
  { href: `${docsRoute}/hosts`, icon: Server, title: 'Hosting', body: 'Machines that sleep between tasks' },
  {
    href: `${docsRoute}/versioning/guardrails-in-code`,
    icon: ShieldCheck,
    title: 'Guardrails',
    body: "Rules in code an agent can't talk past",
  },
  { href: `${docsRoute}/versioning`, icon: GitBranch, title: 'Versioning and guardrails', body: 'When git stops capturing agent work' },
  { href: `${docsRoute}/factories/models`, icon: Cpu, title: 'Models', body: 'Which model for which step, hosted or local' },
];

// Newest first. Add an entry when a page is added or substantially rewritten; keep it to the last few.
const recentlyUpdated = [
  {
    date: '2026-12-25',
    href: `${docsRoute}/factories/tokens-and-cost`,
    section: 'Software factories',
    title: 'Tokens, plans and cost',
    body: 'What a loop burns and why, plans or API keys, who sells cheaper tokens, and a monthly estimate you can redo.',
  },
  {
    date: '2026-12-25',
    href: `${docsRoute}/factories/models`,
    section: 'Software factories',
    title: 'Models and local inference',
    body: 'Which model each loop step needs, what Ollama, LM Studio, vLLM and SGLang cover for Claude Code, and how to pick a local one.',
  },
  {
    date: '2026-12-25',
    href: `${docsRoute}/goals/judges`,
    section: 'Goals that end',
    title: 'Judges and verification',
    body: 'Who decides a loop is done, how agents fool that check, and what the benchmarks say about hiding or freezing the tests.',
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
      <div className="grid gap-8 rounded-2xl bg-fd-foreground p-6 text-fd-background shadow-lg md:grid-cols-[1fr_auto] md:items-center md:p-8">
        <div>
          <p className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-fd-background/75">
            <GitFork className="size-4" aria-hidden="true" /> starter repo · MIT
          </p>
          <h2 className="mb-2 text-2xl font-semibold tracking-tight">Fork your own software factory</h2>
          <p className="mb-4 max-w-3xl text-fd-background/75 text-pretty">
            This template repository condenses this guide&apos;s best practices into one codebase. Fork it for free, use
            it as the foundation for your factory and max out your coding agents on speed, efficiency and quality,
            instantly.
          </p>
          <ul className="grid max-w-3xl gap-x-6 gap-y-1 text-sm min-[1120px]:grid-cols-2">
            {starterFeatures.map((feature) => (
              <li key={feature} className="border-l-2 border-fd-primary pl-3">
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap items-center gap-3 md:flex-col">
          <a
            href={starterRepoUrl}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-fd-primary px-6 py-3 text-lg font-semibold text-fd-primary-foreground shadow-md transition-opacity hover:opacity-90"
          >
            <GitHubMark className="size-5" /> Use the template
          </a>
          <Link
            href={`${docsRoute}/versioning/starter-repo`}
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-fd-background/40 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-fd-background/10"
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
    href: `${docsRoute}/versioning/skills-and-memory`,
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
    href: `${docsRoute}/versioning/guardrails-in-code`,
    body: "A rule enforced in code, like a type, lint or test, that the agent can't talk its way past.",
  },
];

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <JsonLd data={siteJsonLd()} />
      <section className="loop-hero-bg border-b">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-16 sm:px-6 md:flex-row md:py-24">
          <div className="flex-1">
            <h1 className="mb-5 text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
              Agent loops and
              <br />
              <span className="text-fd-primary">software factories.</span>
            </h1>
            <p className="mb-8 max-w-2xl text-lg text-fd-muted-foreground text-pretty">
              A sourced knowledge base on keeping coding agents working toward a goal, and on where it breaks.
            </p>
            <ul className="grid max-w-2xl grid-cols-2 gap-3 lg:grid-cols-3">
              {heroLinks.map(({ href, icon: Icon, title, body }) => (
                <li key={title}>
                  <Link
                    href={href}
                    className="group flex h-full flex-col rounded-xl border bg-fd-card p-3 transition-colors sm:p-4 hover:border-fd-primary/50 hover:bg-fd-accent"
                  >
                    <span className="flex items-center gap-2 font-semibold tracking-tight sm:mb-1 sm:text-lg">
                      <Icon className="size-5 shrink-0 text-fd-primary" aria-hidden="true" />
                      {title}
                    </span>
                    <span className="hidden text-sm text-fd-muted-foreground sm:block">{body}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={docsRoute}
                  className="flex h-full flex-col justify-between rounded-xl bg-fd-primary p-3 text-fd-primary-foreground sm:p-4 transition-opacity hover:opacity-90"
                >
                  <span className="flex items-center gap-2 font-semibold tracking-tight sm:mb-1 sm:text-lg">
                    Start here <ArrowRight className="size-5" aria-hidden="true" />
                  </span>
                  <span className="hidden text-sm opacity-85 sm:block">The whole guide, section by section</span>
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex shrink-0 justify-center">
            <HeroSpiral />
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
        <p className="text-center text-xs text-fd-muted-foreground">
          Every claim links to its source. Browse the{' '}
          <Link href={`${docsRoute}/sources`} className="underline underline-offset-2">
            full source library
          </Link>
          , or see{' '}
          <Link href={`${docsRoute}/environments#timeline`} className="underline underline-offset-2">
            how the practice got here
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
