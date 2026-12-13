import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, getArticle, getArticles } from "@/lib/api";
import { fullDate, readingTime } from "@/lib/format";
import { cleanHtml } from "@/lib/sanitize";
import ShareBar from "@/components/ShareBar";
import ArticleCard from "@/components/ArticleCard";
import ViewTracker from "@/components/ViewTracker";
import Comments from "@/components/Comments";

export async function generateMetadata(
    { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
    const { slug } = await params;
    const article = await getArticle(slug);
    if (!article) return { title: `Story not found | ${SITE_NAME}`, robots: { index: false } };

    const path = `/article/${article.slug}`;
    const images = article.coverImageUrl ? [article.coverImageUrl] : undefined;

    return {
        title: `${article.title} | ${SITE_NAME}`,
        description: article.summary ?? undefined,
        alternates: { canonical: path },
        openGraph: {
            type: "article",
            siteName: SITE_NAME,
            url: path,
            title: article.title,
            description: article.summary ?? undefined,
            publishedTime: article.publishedAt,
            modifiedTime: article.updatedAt ?? article.publishedAt,
            authors: article.authorName ? [article.authorName] : undefined,
            section: article.category,
            images,
        },
        twitter: {
            card: "summary_large_image",
            title: article.title,
            description: article.summary ?? undefined,
            images,
        },
    };
}

export default async function ArticlePage({
                                              params,
                                          }: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const article = await getArticle(slug);
    if (!article) notFound();

    const related = (await getArticles({ category: article.categorySlug, size: 5 }))
        .filter((a) => a.id !== article.id)
        .slice(0, 3);

    const isHtml = /<\/?[a-z][\s\S]*>/i.test(article.body);

    const url = `${SITE_URL}/article/${article.slug}`;
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        headline: article.title.slice(0, 110),
        description: article.summary ?? undefined,
        image: article.coverImageUrl ? [article.coverImageUrl] : undefined,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt ?? article.publishedAt,
        articleSection: article.category,
        author: article.authorName
            ? [{ "@type": "Person", name: article.authorName }]
            : [{ "@type": "Organization", name: SITE_NAME }],
        publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    };

    return (
        <article className="mx-auto max-w-3xl px-4 py-8">
            <ViewTracker slug={article.slug} />
            <script
                type="application/ld+json"
                // "<" is escaped so a headline can never close the script tag early
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
            />

            <Link href={`/category/${article.categorySlug}`}
                  className="text-xs font-bold uppercase text-red-600 hover:underline">
                {article.category}{article.stateCode ? ` · ${article.stateCode}` : ""}
            </Link>

            <h1 className="mt-2 text-3xl font-extrabold leading-tight md:text-4xl">{article.title}</h1>
            {article.summary && <p className="mt-3 text-lg text-neutral-600">{article.summary}</p>}

            <p className="mt-4 text-sm text-neutral-500">
                {article.authorName ? `By ${article.authorName} · ` : ""}
                {fullDate(article.publishedAt)} · {readingTime(article.body)} min read
            </p>

            {article.coverImageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={article.coverImageUrl} alt={article.title}
                     className="mt-6 w-full rounded object-cover" />
            )}

            <div className="article-body mt-6 text-lg leading-relaxed">
                {isHtml ? (
                    <div dangerouslySetInnerHTML={{ __html: cleanHtml(article.body) }} />
                ) : (
                    article.body.split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)
                )}
            </div>

            <div className="mt-8 border-t pt-4">
                <ShareBar title={article.title} path={`/article/${article.slug}`} />
            </div>
            <Comments slug={article.slug} />

            {related.length > 0 && (
                <section className="mt-12">
                    <h2 className="mb-4 border-b-2 border-red-600 pb-1 text-sm font-bold uppercase">
                        More in {article.category}
                    </h2>
                    <div className="grid gap-6 sm:grid-cols-3">
                        {related.map((a) => <ArticleCard key={a.id} article={a} />)}
                    </div>
                </section>
            )}
        </article>
    );
}