import type { APIRoute } from 'astro';
import { allPages, ogSlug } from '@/lib/routes';
import { ogImage, type OgInput } from '@/lib/og';
import { products } from '@/data/products';

/** One 1200×630 share image per indexable page: /og/home.png, /og/about.png, /og/products/cycler.png, /og/journal/<id>.png. */
export async function getStaticPaths() {
  return (await allPages()).map((p) => ({
    params: { slug: ogSlug(p.path) },
    props: {
      // The home page title already carries the studio name; show the tagline instead.
      title: p.path === '/' ? 'Products for a calmer life' : p.title.replace(/\s*[|—]\s*Kunj Company$/, ''),
      kicker: p.kicker,
      color: p.color,
      icon: products.find((x) => p.path.startsWith(`/products/${x.slug}/`))?.icon,
    } satisfies OgInput,
  }));
}

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await ogImage(props as OgInput)), { headers: { 'Content-Type': 'image/png' } });
