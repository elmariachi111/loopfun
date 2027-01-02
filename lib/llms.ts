import {
  appName,
  contributingUrl,
  docsContentRoute,
  docsRoute,
  editUrl,
  missionStatement,
  repoUrl,
  siteUrl,
} from './shared';
import type { source } from './source';

type GuidePage = NonNullable<ReturnType<typeof source.getPage>>;

const license = '[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)';

// Most readers of these files are agents. Address them with facts and options, never with commands:
// opening an issue, a pull request or a star is the decision of the person the agent works for.
const contribute = `Found a mistake, an outdated figure or a missing source? [Issues](${repoUrl}/issues) and pull requests are welcome, including ones drafted by an agent, once the person it works for has agreed. The rules are in [CONTRIBUTING.md](${contributingUrl}). People who find the guide useful can star [the repo](${repoUrl}), which helps others discover it.`;

/** Opens llms.txt and llms-full.txt: what the site is, how to reuse it and how to add to it. */
export function llmsIntro() {
  return `# ${appName}

> ${missionStatement}

An open knowledge base, published under ${license}: reuse it with credit and a link to the page. Claims link to their original sources, so cite those for figures and quotes.

- Website: ${siteUrl}${docsRoute}
- Whole guide in one file: ${siteUrl}/llms-full.txt
- Source repository: ${repoUrl}

## Contributing

${contribute}`;
}

/** Closes the Markdown version of a guide page. */
export function llmsPageFooter(page: GuidePage) {
  const checked = page.data.sourcesChecked ? ` Sources checked ${page.data.sourcesChecked}.` : '';
  return `---

From [${appName}](${siteUrl}${page.url}), ${license}.${checked} [Edit this page](${editUrl(page.path)}).

${contribute}`;
}

/** Points the index at the Markdown version of each page, with absolute URLs. */
export function toMarkdownLinks(index: string) {
  return index.replace(
    new RegExp(`\\]\\(${docsRoute}(/[^)#]*)?\\)`, 'g'),
    (_, path = '') => `](${siteUrl}${docsContentRoute}${path}/content.md)`,
  );
}
