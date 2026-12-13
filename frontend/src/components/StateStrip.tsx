import Link from "next/link";
import { getStateCounts } from "@/lib/api";
import { STATE_NAMES } from "@/lib/states";

export default async function StateStrip() {
    const counts = await getStateCounts();
    if (counts.length === 0) return null;

    return (
        <section className="mt-12">
            <div className="mb-3 flex items-end justify-between border-b-2 border-red-600 pb-1">
                <h2 className="text-sm font-bold uppercase">Local news by state</h2>
                <Link href="/states" className="text-xs font-semibold text-red-600 hover:underline">
                    All states →
                </Link>
            </div>
            <div className="flex flex-wrap gap-2">
                {counts.map((c) => (
                    <Link key={c.code} href={`/state/${c.code.toLowerCase()}`}
                          className="rounded-full border px-3 py-1 text-sm hover:border-red-600 hover:text-red-600">
                        {STATE_NAMES[c.code] ?? c.code} <span className="text-neutral-400">{c.count}</span>
                    </Link>
                ))}
            </div>
        </section>
    );
}