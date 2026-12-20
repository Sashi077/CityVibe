import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with CITYVIBE for enquiries, artist bookings, and event partnerships in Pokhara, Nepal.",
};

const contacts = [
  {
    label: "General enquiries",
    value: "hello@cityvibe.com",
    href: "mailto:hello@cityvibe.com",
  },
  {
    label: "Artist & DJ bookings",
    value: "artists@cityvibe.com",
    href: "mailto:artists@cityvibe.com",
  },
  {
    label: "Event partnerships",
    value: "partners@cityvibe.com",
    href: "mailto:partners@cityvibe.com",
  },
  {
    label: "Phone",
    value: "+977 61 450 000",
    href: "tel:+97761450000",
  },
  {
    label: "Location",
    value: "Lakeside, Pokhara, Nepal",
    href: "https://www.google.com/maps/search/?api=1&query=Lakeside%2C+Pokhara%2C+Nepal",
  },
];

export default function ContactPage() {
  return (
    <main className="flex flex-col">
      <PageHero
        eyebrow="Get in touch"
        title="Let’s make"
        titleAccent="something happen."
        description="Have a question, want to collaborate, or interested in performing at a CITYVIBE event? We’d love to hear from you."
        image="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Concert crowd under colorful lights"
      />

      <section className="bg-[#000000] py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#91a8ff] mb-4 flex items-center gap-3">
                  <span className="inline-block h-px w-8 bg-[#91a8ff]" />
                  Contact details
                </p>
                <h2 className="font-display text-5xl sm:text-6xl leading-[0.9] tracking-wide text-[#ffffff]">
                  Reach out
                  <br />
                  <span className="text-[#91a8ff]">directly.</span>
                </h2>
                <p className="mt-6 text-[#91a8ff] leading-7 max-w-md">
                  Whether it’s a ticket question, a booking inquiry, or a
                  partnership idea — our team is here to help.
                </p>
              </Reveal>

              <div className="mt-10 space-y-0 divide-y divide-white/10 border-t border-b border-white/10">
                {contacts.map((c, i) => {
                  return (
                    <Reveal key={c.label} delay={i * 0.05}>
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="group flex items-start gap-4 py-5 hover:bg-white/[0.02] transition-colors"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#91a8ff] mb-1">
                            {c.label}
                          </p>
                          <p className="text-[15px] text-[#ffffff] group-hover:text-[#91a8ff] transition-colors break-words">
                            {c.value}
                          </p>
                        </div>
                      </a>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <div className="border border-white/10 bg-[#000000735] p-7 sm:p-10">
                  <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#91a8ff] mb-3">
                    Send a message
                  </p>
                  <h3 className="font-display text-4xl sm:text-5xl tracking-wide text-[#ffffff] leading-none">
                    Tell us what you have in mind.
                  </h3>
                  <p className="mt-4 text-[#91a8ff] leading-7 max-w-xl mb-8">
                    Our team will get back to you as soon as possible.
                  </p>

                  <form className="space-y-5" action="mailto:hello@cityvibe.com" method="post" encType="text/plain">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#ffffff] mb-2">
                          Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="Your name"
                          className="w-full bg-[#000000] border border-white/10 px-4 py-3.5 text-[15px] text-[#ffffff] outline-none focus:border-[#91a8ff] transition-colors"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#ffffff] mb-2">
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          className="w-full bg-[#000000] border border-white/10 px-4 py-3.5 text-[15px] text-[#ffffff] outline-none focus:border-[#91a8ff] transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#ffffff] mb-2">
                        Subject
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        className="w-full bg-[#000000] border border-white/10 px-4 py-3.5 text-[15px] text-[#ffffff] outline-none focus:border-[#91a8ff] transition-colors"
                        defaultValue="General enquiry"
                      >
                        <option>General enquiry</option>
                        <option>Ticket question</option>
                        <option>Artist / DJ booking</option>
                        <option>Event partnership</option>
                        <option>Press / media</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#ffffff] mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={6}
                        placeholder="Tell us a little about what you have in mind..."
                        className="w-full bg-[#000000] border border-white/10 px-4 py-3.5 text-[15px] text-[#ffffff] outline-none focus:border-[#91a8ff] transition-colors resize-y"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center rounded-full bg-[#91a8ff] px-7 py-4 text-sm font-semibold text-[#000000] hover:bg-[#91a8ff] transition-colors"
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Artist submission */}
      <section className="bg-[#000000] py-20 sm:py-24 border-t border-white/10">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#91a8ff] mb-4 flex items-center gap-3">
                  <span className="inline-block h-px w-8 bg-[#91a8ff]" />
                  For artists
                </p>
                <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] tracking-wide text-[#ffffff]">
                  Have a sound
                  <br />
                  <span className="text-[#91a8ff]">worth sharing?</span>
                </h2>
                <p className="mt-6 text-[#91a8ff] leading-7 max-w-xl">
                  We’re always interested in discovering emerging DJs, producers,
                  and independent electronic artists. Send us your mix, artist
                  profile, and social links.
                </p>
              </div>
              <div className="lg:col-span-5 lg:flex lg:justify-end">
                <a
                  href="mailto:artists@cityvibe.com?subject=Artist%20Submission"
                  className="inline-flex items-center rounded-full border border-[#91a8ff] px-7 py-4 text-sm font-semibold text-[#91a8ff] hover:bg-[#91a8ff] hover:text-[#000000] transition-colors"
                >
                  Submit Your Music
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map / location banner */}
      <section className="bg-[#000000] border-t border-white/10">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#91a8ff]">
                Location
              </p>
              <p className="font-display text-2xl tracking-wide text-[#ffffff]">Pokhara, Nepal</p>
              <p className="text-sm text-[#91a8ff]">Lakeside · The home of CITYVIBE</p>
            </div>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Lakeside%2C+Pokhara%2C+Nepal"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm font-semibold text-[#ffffff] hover:text-[#91a8ff] transition-colors"
          >
            Open in Google Maps
          </a>
        </div>
      </section>
    </main>
  );
}
