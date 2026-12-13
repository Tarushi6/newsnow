"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL ?? "https://newsnow-covi.onrender.com";

type Suggestion = { title: string; slug: string; category: string };

export default function SearchBox() {
    const router = useRouter();
    const [q, setQ] = useState("");
    const [items, setItems] = useState<Suggestion[]>([]);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(-1);
    const boxRef = useRef<HTMLDivElement>(null);

    const term = q.trim();
    const shown = term.length >= 2 ? items : [];

    // Fetch suggestions (debounced, cancels stale requests)
    useEffect(() => {
        if (term.length < 2) return;
        const ctrl = new AbortController();
        const timer = setTimeout(async () => {
            try {
                const res = await fetch(`${API}/api/search/suggest?q=${encodeURIComponent(term)}`, {
                    signal: ctrl.signal,
                });
                if (!res.ok) return;
                setItems(await res.json());
                setActive(-1);
            } catch {
                /* cancelled or offline */
            }
        }, 250);
        return () => {
            clearTimeout(timer);
            ctrl.abort();
        };
    }, [term]);

    // Close the dropdown when clicking elsewhere
    useEffect(() => {
        function onDown(e: MouseEvent) {
            if (!boxRef.current?.contains(e.target as Node)) setOpen(false);
        }
        document.addEventListener("mousedown", onDown);
        return () => document.removeEventListener("mousedown", onDown);
    }, []);

    function goSearch() {
        if (!term) return;
        setOpen(false);
        router.push(`/search?q=${encodeURIComponent(term)}`);
    }

    function onKeyDown(e: React.KeyboardEvent) {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
            setActive((i) => Math.min(i + 1, shown.length - 1));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((i) => Math.max(i - 1, -1));
        } else if (e.key === "Escape") {
            setOpen(false);
        } else if (e.key === "Enter") {
            e.preventDefault();
            if (active >= 0 && shown[active]) {
                setOpen(false);
                router.push(`/article/${shown[active].slug}`);
            } else {
                goSearch();
            }
        }
    }

    return (
        <div ref={boxRef} className="relative w-44 sm:w-72">
            <input
                value={q}
                onChange={(e) => { setQ(e.target.value); setOpen(true); }}
                onFocus={() => setOpen(true)}
                onKeyDown={onKeyDown}
                placeholder="Search news"
                aria-label="Search news"
                className="w-full rounded-full border bg-neutral-50 px-4 py-1.5 text-sm outline-none focus:border-red-500"
            />

            {open && term.length >= 2 && (
                <div className="absolute right-0 z-50 mt-2 w-[min(90vw,22rem)] overflow-hidden rounded border bg-white shadow-lg">
                    {shown.map((s, i) => (
                        <Link
                            key={s.slug}
                            href={`/article/${s.slug}`}
                            onClick={() => setOpen(false)}
                            className={`block px-4 py-2 text-sm ${i === active ? "bg-neutral-100" : "hover:bg-neutral-50"}`}
                        >
                            <span className="block font-semibold leading-snug">{s.title}</span>
                            <span className="text-xs uppercase text-red-600">{s.category}</span>
                        </Link>
                    ))}
                    <button
                        type="button"
                        onClick={goSearch}
                        className="block w-full border-t bg-neutral-50 px-4 py-2 text-left text-sm font-semibold hover:bg-neutral-100"
                    >
                        See all results for “{term}”
                    </button>
                </div>
            )}
        </div>
    );
}