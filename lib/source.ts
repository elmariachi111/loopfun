import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/plugins/lucide-icons';
import { docsRoute, siteUrl } from './shared';
import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { z } from 'zod';

const docs = defineDocs({
  dir: 'content/guide',
  docs: {
    // `author` and `harness` are used by community field reports; other pages leave them out.
    schema: pageSchema.extend({
      author: z.string().optional(),
      harness: z.string().optional(),
      // Marks a case file: a public story retold by the maintainers. Pages under field-reports/
      // without it are community reports, and the section index lists those separately.
      caseFile: z.boolean().optional(),
      // Optional search-result title, when the sidebar title is too short or playful to rank
      // ("Start here"). Only the <title> tag changes; the page heading and share card keep `title`.
      seoTitle: z.string().optional(),
      // `snapshot`: products, prices, statuses; drifts within months. `evergreen`: concepts and stories.
      status: z.enum(['snapshot', 'evergreen']),
      // The day someone last opened the page's sources and compared its claims with them. Not the
      // last edit: see "Checking sources" in AGENTS.md. YAML may hand over a Date, so normalise it.
      sourcesChecked: z
        .union([z.string(), z.date()])
        .transform((value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value))
        .pipe(z.iso.date())
        .optional(),
    }),
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

export const docsLlms = llms(source, {
  // Absolute links, so the text still works once an agent has copied it somewhere else.
  renderPage: async (page) => `# ${page.data.title} (${siteUrl}${page.url})

${(await page.data.getText('processed')).replaceAll(`](${docsRoute}`, `](${siteUrl}${docsRoute}`)}`,
});
