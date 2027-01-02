import { llmsIntro } from '@/lib/llms';
import { docsLlms } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  return new Response(`${llmsIntro()}\n\n${await docsLlms.full()}`);
}
