"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { BreakingItem } from "@/lib/api";

const API = process.env.NEXT_PUBLIC_API_URL ?? "https://newsnow-covi.onrender.com";

export default function LiveTicker({ initial }: { initial: BreakingItem[] }) {
    const pathname = usePathname();
    const hidden = pathname.startsWith("/admin");
    const [items, setItems] = useState<BreakingItem[]>(initial);

    const wrapRef = useRef<HTMLDivElement>(null); // the visible strip
    const copyRef = useRef<HTMLDivElement>(null); // one copy of the headlines
    const [motion, setMotion] = useState({ scroll: false, seconds: 25 });

    // Live updates over Server-Sent Events
    useEffect(() => {
        if (hidden) return;

        let source: EventSource | null = null;
        let opened = false;
        let timer: ReturnType<typeof setTimeout> | undefined;

        async function refresh() {
            try {
                const res = await fetch(`${API}/api/breaking`, { cache: "no-store" });
                if (res.ok) setItems(await res.json());
            } catch {
                /* keep what is on screen */
            }
        }

        // A random delay spreads the load when many readers get the same update.
        function refreshSoon() {
            clearTimeout(timer);
            timer = setTimeout(refresh, Math.random() * 3000);
        }

        function connect() {
            if (source) return;
            opened = false;
            source = new EventSource(`${API}/api/stream/breaking`);
            source.addEventListener("refresh", refreshSoon);
            source.onopen = () => {
                if (opened) refreshSoon(); // reconnected: catch up on anything missed
                opened = true;
            };
        }

        function disconnect() {
            source?.close();
            source = null;
        }

        // Hidden tabs don't hold a connection open.
        function onVisibility() {
            if (document.hidden) {
                disconnect();
            } else {
                connect();
                refreshSoon();
            }
        }

        connect();
        document.addEventListener("visibilitychange", onVisibility);
        return () => {
            clearTimeout(timer);
            document.removeEventListener("visibilitychange", onVisibility);
            disconnect();
        };
    }, [hidden]);

    // Scroll only when the headlines are wider than the screen
    useEffect(() => {
        function measure() {
            const wrap = wrapRef.current;
            const copy = copyRef.current;
            if (!wrap || !copy) return;
            const width = copy.scrollWidth;
            setMotion({
                scroll: width > wrap.clientWidth,
                seconds: Math.max(15, Math.round(width / 70)), // about 70 px per second
            });
        }
        measure();
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, [items, hidden]);

    if (hidden || items.length === 0) return null;

    const headlines = (copy: "a" | "b") =>
        items.map((a) => (
            <Link
                key={`${a.id}-${copy}`}
                href={`/article/${a.slug}`}
                tabIndex={copy === "b" ? -1 : undefined}
                className="whitespace-nowrap text-sm hover:underline"
            >
                {a.title}
            </Link>
        ));

    return (
        <div className="ticker flex items-center overflow-hidden bg-red-600 text-white">
      <span className="z-10 shrink-0 bg-red-800 px-3 py-2 text-xs font-bold uppercase tracking-wider">
        Breaking
      </span>
            <div ref={wrapRef} className="min-w-0 flex-1 overflow-hidden">
                <div
                    className={motion.scroll ? "ticker-track flex w-max" : "flex w-max"}
                    style={motion.scroll ? { animationDuration: `${motion.seconds}s` } : undefined}
                >
                    <div ref={copyRef} className="flex shrink-0 gap-10 py-2 pl-4 pr-10">
                        {headlines("a")}
                    </div>
                    {motion.scroll && (
                        <div aria-hidden="true" className="flex shrink-0 gap-10 py-2 pl-4 pr-10">
                            {headlines("b")}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}