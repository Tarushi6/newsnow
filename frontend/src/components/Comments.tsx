"use client";

import { useCallback, useEffect, useState } from "react";
import { AuthUser, clearReaderAuth, getReaderAuth, login, register, setReaderAuth } from "@/lib/admin";
import { timeAgo } from "@/lib/format";

const API = process.env.NEXT_PUBLIC_API_URL ?? "https://newsnow-covi.onrender.com";

type CommentItem = { id: number; author: string; body: string; createdAt: string; mine: boolean };
type CommentPage = { content: CommentItem[]; hasMore: boolean; total: number };

export default function Comments({ slug }: { slug: string }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [items, setItems] = useState<CommentItem[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(0);
    const [hasMore, setHasMore] = useState(false);
    const [loading, setLoading] = useState(true);

    const [body, setBody] = useState("");
    const [mode, setMode] = useState<"login" | "register">("login");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const staff = user?.role === "ADMIN" || user?.role === "EDITOR";

    const authHeader = useCallback((): Record<string, string> => {
        const a = getReaderAuth();
        return a ? { Authorization: `Bearer ${a.token}` } : {};
    }, []);

    const load = useCallback(
        async (p: number, replace: boolean) => {
            try {
                const res = await fetch(`${API}/api/comments/${encodeURIComponent(slug)}?page=${p}`, {
                    cache: "no-store",
                    headers: authHeader(),
                });
                if (!res.ok) return;
                const data: CommentPage = await res.json();
                setItems((prev) => (replace ? data.content : [...prev, ...data.content]));
                setHasMore(data.hasMore);
                setTotal(data.total);
                setPage(p);
            } catch {
                /* offline: leave the list as it is */
            } finally {
                setLoading(false);
            }
        },
        [slug, authHeader]
    );

    useEffect(() => {
        setUser(getReaderAuth());
        load(0, true);
    }, [load]);

    async function submitAuth(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setBusy(true);
        try {
            const u =
                mode === "login"
                    ? await login(email.trim(), password)
                    : await register(name.trim(), email.trim(), password);
            setReaderAuth(u);
            setUser(u);
            setPassword("");
            await load(0, true); // reload so your own comments get their Delete button
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setBusy(false);
        }
    }

    async function post() {
        setError("");
        if (!body.trim()) return;
        setBusy(true);
        try {
            const res = await fetch(`${API}/api/comments/${encodeURIComponent(slug)}`, {
                method: "POST",
                headers: { "Content-Type": "application/json", ...authHeader() },
                body: JSON.stringify({ body }),
            });
            if (res.status === 401) {
                clearReaderAuth();
                setUser(null);
                setError("Your session expired. Please sign in again.");
                return;
            }
            if (!res.ok) {
                const data = await res.json().catch(() => null);
                setError(data?.message ?? "Couldn't post your comment.");
                return;
            }
            setBody("");
            await load(0, true);
        } catch {
            setError("Couldn't reach the server.");
        } finally {
            setBusy(false);
        }
    }

    async function remove(id: number) {
        if (!confirm("Delete this comment?")) return;
        const res = await fetch(`${API}/api/comments/item/${id}`, { method: "DELETE", headers: authHeader() });
        if (res.ok) {
            setItems((prev) => prev.filter((c) => c.id !== id));
            setTotal((t) => Math.max(0, t - 1));
        }
    }

    function signOut() {
        clearReaderAuth();
        setUser(null);
        load(0, true);
    }

    const input = "w-full rounded border bg-neutral-50 px-3 py-2 text-sm";

    return (
        <section className="mt-12">
            <h2 className="mb-4 border-b-2 border-red-600 pb-1 text-sm font-bold uppercase">
                Comments{total > 0 ? ` (${total})` : ""}
            </h2>

            {user ? (
                <div className="mb-8">
                    <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="text-neutral-500">Commenting as <strong>{user.name}</strong></span>
                        <button onClick={signOut} className="font-semibold text-red-600 hover:underline">Sign out</button>
                    </div>
                    <textarea className={input} rows={3} maxLength={2000} value={body}
                              onChange={(e) => setBody(e.target.value)} placeholder="Share your thoughts. Be respectful." />
                    {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
                    <button onClick={post} disabled={busy || !body.trim()}
                            className="mt-2 rounded bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60">
                        {busy ? "Posting…" : "Post comment"}
                    </button>
                </div>
            ) : (
                <form onSubmit={submitAuth} className="mb-8 space-y-3 rounded border p-4">
                    <p className="text-sm font-semibold">
                        {mode === "login" ? "Sign in to join the conversation" : "Create a free account to comment"}
                    </p>
                    {mode === "register" && (
                        <input className={input} placeholder="Your name" value={name}
                               onChange={(e) => setName(e.target.value)} required />
                    )}
                    <input className={input} type="email" placeholder="Email" value={email}
                           onChange={(e) => setEmail(e.target.value)} required />
                    <input className={input} type="password" placeholder="Password (8+ characters)" value={password}
                           onChange={(e) => setPassword(e.target.value)} required minLength={mode === "register" ? 8 : undefined} />
                    {error && <p className="text-sm text-red-600">{error}</p>}
                    <div className="flex items-center gap-4">
                        <button disabled={busy}
                                className="rounded bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60">
                            {busy ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}
                        </button>
                        <button type="button" className="text-sm font-semibold text-red-600 hover:underline"
                                onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>
                            {mode === "login" ? "New here? Create an account" : "Have an account? Sign in"}
                        </button>
                    </div>
                </form>
            )}

            {loading ? (
                <p className="text-sm text-neutral-500">Loading comments…</p>
            ) : items.length === 0 ? (
                <p className="text-sm text-neutral-500">No comments yet. Be the first.</p>
            ) : (
                <ul className="divide-y">
                    {items.map((c) => (
                        <li key={c.id} className="py-4">
                            <div className="flex items-center justify-between text-sm">
                <span>
                  <strong>{c.author}</strong>
                  <span className="ml-2 text-xs text-neutral-500">{timeAgo(c.createdAt)}</span>
                </span>
                                {(c.mine || staff) && (
                                    <button onClick={() => remove(c.id)} className="text-xs font-semibold text-red-600 hover:underline">
                                        Delete
                                    </button>
                                )}
                            </div>
                            <p className="mt-1 whitespace-pre-wrap break-words">{c.body}</p>
                        </li>
                    ))}
                </ul>
            )}

            {hasMore && (
                <button onClick={() => load(page + 1, false)}
                        className="mt-4 rounded border px-4 py-2 text-sm font-semibold hover:bg-neutral-100">
                    Load more comments
                </button>
            )}
        </section>
    );
}