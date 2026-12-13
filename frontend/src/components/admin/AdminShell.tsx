"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AuthUser, clearAuth, getAuth } from "@/lib/admin";

export default function AdminShell({
                                       children,
                                   }: {
    children: (user: AuthUser) => React.ReactNode;
}) {
    const router = useRouter();
    const [user, setUser] = useState<AuthUser | null>(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const a = getAuth();
        if (!a) router.replace("/admin/login");
        else setUser(a);
        setReady(true);
    }, [router]);

    function logout() {
        clearAuth();
        router.push("/admin/login");
    }

    if (!ready || !user) {
        return <p className="p-8 text-sm text-neutral-500">Loading…</p>;
    }

    if (user.role === "READER") {
        return (
            <div className="mx-auto max-w-md p-8 text-center">
                <p className="font-semibold">Your account doesn&apos;t have newsroom access.</p>
                <button onClick={logout} className="mt-4 rounded border px-4 py-2 text-sm">Log out</button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-50">
            <header className="border-b bg-neutral-900 text-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
                    <div className="flex items-center gap-5 text-sm">
                        <span className="font-extrabold">News<span className="text-red-500">Now</span> Admin</span>
                        <Link href="/admin" className="hover:underline">Dashboard</Link>
                        <Link href="/admin/new" className="hover:underline">+ New article</Link>
                        <Link href="/" className="text-neutral-400 hover:underline">View site</Link>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                        <span className="hidden text-neutral-300 sm:inline">{user.name} · {user.role}</span>
                        <button onClick={logout} className="rounded border border-neutral-600 px-3 py-1 hover:bg-neutral-800">
                            Log out
                        </button>
                    </div>
                </div>
            </header>
            <div className="mx-auto max-w-6xl px-4 py-6">{children(user)}</div>
        </div>
    );
}