import type { MetadataRoute } from "next";
import { CATEGORIES, SITE_URL, getSitemapEntries, getStateCounts } from "@/lib/api";

export const dynamic = "force-dynamic";

const STATIC_PAGES = ["/about", "/contact", "/corrections", "/privacy", "/terms"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [entries, states] = await Promise.all([getSitemapEntries(), getStateCounts()]);

    return [
        { url: SITE_URL },
        ...CATEGORIES.map((c) => ({ url: `${SITE_URL}/category/${c.slug}` })),
        { url: `${SITE_URL}/states` },
        ...states.map((s) => ({ url: `${SITE_URL}/state/${s.code.toLowerCase()}` })),
        ...STATIC_PAGES.map((p) => ({ url: `${SITE_URL}${p}` })),
        ...entries.map((e) => ({
            url: `${SITE_URL}/article/${e.slug}`,
            lastModified: new Date(e.updatedAt ?? e.publishedAt),
        })),
    ];
}