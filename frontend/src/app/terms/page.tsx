import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/api";
import { CONTACT_EMAIL, LAST_UPDATED, LEGAL_NAME } from "@/lib/site";

export const metadata: Metadata = {
    title: `Terms of Use | ${SITE_NAME}`,
    description: `The rules for using ${SITE_NAME}.`,
};

export default function TermsPage() {
    return (
        <LegalPage title="Terms of Use" updated={LAST_UPDATED}>
            <p>
                By using {SITE_NAME} you agree to these terms. If you do not agree, please do not use the site.
            </p>

            <h2>Using the site</h2>
            <p>
                You may read and share our content for personal, non-commercial use. Do not misuse the site, try to
                break into it, scrape it at a harmful rate, or use it for anything unlawful.
            </p>

            <h2>Accounts and comments</h2>
            <ul>
                <li>You are responsible for your account and for keeping your password safe.</li>
                <li>
                    You own your comments, and you give us permission to display them on the site. Do not post anything
                    unlawful, abusive, harassing, hateful, misleading, or that infringes someone else&apos;s rights, and no
                    spam or advertising.
                </li>
                <li>We may remove comments or accounts that break these rules, without notice.</li>
            </ul>

            <h2>Our content</h2>
            <p>
                Stories, images and other content on {SITE_NAME} belong to {LEGAL_NAME} or its licensors and are
                protected by copyright. You may not republish them without permission, apart from short quotations
                with a link back to the original.
            </p>

            <h2>Copyright complaints</h2>
            <p>
                If you believe content on the site infringes your copyright, email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the link to the content, proof that you
                own the rights, and your contact details.
            </p>

            <h2>Links to other sites</h2>
            <p>We are not responsible for the content or practices of sites we link to.</p>

            <h2>Disclaimers</h2>
            <p>
                The site is provided &quot;as is&quot;. We work hard to be accurate but do not guarantee that content is
                complete or error-free, and nothing on the site is professional, legal, financial or medical advice. To
                the fullest extent the law allows, {LEGAL_NAME} is not liable for losses arising from your use of the
                site.
            </p>

            <h2>Changes and governing law</h2>
            <p>
                We may update these terms; continued use means you accept the changes. These terms are governed by the
                laws of [your state], United States.
            </p>

            <h2>Contact</h2>
            <p>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
        </LegalPage>
    );
}