import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/api";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
    title: `Contact | ${SITE_NAME}`,
    description: `How to reach the ${SITE_NAME} team.`,
};

export default function ContactPage() {
    return (
        <LegalPage title="Contact us">
            <h2>General enquiries, tips and feedback</h2>
            <p>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
            <h2>Corrections</h2>
            <p>Found an error? Email us with the link to the story and what needs fixing.</p>
            <h2>Privacy requests</h2>
            <p>
                To access or delete your account data, email us from the address on your account and put
                &quot;Privacy request&quot; in the subject line.
            </p>
            <h2>Mailing address</h2>
            <p>[Your business name and mailing address]</p>
        </LegalPage>
    );
}