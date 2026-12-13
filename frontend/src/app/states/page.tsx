import Link from "next/link";
import type { Metadata } from "next";
import { SITE_NAME, getStateCounts } from "@/lib/api";
import { STATE_NAMES } from "@/lib/states";

export const metadata: Metadata = {
    title: `Local news by state | ${SITE_NAME}`,
    description: "Browse the latest news from every U.S. state.",
};

export default async function StatesPage() {
    const counts = await getStateCounts();
    const byCode = new Map(counts.map((c) => [c.code, c.count]));

    return (
        <div className="mx-auto max-w-6xl px-4 py-8">
            <h1 className="mb-6 border-b-2 border-red-600 pb-2 text-3xl font-extrabold">Local news by state</h1>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {Object.entries(STATE_NAMES).map(([code, name]) => {
                    const count = byCode.get(code) ?? 0;
                    return count > 0 ? (
                        <Link key={code} href={`/state/${code.toLowerCase()}`}
                              className="rounded border p-4 hover:border-red-600">
                            <p className="font-bold">{name}</p>
                            <p className="text-xs text-red-600">{count} {count === 1 ? "story" : "stories"}</p>
                        </Link>
                    ) : (
                        <div key={code} className="rounded border border-dashed p-4 text-neutral-400">
                            <p className="font-bold">{name}</p>
                            <p className="text-xs">No stories yet</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}