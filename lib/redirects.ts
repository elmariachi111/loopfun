import { docsRoute } from './shared';

/**
 * Moved guide pages: old path → new path. Every page that moves or is merged away gets an entry,
 * so old links and search results keep working.
 *
 * The site is a static export (`output: 'export'`), which ignores Next's `redirects()`. Instead,
 * the guide route (`app/guide/[[...slug]]/page.tsx`) renders each old path as a stub page with a
 * meta refresh, a canonical link to the new path, `noindex` and a plain link. Stubs are not guide
 * pages, so the sitemap, search index and llms.txt outputs never list them.
 *
 * Old paths must sit under /guide and must not match a live page (the build fails if they do).
 * Point entries at the final URL, not at another old path.
 */
export const redirects: Record<string, string> = {
  '/guide/foundations/glossary': '/guide/glossary',
  '/guide/foundations/four-layers': '/guide/foundations/what-is-a-loop',
  '/guide/foundations/three-loops': '/guide/foundations/what-is-a-loop',
  '/guide/foundations/harness-loop-graph': '/guide/patterns/graphs-and-teams',
  '/guide/goals/writing-goals': '/guide/goals',
  '/guide/goals/standing-goals': '/guide/patterns/ambient-loops',
  '/guide/shortcomings/verification': '/guide/goals/judges',
  '/guide/factories/guardrails-in-code': '/guide/versioning/guardrails-in-code',
  '/guide/factories/languages': '/guide/versioning/languages',
  '/guide/factories/starter-repo': '/guide/versioning/starter-repo',
  '/guide/shortcomings/cost': '/guide/factories/tokens-and-cost',
  '/guide/shortcomings/context-and-memory': '/guide/versioning/skills-and-memory',
  '/guide/versioning/landscape': '/guide/versioning',
  '/guide/versioning/provenance': '/guide/versioning/local-history',
  '/guide/hosts/firecracker': '/guide/hosts',
  '/guide/hosts/custom-stacks': '/guide/hosts',
  '/guide/hosts/gvisor-and-kubernetes': '/guide/hosts',
  '/guide/hosts/costs': '/guide/hosts/fleet-economics',
  '/guide/hosts/self-hosted': '/guide/factories/models#self-hosting',
  '/guide/shortcomings/model-choice': '/guide/factories/models',
  '/guide/factories/triggers': '/guide/factories/anatomy#triggers',
  '/guide/factories/factory-as-code': '/guide/factories/tools#open-factory-spec',
  '/guide/shortcomings/security': '/guide/factories/security',
  '/guide/shortcomings/reliability': '/guide/factories/reliability',
  '/guide/field-reports/public-record': '/guide/field-reports',
  '/guide/factories/pitfalls': '/guide/shortcomings/the-debate',
  '/guide/factories/why-factories-fail': '/guide/shortcomings/the-debate#lights-off-decay',
  '/guide/shortcomings/the-hype-debate': '/guide/shortcomings/the-debate',
  '/guide/goals/open-questions': '/guide/research-agenda',
  '/guide/idea-board': '/guide/research-agenda',
  '/guide/remedies': '/guide/research-agenda#proposals',
  '/guide/factories/who-runs-them': '/guide/field-reports#published-factories',
  '/guide/factories/home-lab': '/guide/field-reports/home-lab',
  '/guide/foundations/timeline': '/guide/environments#timeline',
  '/guide/environments/claude-code': '/guide/environments#claude-code',
  '/guide/environments/codex': '/guide/environments#codex',
  '/guide/environments/hermes': '/guide/environments#hermes',
  '/guide/environments/google': '/guide/environments#google',
  '/guide/environments/openclaw': '/guide/environments#openclaw',
  '/guide/environments/frameworks': '/guide/environments#sdks',
};

/** The redirect target for a guide slug, or undefined when the slug is not an old path. */
export function redirectFor(slugs: string[] | undefined): string | undefined {
  const path = [docsRoute, ...(slugs ?? [])].join('/');
  return redirects[path];
}

/** Slugs (relative to /guide) of every old path, for generateStaticParams. */
export function redirectSlugs(): string[][] {
  return Object.keys(redirects).map((from) => {
    if (!from.startsWith(`${docsRoute}/`)) throw new Error(`Redirect source must sit under ${docsRoute}/: ${from}`);
    return from.slice(docsRoute.length + 1).split('/');
  });
}
