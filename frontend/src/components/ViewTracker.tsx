"use client";

import { useEffect } from "react";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8080";

export default function ViewTracker({ slug }: { slug: string }) {
    useEffect(() => {
        fetch(`${API}/api/views/${encodeURIComponent(slug)}`, {
            method: "POST",
            keepalive: true,
        }).catch(() => {});
    }, [slug]);

    return null;
}