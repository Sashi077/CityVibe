import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Cookie Policy" };

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie Policy" updated="November 2026">
      <LegalSection heading="What are cookies?">
        <p>
          Cookies are small text files stored on your device that help websites
          function and understand how visitors use them.
        </p>
      </LegalSection>
      <LegalSection heading="How we use cookies">
        <p>
          We may use essential cookies to keep the site working properly and
          analytics cookies to understand site usage and improve the experience.
          You can control cookies through your browser settings.
        </p>
      </LegalSection>
      <LegalSection heading="Contact">
        <p>
          For questions about cookies, contact{" "}
          <a href="mailto:hello@cityvibe.com" className="text-[#91a8ff] underline underline-offset-4">
            hello@cityvibe.com
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
