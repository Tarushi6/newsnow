import Link from "next/link";
import { getArticles } from "@/lib/api";
import { timeAgo } from "@/lib/format";
import ArticleCard from "@/components/ArticleCard";


import StateStrip from "@/components/StateStrip";
import TrendingList from "@/components/TrendingList";

export default async function Home() {
    const articles = await getArticles({ size: 30 }); // newest first

    if (articles.length === 0) {
        return (
            <div className="mx-auto max-w-6xl px-4 py-24 text-center text-neutral-500">
                <p className="text-lg font-semibold">No stories to show yet.</p>
                <p className="mt-2 text-sm">Check that the backend is running and that at least one article is published.</p>
            </div>
        );
    }

    const hero = articles.find((a) => a.featured) ?? articles[0];
    const others = articles.filter((a) => a.id !== hero.id);
    const topStories = others.filter((a) => a.featured).slice(0, 4); // editors' picks
    const pickedIds = new Set(topStories.map((a) => a.id));
    const latest = others.filter((a) => !pickedIds.has(a.id)).slice(0, 12); // always the newest
    const breaking = articles.filter((a) => a.breaking);

    return (
        <>


            <div className="mx-auto max-w-6xl px-4 py-8">
                <section className="grid gap-8 lg:grid-cols-3">
                    {/* Hero */}
                    <Link
                        href={`/article/${hero.slug}`}
                        className={`group ${topStories.length > 0 ? "lg:col-span-2" : "lg:col-span-3"}`}
                    >
                        {hero.coverImageUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={hero.coverImageUrl} alt={hero.title}
                                 className="mb-4 aspect-video w-full rounded object-cover" />
                        ) : (
                            <div className="mb-4 aspect-video w-full rounded bg-gradient-to-br from-neutral-800 to-neutral-600" />
                        )}
                        <p className="text-xs font-bold uppercase text-red-600">{hero.category}</p>
                        <h1 className="mt-1 text-3xl font-extrabold leading-tight group-hover:underline md:text-4xl">
                            {hero.title}
                        </h1>
                        {hero.summary && <p className="mt-2 text-neutral-600">{hero.summary}</p>}
                        <p className="mt-2 text-xs text-neutral-500">
                            {hero.authorName ? `${hero.authorName} · ` : ""}{timeAgo(hero.publishedAt)}
                        </p>
                    </Link>

                    {/* Top stories (featured picks) */}
                    {topStories.length > 0 && (
                        <aside>
                            <h2 className="mb-3 border-b-2 border-red-600 pb-1 text-sm font-bold uppercase">Top stories</h2>
                            <ul className="divide-y">
                                {topStories.map((a) => (
                                    <li key={a.id} className="py-3">
                                        <Link href={`/article/${a.slug}`} className="group block">
                                            <p className="text-xs font-bold uppercase text-red-600">{a.category}</p>
                                            <p className="font-semibold leading-snug group-hover:underline">{a.title}</p>
                                            <p className="mt-1 text-xs text-neutral-500">{timeAgo(a.publishedAt)}</p>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </aside>
                    )}
                </section>
                <StateStrip />
                <TrendingList />

                {/* Latest news: newest first */}
                {latest.length > 0 && (
                    <section className="mt-12">
                        <h2 className="mb-4 border-b-2 border-red-600 pb-1 text-sm font-bold uppercase">Latest news</h2>
                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {latest.map((a) => <ArticleCard key={a.id} article={a} />)}
                        </div>
                    </section>
                )}
            </div>
        </>
    );
}