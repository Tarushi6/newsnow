import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/api";
import { CONTACT_EMAIL, LAST_UPDATED, LEGAL_NAME } from "@/lib/site";

export const metadata: Metadata = {
    title: `Privacy Policy | ${SITE_NAME}`,
    description: `How ${SITE_NAME} collects, uses and protects your information.`,
};

export default function PrivacyPage() {
    return (
        <LegalPage title="Privacy Policy" updated={LAST_UPDATED}>
            <p>
                This policy explains what {LEGAL_NAME} (&quot;we&quot;, &quot;us&quot;) collects when you use{" "}
                {SITE_NAME}, how we use it, and the choices you have.
            </p>

            <h2>Information we collect</h2>
            <ul>
                <li>
                    <strong>Account information.</strong> If you create an account to comment: your name, email
                    address and a password (stored only in scrambled, one-way hashed form).
                </li>
                <li>
                    <strong>Comments.</strong> What you write, the time, and your name, which is shown publicly
                    next to your comment.
                </li>
                <li>
                    <strong>Technical information.</strong> Your IP address and browser type, used for security,
                    preventing abuse and counting article views. Our servers and hosting providers may keep
                    standard access logs.
                </li>
                <li>
                    <strong>Browser storage.</strong> See below.
                </li>
            </ul>

            <h2>Cookies and browser storage</h2>
            <p>
                We do not use advertising cookies, analytics trackers or social media tracking pixels. We use
                your browser&apos;s local storage only to keep you signed in, remember your choices (such as dark
                mode and saved stories), and remember that you dismissed our privacy notice. You can clear this at
                any time in your browser settings, and signing out removes your sign-in.
            </p>

            <h2>How we use information</h2>
            <ul>
                <li>To run the site, show comments and keep accounts secure.</li>
                <li>To prevent spam, abuse and repeated login attempts.</li>
                <li>To understand which stories are read so we can show trending stories.</li>
                <li>To respond to your messages and privacy requests.</li>
            </ul>

            <h2>Sharing</h2>
            <p>
                We do not sell your personal information, and we do not share it for cross-context behavioral
                advertising. We use service providers (for example website hosting and email) who process
                information on our behalf, and we may disclose information when the law requires it or to protect
                the safety and security of our users. If this ever changes, we will update this policy and give you
                the choice to opt out.
            </p>

            <h2>How long we keep it</h2>
            <p>
                Account information and comments are kept until you ask us to delete them. Temporary security and
                view-counting data is kept for minutes to hours. Server logs are kept for a limited time for
                security and troubleshooting.
            </p>

            <h2>Your rights</h2>
            <p>
                Depending on where you live, including California, you may have the right to know what personal
                information we hold about you, to ask us to correct or delete it, and not to be treated unfairly for
                using these rights. To make a request, email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> from the address on your account. We may need
                to verify your identity before acting on a request.
            </p>

            <h2>Children</h2>
            <p>
                {SITE_NAME} is not directed to children under 13, and we do not knowingly collect their personal
                information. If you believe a child has given us information, contact us and we will delete it.
            </p>

            <h2>Security</h2>
            <p>
                We use reasonable measures to protect your information, but no online service can guarantee absolute
                security.
            </p>

            <h2>Changes</h2>
            <p>We may update this policy. The date at the top shows when it last changed.</p>

            <h2>Contact</h2>
            <p>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
        </LegalPage>
    );
}