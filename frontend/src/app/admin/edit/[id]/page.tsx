"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import ArticleForm from "@/components/admin/ArticleForm";
import { AdminArticle, AuthUser, adminFetch } from "@/lib/admin";

function Loader({ user, id }: { user: AuthUser; id: string }) {
    const [article, setArticle] = useState<AdminArticle | null>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        adminFetch<AdminArticle>(`/api/admin/articles/${id}`)
            .then(setArticle)
            .catch((e: Error) => setError(e.message));
    }, [id]);

    if (error) return <p className="rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>;
    if (!article) return <p className="text-sm text-neutral-500">Loading…</p>;
    return <ArticleForm user={user} article={article} />;
}

export default function EditArticlePage() {
    const { id } = useParams<{ id: string }>();
    return <AdminShell>{(user) => <Loader user={user} id={id} />}</AdminShell>;
}