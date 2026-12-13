import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/api";
import { CONTACT_EMAIL, LAST_UPDATED } from "@/lib/site";

export const metadata: Metadata = {
    title: `Corrections policy | ${SITE_NAME}`,
    description: "How we handle errors and corrections.",
};

export default function CorrectionsPage() {
    return (
        <LegalPage title="Corrections policy" updated={LAST_UPDATED}>
            <p>
                Accuracy matters to us. If we publish something that is wrong, we correct it promptly and
                openly.
            </p>
            <h2>How corrections work</h2>
            <ul>
                <li>Factual errors are fixed in the story and noted at the bottom of the article.</li>
                <li>Significant changes to a published story are marked as updates.</li>
                <li>We do not quietly remove stories to hide mistakes.</li>
            </ul>
            <h2>Report an error</h2>
            <p>
                Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the link to the story and
                a description of the problem.
            </p>
        </LegalPage>
    );
}