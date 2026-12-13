import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SITE_NAME, getStateArticles } from "@/lib/api";
import { STATE_NAMES } from "@/lib/states";
import ArticleCard from "@/components/ArticleCard";

const PAGE_SIZE = 9;

export async function generateMetadata(
    { params }: { params: Promise<{ code: string }> }
): Promise<Metadata> {
    const { code } = await params;
    const name = STATE_NAMES[code.toUpperCase()];
    if (!name) return { title: "Not found", robots: { index: false } };
    return {
        title: `${name} News | ${SITE_NAME}`,
        description: `The latest news from ${name}.`,
        alternates: { canonical: `/state/${code.toLowerCase()}` },
    };
}

export default async function StatePage({
                                            params,
                                            searchParams,
                                        }: {
    params: Promise<{ code: string }>;
    searchParams: Promise<{ page?: string }>;
}) {
    const { code } = await params;
    const { page } = await searchParams;

    const upper = code.toUpperCase();
    const name = STATE_NAMES[upper];
    if (!name) notFound();

    const current = Math.max(1, Number(page) || 1);
    const { content, totalPages } = await getStateArticles(upper, current - 1, PAGE_SIZE);
    const base = `/state/${code.toLowerCase()}`;

    return (
        <div className="mx-auto max-w-6xl px-4 py-8">
            <p className="mb-1 text-sm">
                <Link href="/states" className="font-semibold text-red-600 hover:underline">← All states</Link>
            </p>
            <h1 className="mb-6 border-b-2 border-red-600 pb-2 text-3xl font-extrabold">{name} news</h1>

            {content.length === 0 ? (
                <p className="py-16 text-center text-neutral-500">No stories from {name} yet.</p>
            ) : (
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {content.map((a) => <ArticleCard key={a.id} article={a} />)}
                </div>
            )}

            {totalPages > 1 && (
                <nav className="mt-12 flex items-center justify-between text-sm font-semibold">
                    {current > 1 ? (
                        <Link href={`${base}?page=${current - 1}`} className="hover:text-red-600">← Newer</Link>
                    ) : <span />}
                    <span className="text-neutral-500">Page {current} of {totalPages}</span>
                    {current < totalPages ? (
                        <Link href={`${base}?page=${current + 1}`} className="hover:text-red-600">Older →</Link>
                    ) : <span />}
                </nav>
            )}
        </div>
    );
}