"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { login, setAuth } from "@/lib/admin";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    async function submit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setBusy(true);
        try {
            setAuth(await login(email.trim(), password));
            router.push("/admin");
        } catch (err) {
            setError((err as Error).message);
            setBusy(false);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
            <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded border bg-white p-6">
                <h1 className="text-xl font-extrabold">News<span className="text-red-600">Now</span> newsroom</h1>
                <input className="w-full rounded border px-3 py-2 text-sm" type="email" placeholder="Email"
                       value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input className="w-full rounded border px-3 py-2 text-sm" type="password" placeholder="Password"
                       value={password} onChange={(e) => setPassword(e.target.value)} required />
                {error && <p className="rounded bg-red-50 p-2 text-sm text-red-700">{error}</p>}
                <button disabled={busy}
                        className="w-full rounded bg-red-600 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-60">
                    {busy ? "Signing in…" : "Sign in"}
                </button>
            </form>
        </div>
    );
}
