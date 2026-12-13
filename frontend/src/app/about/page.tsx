import Link from "next/link";
import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/api";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
    title: `About us | ${SITE_NAME}`,
    description: `About ${SITE_NAME}: who we are and how we work.`,
};

export default function AboutPage() {
    return (
        <LegalPage title={`About ${SITE_NAME}`}>
            <p>
                {SITE_NAME} covers U.S. news, politics, business, technology, sports, entertainment and
                health, with local stories from across the states.
            </p>
            <h2>Who we are</h2>
            <p>[Describe your team, your mission, and where you are based.]</p>
            <h2>Our standards</h2>
            <p>
                We aim to publish accurate, clearly sourced stories. When we get something wrong, we fix it
                and say so. Read our <Link href="/corrections">corrections policy</Link>.
            </p>
            <h2>Contact us</h2>
            <p>
                Tips, questions and feedback: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
        </LegalPage>
    );
}