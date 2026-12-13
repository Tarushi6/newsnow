"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES } from "@/lib/api";
import { AdminArticle, AuthUser, Status, adminFetch, canPublish } from "@/lib/admin";
import RichEditor from "./RichEditor";
import ImageUploadButton from "./ImageUploadButton";

const STATES = ["AL","AK","AZ","AR","CA","CO","CT","DE","DC","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY"];

function toLocalInput(iso: string | null): string {
    if (!iso) return "";
    const d = new Date(iso);
    const p = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

const input = "w-full rounded border bg-white px-3 py-2 text-sm";
const label = "mb-1 block text-xs font-bold uppercase text-neutral-500";

export default function ArticleForm({ user, article }: { user: AuthUser; article?: AdminArticle }) {
    const staff = canPublish(user.role);

    const [title, setTitle] = useState(article?.title ?? "");
    const [summary, setSummary] = useState(article?.summary ?? "");
    const [body, setBody] = useState(article?.body ?? "");
    const [category, setCategory] = useState(article?.categorySlug ?? CATEGORIES[0].slug);
    const [stateCode, setStateCode] = useState(article?.stateCode ?? "");
    const [authorName, setAuthorName] = useState(article?.authorName ?? user.name);
    const [cover, setCover] = useState(article?.coverImageUrl ?? "");
    const [breaking, setBreaking] = useState(article?.breaking ?? false);
    const [featured, setFeatured] = useState(article?.featured ?? false);
    const [status, setStatus] = useState<Status>(article?.status ?? "DRAFT");
    const [scheduledAt, setScheduledAt] = useState(toLocalInput(article?.scheduledAt ?? null));
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [done, setDone] = useState(false);

    async function save(e: React.FormEvent) {
        e.preventDefault();
        if (saving) return;
        setError("");

        if (!title.trim()) return setError("Title is required.");
        if (!body.replace(/<[^>]*>/g, "").trim()) return setError("Write some article text first.");
        if (status === "SCHEDULED") {
            if (!scheduledAt) return setError("Pick a date and time to schedule.");
            if (new Date(scheduledAt).getTime() <= Date.now()) return setError("The scheduled time must be in the future.");
        }

        const payload = {
            title: title.trim(),
            summary: summary.trim() || null,
            body,
            coverImageUrl: cover.trim() || null,
            authorName: authorName.trim() || null,
            categorySlug: category,
            breaking,
            featured,
            stateCode: stateCode || null,
            status,
            scheduledAt: status === "SCHEDULED" ? new Date(scheduledAt).toISOString() : null,
        };

        setSaving(true);
        try {
            if (article) {
                await adminFetch(`/api/admin/articles/${article.id}`, { method: "PUT", body: JSON.stringify(payload) });
            } else {
                await adminFetch("/api/admin/articles", { method: "POST", body: JSON.stringify(payload) });
            }
            setDone(true);
            window.location.assign("/admin");
        } catch (err) {
            setError((err as Error).message);
            setSaving(false);
        }
    }



    return (
        <form onSubmit={save} className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
                <h1 className="text-2xl font-extrabold">{article ? "Edit article" : "New article"}</h1>

                <div>
                    <label className={label}>Headline</label>
                    <input className={`${input} text-lg font-semibold`} value={title}
                           onChange={(e) => setTitle(e.target.value)} placeholder="Write a clear headline" />
                </div>

                <div>
                    <label className={label}>Summary (shown on cards and in Google results)</label>
                    <textarea className={input} rows={2} maxLength={500} value={summary}
                              onChange={(e) => setSummary(e.target.value)} />
                </div>

                <div>
                    <label className={label}>Article</label>
                    <RichEditor initial={body} onChange={setBody} />
                </div>
            </div>

            <aside className="space-y-4">
                <div className="space-y-3 rounded border bg-white p-4">
                    <div>
                        <label className={label}>Status</label>
                        <select className={input} value={status} onChange={(e) => setStatus(e.target.value as Status)}>
                            <option value="DRAFT">Draft</option>
                            <option value="REVIEW">Ready for review</option>
                            {staff && <option value="SCHEDULED">Scheduled</option>}
                            {staff && <option value="PUBLISHED">Published</option>}
                        </select>
                        {!staff && (
                            <p className="mt-1 text-xs text-neutral-500">Authors save drafts; an editor publishes.</p>
                        )}
                    </div>

                    {status === "SCHEDULED" && (
                        <div>
                            <label className={label}>Publish at (your local time)</label>
                            <input type="datetime-local" className={input} value={scheduledAt}
                                   onChange={(e) => setScheduledAt(e.target.value)} />
                        </div>
                    )}

                    {error && <p className="rounded bg-red-50 p-2 text-sm text-red-700">{error}</p>}
                    {done && (
                        <p className="rounded bg-green-50 p-2 text-sm text-green-700">
                            Saved. <a href="/admin" className="font-semibold underline">Back to dashboard</a>
                        </p>
                    )}

                    <button type="submit" disabled={saving}
                            className="w-full rounded bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-60">
                        {saving ? "Saving…" : "Save"}
                    </button>
                    <Link href="/admin" className="block text-center text-sm text-neutral-500 hover:underline">Cancel</Link>
                </div>

                <div className="space-y-3 rounded border bg-white p-4">
                    <div>
                        <label className={label}>Category</label>
                        <select className={input} value={category} onChange={(e) => setCategory(e.target.value)}>
                            {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className={label}>State (local news)</label>
                        <select className={input} value={stateCode} onChange={(e) => setStateCode(e.target.value)}>
                            <option value="">None (national)</option>
                            {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className={label}>Byline</label>
                        <input className={input} value={authorName} onChange={(e) => setAuthorName(e.target.value)} />
                    </div>
                    <div>
                        <label className={label}>Cover image URL</label>
                        <input className={input} value={cover} onChange={(e) => setCover(e.target.value)}
                               placeholder="https://…" />
                        <div className="mt-2">
                            <ImageUploadButton onUploaded={setCover} label="Upload cover image" />
                        </div>
                        {cover && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={cover} alt="" className="mt-2 aspect-video w-full rounded object-cover" />
                        )}
                    </div>
                    <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" checked={breaking} onChange={(e) => setBreaking(e.target.checked)} />
                        Breaking news (red ticker)
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
                        Featured (homepage hero)
                    </label>
                </div>
            </aside>
        </form>
    );
}