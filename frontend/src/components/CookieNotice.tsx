"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "newsnow_notice_ok";

export default function CookieNotice() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        try {
            if (!localStorage.getItem(KEY)) setShow(true);
        } catch {
            /* storage blocked: skip the notice */
        }
    }, []);

    if (!show) return null;

    function accept() {
        try {
            localStorage.setItem(KEY, "1");
        } catch {
            /* ignore */
        }
        setShow(false);
    }

    return (
        <div role="dialog" aria-label="Privacy notice"
             className="fixed inset-x-0 bottom-0 z-50 border-t bg-white p-4 shadow-lg">
            <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                <p>
                    We use your browser&apos;s storage only to keep you signed in and remember your choices, like dark mode
                    and saved stories. We don&apos;t run ads or third-party trackers. See our{" "}
                    <Link href="/privacy" className="font-semibold text-red-600 underline">Privacy Policy</Link>.
                </p>
                <button onClick={accept}
                        className="shrink-0 rounded bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700">
                    Got it
                </button>
            </div>
        </div>
    );
}