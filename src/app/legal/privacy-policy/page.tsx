import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="November 2026">
      <LegalSection heading="Overview">
        <p>
          CITYVIBE respects your privacy. This policy explains how we collect,
          use, and protect your personal information when you visit our website,
          buy tickets, or contact us.
        </p>
      </LegalSection>
      <LegalSection heading="Information we collect">
        <p>
          We may collect your name, email address, phone number, and message
          details when you contact us or join our newsletter. When you request
          tickets, we may collect information needed to process your request.
        </p>
      </LegalSection>
      <LegalSection heading="How we use your information">
        <p>
          We use your information to respond to enquiries, manage ticket
          requests, send event updates you opted into, and improve our events and
          services. We do not sell your personal data.
        </p>
      </LegalSection>
      <LegalSection heading="Contact">
        <p>
          For privacy-related questions, contact us at{" "}
          <a href="mailto:hello@cityvibe.com" className="text-[#91a8ff] underline underline-offset-4">
            hello@cityvibe.com
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
