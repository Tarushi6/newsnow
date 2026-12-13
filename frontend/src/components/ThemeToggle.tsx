"use client";

import { useEffect, useState } from "react";

const KEY = "newsnow_theme";

function readDark(): boolean {
    let stored: string | null = null;
    try { stored = localStorage.getItem(KEY); } catch { /* ignore */ }
    return stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export default function ThemeToggle() {
    const [dark, setDark] = useState<boolean | null>(null);

    useEffect(() => {
        const sync = () => setDark(readDark());
        sync();
        window.addEventListener("themechange", sync);
        return () => window.removeEventListener("themechange", sync);
    }, []);

    function toggle() {
        try { localStorage.setItem(KEY, readDark() ? "light" : "dark"); } catch { /* ignore */ }
        window.dispatchEvent(new Event("themechange"));
    }

    if (dark === null) return <span className="inline-block w-14" aria-hidden="true" />;

    return (
        <button onClick={toggle}
                aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
                className="rounded border px-3 py-1 text-sm font-semibold hover:bg-neutral-100">
            {dark ? "Light" : "Dark"}
        </button>
    );
}