import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" updated="November 2026">
      <LegalSection heading="Use of this website">
        <p>
          By accessing this website, you agree to use it lawfully and
          respectfully. Content on this site is owned by CITYVIBE and may not be
          reproduced without permission.
        </p>
      </LegalSection>
      <LegalSection heading="Events and tickets">
        <p>
          All CITYVIBE events are strictly 18+. A valid government-issued photo
          ID may be required for entry. Event details, lineups, and venues are
          subject to change when necessary.
        </p>
      </LegalSection>
      <LegalSection heading="Code of conduct">
        <p>
          We are committed to safe, welcoming dancefloors. Harassment,
          discrimination, or unsafe behavior will not be tolerated and may result
          in removal from an event without refund.
        </p>
      </LegalSection>
      <LegalSection heading="Contact">
        <p>
          Questions about these terms? Email{" "}
          <a href="mailto:hello@cityvibe.com" className="text-[#91a8ff] underline underline-offset-4">
            hello@cityvibe.com
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
