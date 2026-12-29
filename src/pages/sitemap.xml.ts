import type { APIRoute } from 'astro';
import { updated } from '../resume';

export const GET: APIRoute = ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site}</loc><lastmod>${updated}</lastmod></url>
</urlset>
`,
  );
