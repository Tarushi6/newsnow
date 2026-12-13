"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Saved, getSaved, removeSaved } from "@/lib/bookmarks";

export default function SavedPage() {
    const [items, setItems] = useState<Saved[] | null>(null);

    useEffect(() => {
        // only internal article links are shown
        setItems(getSaved().filter((s) => s.path.startsWith("/article/")));
    }, []);

    function remove(path: string) {
        removeSaved(path);
        setItems((prev) => (prev ? prev.filter((s) => s.path !== path) : prev));
    }

    return (
        <div className="mx-auto max-w-3xl px-4 py-8">
            <h1 className="mb-2 border-b-2 border-red-600 pb-2 text-3xl font-extrabold">Saved stories</h1>
            <p className="mb-6 text-sm text-neutral-500">Saved on this device only.</p>

            {items === null ? null : items.length === 0 ? (
                <p className="py-12 text-center text-neutral-500">
                    Nothing saved yet. Use <strong>Save for later</strong> on any story.
                </p>
            ) : (
                <ul className="divide-y">
                    {items.map((s) => (
                        <li key={s.path} className="flex items-start justify-between gap-4 py-4">
                            <Link href={s.path} className="font-semibold leading-snug hover:underline">{s.title}</Link>
                            <button onClick={() => remove(s.path)}
                                    className="shrink-0 text-sm font-semibold text-red-600 hover:underline">
                                Remove
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}