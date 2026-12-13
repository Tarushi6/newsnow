import { SITE_NAME, SITE_URL, getSitemapEntries } from "@/lib/api";



const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&apos;");

export async function GET() {
    const cutoff = Date.now() - 2 * 24 * 60 * 60 * 1000; // Google News wants the last 2 days
    const recent = (await getSitemapEntries())
        .filter((e) => new Date(e.publishedAt).getTime() >= cutoff)
        .slice(0, 1000);

    const items = recent
        .map(
            (e) => `  <url>
    <loc>${esc(`${SITE_URL}/article/${e.slug}`)}</loc>
    <news:news>
      <news:publication>
        <news:name>${esc(SITE_NAME)}</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${new Date(e.publishedAt).toISOString()}</news:publication_date>
      <news:title>${esc(e.title)}</news:title>
    </news:news>
  </url>`
        )
        .join("\n");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${items}
${items}
</urlset>`;

    return new Response(xml, {
        headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=300",
        },
    });
}