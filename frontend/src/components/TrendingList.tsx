import Link from "next/link";
import { getTrending } from "@/lib/api";

export default async function TrendingList() {
    const items = await getTrending(5);
    if (items.length === 0) return null;

    return (
        <section className="mt-12">
            <h2 className="mb-3 border-b-2 border-red-600 pb-1 text-sm font-bold uppercase">Trending now</h2>
            <ol className="grid gap-x-8 gap-y-4 md:grid-cols-2">
                {items.map((a, i) => (
                    <li key={a.id} className="flex gap-4">
                        <span className="text-3xl font-extrabold leading-none text-neutral-300">{i + 1}</span>
                        <Link href={`/article/${a.slug}`} className="group">
                            <span className="block text-xs font-bold uppercase text-red-600">{a.category}</span>
                            <span className="font-semibold leading-snug group-hover:underline">{a.title}</span>
                        </Link>
                    </li>
                ))}
            </ol>
        </section>
    );
}