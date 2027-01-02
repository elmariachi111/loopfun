import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'loop.fun';
export const appTagline = 'A knowledge base on agent loops and software factories';
/** One-line mission, repeated in the site footer. */
export const missionStatement =
  'A sourced knowledge base on keeping coding agents working toward a goal: goals, judges, model choice, hosting, software factories and coding guardrails.';
export const socialLinks = [
  { label: 'Bluesky', href: 'https://bsky.app/profile/loopfun.bsky.social' },
  { label: 'X', href: 'https://x.com/loop_dot_fun' },
] as const;
export const twitterHandle = '@loop_dot_fun';
export const siteUrl = 'https://loop.fun';
export const docsRoute = '/guide';
export const docsImageRoute = '/og/guide';
export const docsContentRoute = '/llms.mdx/guide';

export const gitConfig = {
  user: 'elmariachi111',
  repo: 'loopfun',
  branch: 'main',
};

export const repoUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;

/** The forkable software factory template built from the guide (explained at /guide/versioning/starter-repo). */
export const starterRepoUrl = `https://github.com/${gitConfig.user}/loopfun-software-factory-template`;

/**
 * Opens the GitHub issue form for field reports (.github/ISSUE_TEMPLATE/field-report.yml).
 * GitHub reads the form from the default branch.
 */
export const newFieldReportUrl = `${repoUrl}/issues/new?template=field-report.yml`;

export const contributingUrl = `${repoUrl}/blob/${gitConfig.branch}/CONTRIBUTING.md`;

/** Opens a blank GitHub issue with a short outline, optionally about a specific page. */
export function newIssueUrl(page?: { title: string; url: string }) {
  const title = page ? `${page.title}: ` : 'Guide: ';
  const body = [
    ...(page ? [`Page: ${new URL(page.url, siteUrl)}`, ''] : []),
    "**What's missing, wrong or out of date?**",
    '',
    '',
    '**Source** (a link, or "my own experience")',
    '',
  ].join('\n');
  return `${repoUrl}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}

export function editUrl(path: string) {
  return `${repoUrl}/edit/${gitConfig.branch}/content/guide/${encodeURI(path)}`;
}

const getContentUrl = createGetUrl(docsContentRoute);

export function getPageMarkdownUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'content.md'];

  return { segments, url: getContentUrl(segments, page.locale) };
}

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}

/** `2027-01-01` → `1 Jan 2027`. */
export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** A snapshot page older than this gets a "may be out of date" note. Also used by scripts/review-overdue.mjs. */
export const snapshotMaxAgeDays = 90;
