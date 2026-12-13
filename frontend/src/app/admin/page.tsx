"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { AdminArticle, AuthUser, Status, adminFetch, canPublish } from "@/lib/admin";

const TABS: { label: string; value: Status | "" }[] = [
    { label: "All", value: "" },
    { label: "Drafts", value: "DRAFT" },
    { label: "In review", value: "REVIEW" },
    { label: "Scheduled", value: "SCHEDULED" },
    { label: "Published", value: "PUBLISHED" },
];

const BADGE: Record<Status, string> = {
    DRAFT: "bg-neutral-200 text-neutral-700",
    REVIEW: "bg-amber-100 text-amber-800",
    SCHEDULED: "bg-blue-100 text-blue-800",
    PUBLISHED: "bg-green-100 text-green-800",
};

function Dashboard({ user }: { user: AuthUser }) {
    const staff = canPublish(user.role);
    const [status, setStatus] = useState<Status | "">("");
    const [page, setPage] = useState(0);
    const [items, setItems] = useState<AdminArticle[]>([]);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const load = useCallback(async () => {
        setLoading(true);
        setError("");
        try {
            const q = new URLSearchParams({ page: String(page), size: "15" });
            if (status && staff) q.set("status", status);
            const data = await adminFetch<{
                content: AdminArticle[];
                totalPages?: number;
                page?: { totalPages?: number };
            }>(`/api/admin/articles?${q}`);
            setItems(data.content ?? []);
            setTotalPages(data.totalPages ?? data.page?.totalPages ?? 1);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setLoading(false);
        }
    }, [page, status, staff]);

    useEffect(() => { load(); }, [load]);

    async function act(id: number, action: "publish" | "unpublish" | "delete") {
        if (action === "delete" && !confirm("Delete this article permanently?")) return;
        try {
            if (action === "delete") {
                await adminFetch(`/api/admin/articles/${id}`, { method: "DELETE" });
            } else {
                await adminFetch(`/api/admin/articles/${id}/${action}`, { method: "POST" });
            }
            load();
        } catch (e) {
            setError((e as Error).message);
        }
    }

    const link = "text-sm font-semibold hover:underline";

    return (
        <div>
            <div className="mb-4 flex items-center justify-between">
                <h1 className="text-2xl font-extrabold">{staff ? "All articles" : "My articles"}</h1>
                <Link href="/admin/new" className="rounded bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">
                    + New article
                </Link>
            </div>

            {staff && (
                <div className="mb-4 flex flex-wrap gap-2">
                    {TABS.map((t) => (
                        <button key={t.label} onClick={() => { setStatus(t.value); setPage(0); }}
                                className={`rounded-full border px-3 py-1 text-sm ${
                                    status === t.value ? "bg-neutral-900 text-white" : "bg-white hover:bg-neutral-100"
                                }`}>
                            {t.label}
                        </button>
                    ))}
                </div>
            )}

            {error && <p className="mb-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}

            <div className="overflow-x-auto rounded border bg-white">
                <table className="w-full text-left text-sm">
                    <thead className="border-b bg-neutral-50 text-xs uppercase text-neutral-500">
                    <tr>
                        <th className="px-4 py-2">Headline</th>
                        <th className="px-4 py-2">Category</th>
                        <th className="px-4 py-2">Status</th>
                        <th className="px-4 py-2">Updated</th>
                        <th className="px-4 py-2">Actions</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y">
                    {loading && (
                        <tr><td colSpan={5} className="px-4 py-6 text-center text-neutral-500">Loading…</td></tr>
                    )}
                    {!loading && items.length === 0 && (
                        <tr><td colSpan={5} className="px-4 py-6 text-center text-neutral-500">No articles here yet.</td></tr>
                    )}
                    {!loading && items.map((a) => (
                        <tr key={a.id}>
                            <td className="max-w-xs px-4 py-3 font-semibold">
                                {a.title}
                                {a.breaking && <span className="ml-2 rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white">BREAKING</span>}
                            </td>
                            <td className="px-4 py-3">{a.category}</td>
                            <td className="px-4 py-3">
                                <span className={`rounded px-2 py-0.5 text-xs font-semibold ${BADGE[a.status]}`}>{a.status}</span>
                                {a.status === "SCHEDULED" && a.scheduledAt && (
                                    <div className="mt-1 text-xs text-neutral-500">{new Date(a.scheduledAt).toLocaleString()}</div>
                                )}
                            </td>
                            <td className="px-4 py-3 text-neutral-500">
                                {a.updatedAt ? new Date(a.updatedAt).toLocaleString() : "—"}
                            </td>
                            <td className="px-4 py-3">
                                <div className="flex flex-wrap gap-3">
                                    <Link href={`/admin/edit/${a.id}`} className={link}>Edit</Link>
                                    {a.status === "PUBLISHED" && (
                                        <Link href={`/article/${a.slug}`} target="_blank" className={link}>View</Link>
                                    )}
                                    {staff && a.status !== "PUBLISHED" && (
                                        <button onClick={() => act(a.id, "publish")} className={`${link} text-green-700`}>Publish</button>
                                    )}
                                    {staff && a.status === "PUBLISHED" && (
                                        <button onClick={() => act(a.id, "unpublish")} className={`${link} text-amber-700`}>Unpublish</button>
                                    )}
                                    {staff && (
                                        <button onClick={() => act(a.id, "delete")} className={`${link} text-red-600`}>Delete</button>
                                    )}
                                </div>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {totalPages > 1 && (
                <div className="mt-4 flex items-center justify-between text-sm">
                    <button disabled={page === 0} onClick={() => setPage(page - 1)}
                            className="rounded border bg-white px-3 py-1 disabled:opacity-40">← Previous</button>
                    <span className="text-neutral-500">Page {page + 1} of {totalPages}</span>
                    <button disabled={page + 1 >= totalPages} onClick={() => setPage(page + 1)}
                            className="rounded border bg-white px-3 py-1 disabled:opacity-40">Next →</button>
                </div>
            )}
        </div>
    );
}

export default function AdminHome() {
    return <AdminShell>{(user) => <Dashboard user={user} />}</AdminShell>;
}