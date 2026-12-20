
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { EventCard } from "@/components/EventCard";
import { Newsletter } from "@/components/Newsletter";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { events, pastEvents } from "@/lib/data";

export const metadata: Metadata = {
  title: "Music Events",
  description:
    "Discover upcoming concerts, live performances, DJ nights, and music events across Pokhara with CITYVIBE.",
};

export default function EventsPage() {
  return (
    <main className="flex flex-col">
      <PageHero
        eyebrow="Discover music"
        title="Find your next"
        titleAccent="music experience."
        description="From live concerts and acoustic sessions to DJ nights and local music performances, discover the music events happening across Pokhara with CITYVIBE."
        image="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Crowd enjoying a live music event"
      />

      <section className="bg-[#070b20] py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <Reveal>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#91a8ff] mb-4 flex items-center gap-3">
                  <span className="inline-block h-px w-8 bg-[#91a8ff]" />
                  Upcoming music events
                </p>
                <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] tracking-wide text-[#f5f6ff]">
                  What's coming <span className="text-[#91a8ff]">next.</span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-[#91a8ff] leading-7 max-w-md">
                Explore upcoming concerts, live performances, DJ nights, and
                local music events. Find the artists, venues, and sounds that
                match your interests.
              </p>
            </Reveal>
          </div>

          <Stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {events.map((event) => (
              <StaggerItem key={event.slug}>
                <EventCard event={event} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-[#070b20] py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <Reveal>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#91a8ff] mb-4 flex items-center gap-3">
                  <span className="inline-block h-px w-8 bg-[#91a8ff]" />
                  Past music events
                </p>
                <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] tracking-wide text-[#f5f6ff]">
                  Moments worth <span className="text-[#91a8ff]">remembering.</span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-[#91a8ff] leading-7 max-w-md">
                Relive the music, performances, and unforgettable moments from
                previous concerts, DJ nights, and live music events in Pokhara.
              </p>
            </Reveal>
          </div>

          <Stagger className="grid gap-5 md:grid-cols-3">
            {pastEvents.map((event) => (
              <StaggerItem key={event.slug}>
                <Link
                  href={`/events/${event.slug}`}
                  className="group block relative overflow-hidden bg-[#101735] aspect-[4/5]"
                >
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070b20] via-[#070b20]/30 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#070b20]/80 backdrop-blur-sm border border-white/15 px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#f5f6ff]">
                      Event Ended
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#91a8ff] mb-2">
                      {event.dateShort} · {event.venue}
                    </p>
                    <h3 className="font-display text-4xl sm:text-5xl tracking-wide text-[#f5f6ff] leading-none">
                      {event.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#f5f6ff]">{event.artists}</p>
                    <span className="mt-4 inline-flex items-center text-sm text-[#f5f6ff]/80 group-hover:text-[#91a8ff] transition-colors">
                      View event recap
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <Newsletter />
    </main>
  );
}
