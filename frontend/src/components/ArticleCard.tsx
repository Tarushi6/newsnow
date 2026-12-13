
import Link from "next/link";
import type { Article } from "@/lib/api";
import { timeAgo } from "@/lib/format";

export default function ArticleCard({ article }: { article: Article }) {
    return (
        <Link href={`/article/${article.slug}`} className="group block">
            {article.coverImageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={article.coverImageUrl} alt={article.title}
                     className="mb-3 aspect-video w-full rounded object-cover" />
            ) : (
                <div className="mb-3 aspect-video w-full rounded bg-gradient-to-br from-neutral-200 to-neutral-300" />
            )}
            <p className="text-xs font-bold uppercase text-red-600">
                {article.category}{article.stateCode ? ` · ${article.stateCode}` : ""}
            </p>
            <h3 className="mt-1 text-lg font-bold leading-snug group-hover:underline">
                {article.title}
            </h3>
            {article.summary && (
                <p className="mt-1 line-clamp-2 text-sm text-neutral-600">{article.summary}</p>
            )}
            <p className="mt-2 text-xs text-neutral-500">
                {article.authorName ? `${article.authorName} · ` : ""}{timeAgo(article.publishedAt)}
            </p>
        </Link>
    );
}