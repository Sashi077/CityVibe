import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Refund Policy" };

export default function RefundPolicyPage() {
  return (
    <LegalPage title="Refund Policy" updated="November 2026">
      <LegalSection heading="General policy">
        <p>
          Tickets are non-refundable unless an event is cancelled or rescheduled
          by CITYVIBE. Please review event details carefully before purchasing.
        </p>
      </LegalSection>
      <LegalSection heading="Cancelled or rescheduled events">
        <p>
          If an event is cancelled, ticket holders will be offered a refund or
          credit. If an event is rescheduled, your ticket will remain valid for
          the new date unless otherwise stated.
        </p>
      </LegalSection>
      <LegalSection heading="Ticket transfers">
        <p>
          If you can’t attend, you may transfer your ticket to another person.
          The attendee must bring a valid photo ID and meet the event age
          requirement (18+).
        </p>
      </LegalSection>
      <LegalSection heading="Contact">
        <p>
          For refund or transfer help, contact{" "}
          <a href="mailto:hello@cityvibe.com" className="text-[#91a8ff] underline underline-offset-4">
            hello@cityvibe.com
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
