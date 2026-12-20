import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { Newsletter } from "@/components/Newsletter";
import { events, pastEvents } from "@/lib/data";

const all = [...events, ...pastEvents];

export function generateStaticParams() {
  return all.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = all.find((e) => e.slug === slug);
  if (!event) return { title: "Event" };
  return {
    title: `${event.title} — ${event.tag}`,
    description: event.description,
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = all.find((e) => e.slug === slug);
  if (!event) notFound();

  const isEnded = event.status === "ended";
  const isComing = event.status === "coming-soon";

  return (
    <main className="flex flex-col">
      <section className="relative min-h-[72svh] flex items-end overflow-hidden bg-[#090d24]">
        <div className="absolute inset-0">
          <Image
            src={event.image}
            alt={event.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090d24] via-[#090d24]/55 to-[#090d24]/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090d24]/75 via-[#090d24]/15 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1400px] w-full px-5 sm:px-8 lg:px-10 pt-32 pb-14 sm:pb-20">
          <Reveal>
            <Link
              href="/events"
              className="inline-flex items-center text-sm text-[#d6d7dd] hover:text-[#8b9cff] transition-colors mb-8"
            >
              Back to Events
            </Link>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="bg-[#8b9cff] text-[#0a0a0a] px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] uppercase">
                {event.tag}
              </span>
              {isEnded && (
                <span className="bg-white/10 border border-white/20 backdrop-blur-sm px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] uppercase text-white">
                  Event Ended
                </span>
              )}
              {isComing && (
                <span className="bg-white/10 border border-[#8b9cff]/40 backdrop-blur-sm px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] uppercase text-[#8b9cff]">
                  Coming Soon
                </span>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#8b9cff] mb-4">
              {event.date}
            </p>
            <h1 className="font-display text-[3.8rem] leading-[0.86] sm:text-7xl md:text-8xl lg:text-[9rem] tracking-[0.01em] text-[#f5f6ff]">
              {event.title}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-2xl text-base sm:text-lg leading-8 text-[#d6d7dd]">
              {event.description}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#090d24] py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#8b9cff] mb-4 flex items-center gap-3">
                  <span className="inline-block h-px w-8 bg-[#8b9cff]" />
                  Event details
                </p>
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-wide text-[#f5f6ff] mb-8">
                  Everything you need
                  <br />
                  <span className="text-[#8b9cff]">to know.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="grid sm:grid-cols-2 gap-px bg-white/10 border border-white/10">
                  <div className="bg-[#111735] p-6 sm:p-7">
                    <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8a8d98]">
                      Date
                    </div>
                    <p className="text-xl text-[#f5f6ff]">{event.date}</p>
                  </div>
                  <div className="bg-[#111735] p-6 sm:p-7">
                    <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8a8d98]">
                      Time
                    </div>
                    <p className="text-xl text-[#f5f6ff]">{event.time} – 05:00</p>
                  </div>
                  <div className="bg-[#111735] p-6 sm:p-7">
                    <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8a8d98]">
                      Venue
                    </div>
                    <p className="text-xl text-[#f5f6ff]">{event.venue}</p>
                    <p className="text-sm text-[#a6a8b3] mt-1">Lakeside, Pokhara, Nepal</p>
                  </div>
                  <div className="bg-[#111735] p-6 sm:p-7">
                    <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8a8d98]">
                      Organizer
                    </div>
                    <p className="text-xl text-[#f5f6ff]">{event.organizer}</p>
                  </div>
                  <div className="bg-[#111735] p-6 sm:p-7">
                    <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8a8d98]">
                      Lineup
                    </div>
                    <p className="text-xl text-[#f5f6ff]">{event.artists}</p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="mt-8 border border-white/10 bg-[#111735] p-6 sm:p-8">
                  <h3 className="font-display text-2xl tracking-wide text-[#f5f6ff] mb-4">About the night</h3>
                  <p className="text-[#c2c4ce] leading-8">
                    {event.description} Join us in Pokhara for a night shaped by
                    sound, community, and the energy of the underground. CITYVIBE
                    events are built for people who come for the music and stay
                    for the feeling — carefully curated lineups, immersive
                    atmospheres, and a dancefloor that welcomes everyone.
                  </p>
                  <p className="text-[#a6a8b3] leading-8 mt-4">
                    This event is strictly 18+. Please bring a valid
                    government-issued photo ID. Arrive early for the best
                    experience.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="border border-white/10 bg-[#111735] p-7 sm:p-8 lg:sticky lg:top-28">
                  <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#8b9cff] mb-4">
                    Tickets
                  </p>
                  <p className="font-display text-6xl text-[#f5f6ff] tracking-wide leading-none">
                    {event.price}
                  </p>
                  <p className="mt-2 text-sm text-[#a6a8b3]">
                    {isEnded ? "This event has ended." : "Per person · Strictly 18+"}
                  </p>

                  <div className="mt-8 space-y-4 text-sm text-[#c2c4ce]">
                    <div className="flex justify-between gap-4 py-3 border-b border-white/10">
                      <span className="text-[#8a8d98]">Venue</span>
                      <span className="text-right">{event.venue}, Pokhara</span>
                    </div>
                    <div className="flex justify-between gap-4 py-3 border-b border-white/10">
                      <span className="text-[#8a8d98]">Organizer</span>
                      <span className="text-right">{event.organizer}</span>
                    </div>
                    <div className="flex justify-between gap-4 py-3 border-b border-white/10">
                      <span className="text-[#8a8d98]">Date</span>
                      <span className="text-right">{event.dateShort}</span>
                    </div>
                    <div className="flex justify-between gap-4 py-3 border-b border-white/10">
                      <span className="text-[#8a8d98]">Doors</span>
                      <span className="text-right">{event.time}</span>
                    </div>
                    <div className="flex justify-between gap-4 py-3 border-b border-white/10">
                      <span className="text-[#8a8d98]">Lineup</span>
                      <span className="text-right">{event.artists}</span>
                    </div>
                  </div>

                  {isEnded ? (
                    <div className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-[#8a8d98]">
                      Event Ended
                    </div>
                  ) : isComing ? (
                    <div className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#8b9cff]/40 px-7 py-4 text-sm font-semibold text-[#8b9cff]">
                      Tickets Coming Soon
                    </div>
                  ) : (
                    <a
                      href="mailto:hello@cityvibe.com?subject=Ticket%20Request"
                      className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-[#8b9cff] px-7 py-4 text-sm font-semibold text-[#0a0a0a] hover:bg-[#7186ff] transition-colors"
                    >
                      Request Tickets
                    </a>
                  )}
                  <p className="mt-4 text-xs leading-6 text-[#7f8290] text-center">
                    Questions about tickets?{" "}
                    <a href="mailto:hello@cityvibe.com" className="underline hover:text-[#8b9cff]">
                      hello@cityvibe.com
                    </a>
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </main>
  );
}
