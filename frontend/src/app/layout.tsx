import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import BreakingBar from "@/components/BreakingBar";
import SiteFooter from "@/components/SiteFooter";
import ThemeSync from "@/components/ThemeSync";
import { SITE_NAME, SITE_URL } from "@/lib/api";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: `${SITE_NAME}: U.S. news, politics, business and more`,
    description: "Breaking news and top stories from across the United States.",
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US" },
    twitter: { card: "summary_large_image" },
};

// Runs before the page paints, so there is no light-to-dark flash.
const themeScript = `(function(){try{var t=localStorage.getItem("newsnow_theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d&&location.pathname.indexOf("/admin")!==0){document.documentElement.classList.add("dark");}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
        <head>
            <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        </head>
        <body className="min-h-screen bg-white text-neutral-900 antialiased">
        <ThemeSync />
        <Header />
        <BreakingBar />
        <main>{children}</main>
        <SiteFooter />
        </body>
        </html>
    );
}