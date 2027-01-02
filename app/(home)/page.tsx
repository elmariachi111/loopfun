import Link from 'next/link';
import { ArrowRight, Compass, Factory, GitBranch, GitFork, TriangleAlert } from 'lucide-react';
import type { Metadata } from 'next';
import { docsRoute, formatDate, starterRepoUrl } from '@/lib/shared';
import { siteJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { HomeContribute } from '@/components/contribute';
import { GitHubMark } from '@/components/github-mark';
import { HeroSpiral } from '@/components/hero-spiral';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

// The four parts of the guide with the pages to highlight. Every name matches the sidebar.
const parts = [
  {
    href: `${docsRoute}/foundations/what-is-a-loop`,
    icon: Compass,
    title: 'Why loop',
    body: 'What a loop is, goals that end, the patterns that recur and the work that suits them.',
    sections: [
      { title: 'Foundations', href: `${docsRoute}/foundations/what-is-a-loop` },
      { title: 'Goals that end', href: `${docsRoute}/goals` },
      { title: 'Patterns', href: `${docsRoute}/patterns` },
      { title: 'What to loop', href: `${docsRoute}/what-to-loop` },
      { title: 'State of the art', href: `${docsRoute}/environments` },
      { title: 'Stories from the trenches', href: `${docsRoute}/field-reports` },
    ],
  },
  {
    href: `${docsRoute}/versioning`,
    icon: GitBranch,
    title: 'Repos and code',
    body: 'What a repo needs when agents write most of it: history, memory and checks in code.',
    sections: [
      { title: 'Versioning and guardrails', href: `${docsRoute}/versioning` },
      { title: 'Context, memory and skills', href: `${docsRoute}/versioning/skills-and-memory` },
      { title: 'Forges at agent scale', href: `${docsRoute}/versioning/forges` },
      { title: 'Guardrails in code', href: `${docsRoute}/versioning/guardrails-in-code` },
      { title: 'A factory starter repo', href: `${docsRoute}/versioning/starter-repo` },
    ],
  },
  {
    href: `${docsRoute}/factories`,
    icon: Factory,
    title: 'Running factories',
    body: 'Loops as infrastructure: triggers, models, cost, security, shipping and the machines they run on.',
    sections: [
      { title: 'Software factories', href: `${docsRoute}/factories` },
      { title: 'Models and local inference', href: `${docsRoute}/factories/models` },
      { title: 'Tokens, plans and cost', href: `${docsRoute}/factories/tokens-and-cost` },
      { title: 'Shipping agent changes', href: `${docsRoute}/factories/shipping` },
      { title: 'Hosting', href: `${docsRoute}/hosts` },
    ],
  },
  {
    href: `${docsRoute}/shortcomings`,
    icon: TriangleAlert,
    title: "What's still open",
    body: 'How loops fail, the human bottleneck, the debate and the problems nobody has solved.',
    sections: [
      { title: 'Shortcomings', href: `${docsRoute}/shortcomings` },
      { title: 'The human bottleneck', href: `${docsRoute}/shortcomings/humans` },
      { title: 'The debate', href: `${docsRoute}/shortcomings/the-debate` },
      { title: 'Research agenda', href: `${docsRoute}/research-agenda` },
      { title: 'Proposals', href: `${docsRoute}/remedies/control-plane` },
    ],
  },
];

// Newest first. Add an entry when a page is added or substantially rewritten; keep it to the last few.
const recentlyUpdated = [
  {
    date: '2027-01-01',
    href: docsRoute,
    section: 'Guide',
    title: 'Start here',
    body: 'Three reading paths: for a first loop, for running agents at scale and for following the field.',
  },
  {
    date: '2027-01-01',
    href: `${docsRoute}/research-agenda`,
    section: "What's still open",
    title: 'Research agenda',
    body: 'Every open problem around loops in one list: why it matters, what has been tried, where it stands.',
  },
  {
    date: '2027-01-01',
    href: `${docsRoute}/shortcomings/the-debate`,
    section: "What's still open",
    title: 'The debate',
    body: 'Discipline or buzzword, and do lights-off factories work? The claims for and against.',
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
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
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
            <div className="flex flex-wrap gap-3">
              <Link
                href={docsRoute}
                className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-6 py-3 text-lg font-semibold text-fd-primary-foreground transition-opacity hover:opacity-90"
              >
                Start here <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
              <Link
                href={`${docsRoute}/what-to-loop`}
                className="inline-flex items-center rounded-lg border bg-fd-card px-6 py-3 text-lg font-semibold transition-colors hover:border-fd-primary/50 hover:bg-fd-accent"
              >
                What to loop
              </Link>
            </div>
          </div>
          <div className="flex shrink-0 justify-center">
            <HeroSpiral />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pt-14 sm:px-6">
        <h2 className="sr-only">The four parts of the guide</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {parts.map(({ href, icon: Icon, title, body, sections }) => (
            <div key={title} className="flex flex-col rounded-xl border bg-fd-card p-5">
              <Icon className="mb-3 size-5 text-fd-primary" aria-hidden="true" />
              <h3 className="mb-1 text-lg font-semibold tracking-tight">
                <Link href={href} className="underline-offset-4 hover:underline">
                  {title}
                </Link>
              </h3>
              <p className="mb-4 text-sm text-fd-muted-foreground">{body}</p>
              <ul className="border-t pt-3 text-sm">
                {sections.map((section) => (
                  <li key={section.title}>
                    <Link
                      href={section.href}
                      className="block py-1 font-medium underline-offset-4 hover:text-fd-primary hover:underline"
                    >
                      {section.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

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

      <StarterRepo />

      <HomeContribute />
    </main>
  );
}
