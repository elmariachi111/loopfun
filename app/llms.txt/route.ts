import { llmsIntro, toMarkdownLinks } from '@/lib/llms';
import { docsLlms } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  // The generated index starts with its own "# Guide" heading; the intro carries the H1.
  const index = toMarkdownLinks(await docsLlms.index()).replace(/^# /, '## ');
  return new Response(`${llmsIntro()}\n\n${index}`);
}
