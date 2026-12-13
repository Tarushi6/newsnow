"use client";

import { useRef, useState } from "react";
import { uploadImage } from "@/lib/admin";

export default function ImageUploadButton({
                                              onUploaded,
                                              label = "Upload image",
                                              buttonClass = "rounded border bg-white px-3 py-1.5 text-sm font-semibold hover:bg-neutral-100",
                                          }: {
    onUploaded: (url: string) => void;
    label?: string;
    buttonClass?: string;
}) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    async function pick(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        e.target.value = ""; // lets you pick the same file again later
        if (!file) return;
        setError("");
        setBusy(true);
        try {
            onUploaded(await uploadImage(file));
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="inline-block">
            <input ref={inputRef} type="file" className="hidden" onChange={pick}
                   accept="image/jpeg,image/png,image/webp,image/gif" />
            <button type="button" disabled={busy} onClick={() => inputRef.current?.click()}
                    className={`${buttonClass} disabled:opacity-60`}>
                {busy ? "Uploading…" : label}
            </button>
            {error && <p className="mt-1 max-w-xs text-xs text-red-600">{error}</p>}
        </div>
    );
}