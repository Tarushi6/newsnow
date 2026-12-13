"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import CookieNotice from "./CookieNotice";
import { SITE_NAME } from "@/lib/api";

const LINKS: [string, string][] = [
    ["About", "/about"],
    ["Contact", "/contact"],
    ["Corrections", "/corrections"],
    ["Privacy Policy", "/privacy"],
    ["Terms of Use", "/terms"],
];

export default function SiteFooter() {
    const pathname = usePathname();
    if (pathname.startsWith("/admin")) return null;

    return (
        <>
            <footer className="mt-16 border-t py-8 text-center text-sm text-neutral-500">
                <nav className="mb-3 flex flex-wrap justify-center gap-x-6 gap-y-2">
                    {LINKS.map(([label, href]) => (
                        <Link key={href} href={href} className="font-semibold hover:text-red-600">
                            {label}
                        </Link>
                    ))}
                </nav>
                <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
            </footer>
            <CookieNotice />
        </>
    );
}