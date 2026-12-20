
import Link from "next/link";

const nav = [
  { href: "/events", label: "Events" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/login", label: "Login" },
];

const legal = [
  { href: "/legal/privacy-policy", label: "Privacy Policy" },
  { href: "/legal/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/legal/cookie-policy", label: "Cookie Policy" },
  { href: "/legal/refund-policy", label: "Refund Policy" },
];

export function Footer() {
  return (
    <footer className="bg-[#070b20] border-t border-white/10">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="font-logo text-5xl sm:text-6xl tracking-[0.06em] text-white hover:text-[#91a8ff] transition-colors inline-block"
            >
              CITYVIBE
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-7 text-[#987654]">
              Your destination for discovering music events, live performances,
              concerts, and DJ nights. Connecting music lovers with the vibrant
              music scene of Pokhara, Nepal.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white transition-colors hover:text-[#91a8ff]"
              >
                Instagram
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white transition-colors hover:text-[#91a8ff]"
              >
                Facebook
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white transition-colors hover:text-[#91a8ff]"
              >
                YouTube
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#987654] mb-5">
              Navigate
            </p>
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[15px] text-white hover:text-[#91a8ff] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#987654] mb-5">
              Legal
            </p>
            <ul className="space-y-3">
              {legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[15px] text-white hover:text-[#91a8ff] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#987654] mb-5">
              Contact
            </p>
            <ul className="space-y-3 text-[15px] text-white">
              <li>
                <a
                  href="mailto:hello@cityvibe.com"
                  className="hover:text-[#91a8ff] transition-colors"
                >
                  hello@cityvibe.com
                </a>
              </li>
              <li>
                <a
                  href="mailto:artists@cityvibe.com"
                  className="hover:text-[#987654] transition-colors"
                >
                  artists@cityvibe.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+97761450000"
                  className="hover:text-[#987654] transition-colors"
                >
                  +977 61 450 000
                </a>
              </li>
              <li className="pt-2 text-[#987654]">
                Lakeside, Pokhara 33700
                <br />
                Nepal
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-black/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-[#987654]">
            © CITYVIBE. All rights reserved.
          </p>
          <p className="text-sm text-[#987654]">
            Discover the music. Feel the vibe.{" "}
            <span className="text-[#987654]">Pokhara, Nepal.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
