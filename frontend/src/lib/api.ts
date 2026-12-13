const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://newsnow-covi.onrender.com";

export type Article = {
    id: number;
    title: string;
    slug: string;
    summary: string | null;
    body: string;
    coverImageUrl: string | null;
    authorName: string | null;
    category: string;
    categorySlug: string;
    breaking: boolean;
    featured: boolean;
    stateCode: string | null;
    publishedAt: string;
    updatedAt: string | null;
};

export const CATEGORIES = [
    { name: "U.S.", slug: "u-s" },
    { name: "Politics", slug: "politics" },
    { name: "World", slug: "world" },
    { name: "Business", slug: "business" },
    { name: "Tech", slug: "tech" },
    { name: "Sports", slug: "sports" },
    { name: "Entertainment", slug: "entertainment" },
    { name: "Health", slug: "health" },
];

export type ArticlePage = {
    content: Article[];
    totalPages: number;
};

export async function getArticlePage(
    opts: { category?: string; page?: number; size?: number } = {}
): Promise<ArticlePage> {
    const params = new URLSearchParams();
    if (opts.category) params.set("category", opts.category);
    params.set("page", String(opts.page ?? 0));
    params.set("size", String(opts.size ?? 20));

    try {
        const res = await fetch(`${API_URL}/api/articles?${params}`, {
            cache: "no-store",
        });
        if (!res.ok) return { content: [], totalPages: 0 };
        const data = await res.json();
        return {
            content: data.content ?? [],
            totalPages: data.totalPages ?? data.page?.totalPages ?? 1,
        };
    } catch {
        return { content: [], totalPages: 0 };
    }
}

export async function getArticles(
    opts: { category?: string; page?: number; size?: number } = {}
): Promise<Article[]> {
    return (await getArticlePage(opts)).content;
}

export async function getArticle(slug: string): Promise<Article | null> {
    try {
        const res = await fetch(`${API_URL}/api/articles/${encodeURIComponent(slug)}`, {
            cache: "no-store",
        });
        if (!res.ok) return null;
        return await res.json();
    } catch {
        return null;
    }
}
export async function searchArticles(
    q: string,
    page = 0,
    size = 10
): Promise<ArticlePage> {
    const params = new URLSearchParams({ q, page: String(page), size: String(size) });
    try {
        const res = await fetch(`${API_URL}/api/search?${params}`, { cache: "no-store" });
        if (!res.ok) return { content: [], totalPages: 0 };
        const data = await res.json();
        return {
            content: data.content ?? [],
            totalPages: data.totalPages ?? data.page?.totalPages ?? 1,
        };
    } catch {
        return { content: [], totalPages: 0 };
    }
}
export const SITE_NAME = "NewsNow";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export type SitemapEntry = {
    slug: string;
    title: string;
    categorySlug: string;
    publishedAt: string;
    updatedAt: string | null;
};

export async function getSitemapEntries(): Promise<SitemapEntry[]> {
    try {
        const res = await fetch(`${API_URL}/api/seo/sitemap`, { cache: "no-store" });
        if (!res.ok) return [];
        return await res.json();
    } catch {
        return [];
    }
}
export type StateCount = { code: string; count: number };

export async function getStateArticles(code: string, page = 0, size = 9): Promise<ArticlePage> {
    try {
        const res = await fetch(
            `${API_URL}/api/local/${encodeURIComponent(code)}?page=${page}&size=${size}`,
            { cache: "no-store" }
        );
        if (!res.ok) return { content: [], totalPages: 0 };
        const data = await res.json();
        return {
            content: data.content ?? [],
            totalPages: data.totalPages ?? data.page?.totalPages ?? 1,
        };
    } catch {
        return { content: [], totalPages: 0 };
    }
}

export async function getStateCounts(): Promise<StateCount[]> {
    try {
        const res = await fetch(`${API_URL}/api/local/counts`, { cache: "no-store" });
        if (!res.ok) return [];
        return await res.json();
    } catch {
        return [];
    }
}
export async function getTrending(limit = 5): Promise<Article[]> {
    try {
        const res = await fetch(`${API_URL}/api/trending?limit=${limit}`, { cache: "no-store" });
        if (!res.ok) return [];
        return await res.json();
    } catch {
        return [];
    }
}
export type BreakingItem = { id: number; title: string; slug: string };

export async function getBreaking(): Promise<BreakingItem[]> {
    try {
        const res = await fetch(`${API_URL}/api/breaking`, { cache: "no-store" });
        if (!res.ok) return [];
        return await res.json();
    } catch {
        return [];
    }
}