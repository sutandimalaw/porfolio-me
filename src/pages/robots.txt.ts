import type { APIRoute } from 'astro';
import { site as siteData } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL(siteData.canonicalUrl);
  const sitemap = new URL('sitemap-index.xml', base);

  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap.href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
