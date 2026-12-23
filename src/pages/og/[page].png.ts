// Builds one 1200x630 social preview image per page. Add a line to `cards` for each new page.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { APIRoute } from 'astro';
import satori from 'satori';
import sharp from 'sharp';
import { site } from '../../data/site';

const cards: Record<string, { title: string; note: string }> = {
  home: { title: `Hi, I’m ${site.name}.`, note: 'Projects, photos and how to reach me' },
  projects: { title: 'Projects', note: `by ${site.name}` },
};

export const getStaticPaths = () => Object.keys(cards).map((page) => ({ params: { page } }));

const el = (style: object, children: unknown) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

export const GET: APIRoute = async ({ params }) => {
  const { title, note } = cards[params.page!];
  const font = await readFile(join(process.cwd(), 'node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-700-normal.woff'));
  const svg = await satori(
    el({ width: 1200, height: 630, boxSizing: 'border-box', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#b9d9eb', color: '#003087', borderBottom: '28px solid #1d4f91' }, [
      el({ fontSize: 104, lineHeight: 1.05, letterSpacing: -3 }, title),
      el({ fontSize: 44 }, note),
    ]) as Parameters<typeof satori>[0],
    { width: 1200, height: 630, fonts: [{ name: 'Bricolage', data: font, weight: 700 }] },
  );
  return new Response(new Uint8Array(await sharp(Buffer.from(svg)).png().toBuffer()), { headers: { 'Content-Type': 'image/png' } });
};
