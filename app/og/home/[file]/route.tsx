import { renderOgImage } from '@/components/og-image';

export const revalidate = false;

/** Share card for the landing page, served at /og/home/image.png. */
export function GET() {
  return renderOgImage({
    title: 'Agent loops and software factories',
    description: 'A knowledge base on keeping coding agents that work towards a goal, and on where it breaks.',
  });
}

export function generateStaticParams() {
  return [{ file: 'image.png' }];
}
