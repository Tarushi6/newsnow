"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const KEY = "newsnow_theme";

export default function ThemeSync() {
    const pathname = usePathname();

    useEffect(() => {
        function apply() {
            let stored: string | null = null;
            try { stored = localStorage.getItem(KEY); } catch { /* ignore */ }
            const dark = stored
                ? stored === "dark"
                : window.matchMedia("(prefers-color-scheme: dark)").matches;
            document.documentElement.classList.toggle("dark", dark && !pathname.startsWith("/admin"));
        }
        apply();
        window.addEventListener("themechange", apply);
        return () => window.removeEventListener("themechange", apply);
    }, [pathname]);

    return null;
}