"use client";

import { useEffect, useState } from "react";
import { isSaved, toggleSaved } from "@/lib/bookmarks";

export default function ShareBar({ title, path }: { title: string; path: string }) {
    const [copied, setCopied] = useState(false);
    const [saved, setSaved] = useState(false);
    const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
    const url = `${site}${path}`;

    useEffect(() => {
        setSaved(isSaved(path));
    }, [path]);

    async function copy() {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            /* clipboard blocked: ignore */
        }
    }

    const btn = "rounded border px-3 py-1 text-sm font-medium hover:bg-neutral-100";

    return (
        <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-neutral-500">Share</span>
            <a className={btn} target="_blank" rel="noopener noreferrer"
               href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}>
                X
            </a>
            <a className={btn} target="_blank" rel="noopener noreferrer"
               href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}>
                Facebook
            </a>
            <button onClick={copy} className={btn}>{copied ? "Copied!" : "Copy link"}</button>
            <button onClick={() => setSaved(toggleSaved(path, title))} className={btn}>
                {saved ? "Saved ✓" : "Save for later"}
            </button>
        </div>
    );
}