import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CATEGORIES, getArticlePage } from "@/lib/api";
import ArticleCard from "@/components/ArticleCard";

const PAGE_SIZE = 9;

export async function generateMetadata(
    { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
    const { slug } = await params;
    const cat = CATEGORIES.find((c) => c.slug === slug);
    if (!cat) return { title: "Not found", robots: { index: false } };
    return {
        title: `${cat.name} News | NewsNow`,
        description: `Latest ${cat.name} news and headlines from across the United States.`,
    };
}

export default async function CategoryPage({
                                               params,
                                               searchParams,
                                           }: {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ page?: string }>;
}) {
    const { slug } = await params;
    const { page } = await searchParams;

    const cat = CATEGORIES.find((c) => c.slug === slug);
    if (!cat) notFound();

    const current = Math.max(1, Number(page) || 1); // URL is 1-based, API is 0-based
    const { content, totalPages } = await getArticlePage({
        category: slug,
        page: current - 1,
        size: PAGE_SIZE,
    });

    return (
        <div className="mx-auto max-w-6xl px-4 py-8">
            <h1 className="mb-6 border-b-2 border-red-600 pb-2 text-3xl font-extrabold">{cat.name}</h1>

            {content.length === 0 ? (
                <p className="py-16 text-center text-neutral-500">No stories in {cat.name} yet.</p>
            ) : (
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {content.map((a) => <ArticleCard key={a.id} article={a} />)}
                </div>
            )}

            {totalPages > 1 && (
                <nav className="mt-12 flex items-center justify-between text-sm font-semibold">
                    {current > 1 ? (
                        <Link href={`/category/${slug}?page=${current - 1}`} className="hover:text-red-600">
                            ← Newer
                        </Link>
                    ) : <span />}
                    <span className="text-neutral-500">Page {current} of {totalPages}</span>
                    {current < totalPages ? (
                        <Link href={`/category/${slug}?page=${current + 1}`} className="hover:text-red-600">
                            Older →
                        </Link>
                    ) : <span />}
                </nav>
            )}
        </div>
    );
}