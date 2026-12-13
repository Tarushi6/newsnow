import Link from "next/link";
import type { Metadata } from "next";
import { searchArticles, type ArticlePage } from "@/lib/api";
import ArticleCard from "@/components/ArticleCard";

export const metadata: Metadata = {
    title: "Search | NewsNow",
    robots: { index: false, follow: true },
};

export default async function SearchPage({
                                             searchParams,
                                         }: {
    searchParams: Promise<{ q?: string; page?: string }>;
}) {
    const { q = "", page } = await searchParams;
    const query = q.trim();
    const current = Math.max(1, Number(page) || 1);
    const tooShort = query.length < 2;

    let results: ArticlePage = { content: [], totalPages: 0 };
    if (!tooShort) results = await searchArticles(query, current - 1, 9);
    const { content, totalPages } = results;

    return (
        <div className="mx-auto max-w-6xl px-4 py-8">
            <h1 className="mb-4 border-b-2 border-red-600 pb-2 text-3xl font-extrabold">Search</h1>

            <form action="/search" className="mb-8 flex gap-2">
                <input
                    name="q"
                    defaultValue={query}
                    placeholder="Search news…"
                    className="flex-1 rounded border px-3 py-2"
                />
                <button className="rounded bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700">
                    Search
                </button>
            </form>

            {tooShort ? (
                <p className="py-12 text-center text-neutral-500">Type at least 2 characters to search.</p>
            ) : content.length === 0 ? (
                <p className="py-12 text-center text-neutral-500">No stories found for “{query}”.</p>
            ) : (
                <>
                    <p className="mb-6 text-sm text-neutral-500">Results for “{query}”</p>
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {content.map((a) => <ArticleCard key={a.id} article={a} />)}
                    </div>
                </>
            )}

            {totalPages > 1 && (
                <nav className="mt-12 flex items-center justify-between text-sm font-semibold">
                    {current > 1 ? (
                        <Link href={`/search?q=${encodeURIComponent(query)}&page=${current - 1}`} className="hover:text-red-600">
                            ← Previous
                        </Link>
                    ) : <span />}
                    <span className="text-neutral-500">Page {current} of {totalPages}</span>
                    {current < totalPages ? (
                        <Link href={`/search?q=${encodeURIComponent(query)}&page=${current + 1}`} className="hover:text-red-600">
                            Next →
                        </Link>
                    ) : <span />}
                </nav>
            )}
        </div>
    );
}