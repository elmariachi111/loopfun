import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { LoopMark } from '@/components/loop-mark';
import { GitHubMark } from '@/components/github-mark';
import { appName, docsRoute, repoUrl, starterRepoUrl } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2 font-semibold tracking-tight">
          <LoopMark className="size-5 text-fd-primary" />
          {appName}
        </span>
      ),
    },
    links: [
      { text: 'Guide', url: docsRoute, active: 'nested-url' },
      { text: 'Shortcomings', url: `${docsRoute}/shortcomings` },
      { text: 'Field reports', url: `${docsRoute}/field-reports` },
      { text: 'Sources', url: `${docsRoute}/sources` },
      { text: 'Template', url: starterRepoUrl, external: true },
      {
        type: 'custom',
        secondary: true,
        on: 'nav',
        children: (
          <a
            href={starterRepoUrl}
            className="inline-flex items-center gap-1.5 rounded-md bg-fd-primary px-3 py-1.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
          >
            <GitHubMark className="size-4" /> Use the template
          </a>
        ),
      },
    ],
    githubUrl: repoUrl,
  };
}
