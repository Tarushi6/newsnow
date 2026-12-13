"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { CATEGORIES } from "@/lib/api";
import SearchBox from "./SearchBox";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();
    if (pathname.startsWith("/admin")) return null;

    const today = new Date().toLocaleDateString("en-US", {
        weekday: "long", month: "long", day: "numeric", year: "numeric",
    });

    return (
        <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
                <div>
                    <Link href="/" className="text-2xl font-extrabold tracking-tight">
                        News<span className="text-red-600">Now</span>
                    </Link>
                    <p className="hidden text-xs text-neutral-500 sm:block">{today}</p>
                </div>

                <div className="flex items-center gap-3">
                    <Link href="/saved" className="hidden text-sm font-semibold hover:text-red-600 sm:block">
                        Saved
                    </Link>
                    <ThemeToggle />
                    <SearchBox />
                    <button
                        onClick={() => setOpen(!open)}
                        className="rounded border px-3 py-1 text-sm md:hidden"
                        aria-label="Toggle menu"
                    >
                        {open ? "Close" : "Menu"}
                    </button>
                </div>
            </div>

            <nav className={`${open ? "block" : "hidden"} border-t md:block`}>
                <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-2 md:flex-row md:gap-6 md:overflow-x-auto">
                    <li>
                        <Link href="/" onClick={() => setOpen(false)}
                              className="block whitespace-nowrap py-1 text-sm font-semibold hover:text-red-600">
                            Home
                        </Link>
                    </li>
                    {CATEGORIES.map((c) => (
                        <li key={c.slug}>
                            <Link href={`/category/${c.slug}`} onClick={() => setOpen(false)}
                                  className="block whitespace-nowrap py-1 text-sm font-semibold hover:text-red-600">
                                {c.name}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <Link href="/states" onClick={() => setOpen(false)}
                              className="block whitespace-nowrap py-1 text-sm font-semibold text-red-600 hover:underline">
                            Local
                        </Link>
                    </li>
                    <li className="sm:hidden">
                        <Link href="/saved" onClick={() => setOpen(false)}
                              className="block whitespace-nowrap py-1 text-sm font-semibold hover:text-red-600">
                            Saved
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}