import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/plugins/lucide-icons';
import { docsRoute } from './shared';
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
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
});
