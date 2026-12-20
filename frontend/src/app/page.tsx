
// Next.js components used to serve optimized images and client-side navigation.
import Image from "next/image";
import Link from "next/link";

// Page-specific content blocks and shared event data.
import { EventCard } from "@/components/EventCard";
import { FAQ } from "@/components/FAQ";
import { Newsletter } from "@/components/Newsletter";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { events, pastEvents } from "@/lib/data";

export default function Home() {
  // The first event is featured in the hero and main event section.
  const featured = events[0];

  // Limit the home page list to the first six upcoming events.
  const upcoming = events.slice(0, 6);

  return (
    <main className="flex flex-col">
      {/* HERO */}
      {/* Full-screen introduction with a background image and headline. */}
      <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-[#081713]">
        <div className="absolute inset-0">
          {/* Priority loading keeps the main hero image ready as soon as possible. */}
          <Image
            src="/pokhara.png"
            alt="Crowd enjoying a live music event"
            fill
            priority
            className="object-cover object-center scale-[1.02] hero-image-motion"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081713] via-[#081713]/55 to-[#081713]/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081713]/45 via-transparent to-[#081713]/35" />
        </div>

        <div className="home-hero-content relative z-10 mx-auto max-w-[1400px] w-full px-5 sm:px-8 lg:px-10 pt-32 pb-14 sm:pb-20 text-center">
          <div className="mx-auto max-w-5xl">
            <Reveal>
              <p className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#987654] mb-6 backdrop-blur-md">
                Music Culture · Pokhara
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="home-hero-title mx-auto font-sans font-extrabold text-[3.6rem] leading-[0.9] sm:text-7xl md:text-8xl lg:text-[8.5rem] tracking-[-0.04em] uppercase text-[#ffffff]">
                Feel the music.
                <br />
                <span className="text-[#987654]">Find your vibe.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mx-auto mt-7 max-w-xl text-base sm:text-lg leading-8 text-[#ffffff]">
                Discover concerts, live performances, DJ nights, and music
                experiences happening across Pokhara. Find your favourite
                sounds, explore upcoming events, and be part of the city's
                music scene.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/events"
                  className="inline-flex items-center gap-3 rounded-full bg-[#987654] px-7 py-4 text-sm font-semibold text-[#081713] shadow-[0_12px_42px_rgba(197,240,109,0.2)] transition-transform hover:-translate-y-0.5"
                >
                  Explore events
                </Link>
                <Link
                  href={`/events/${featured.slug}`}
                  className="glass-action inline-flex items-center rounded-full px-7 py-4 text-sm font-semibold text-white transition-colors"
                >
                  Discover the lineup
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.32} className="mx-auto mt-14 max-w-5xl sm:mt-16">
            <div className="glass-surface grid gap-5 rounded-2xl p-5 text-left sm:grid-cols-2 sm:items-center sm:p-6 lg:grid-cols-[1.3fr_1fr_1fr_auto]">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#987654]">Next on the calendar</p>
                <p className="mt-1 font-display text-2xl text-[#ffffff]">{featured.title}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.18em] uppercase text-white/55">Date & time</p>
                <p className="mt-1 text-sm text-white">{featured.dateShort} · {featured.time}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.18em] uppercase text-white/55">Venue · Pokhara</p>
                <p className="mt-1 text-sm text-white">{featured.venue}</p>
              </div>
              <Link
                href={`/events/${featured.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Tickets from {featured.price}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FEATURED EVENT */}
      {/* Detailed presentation of the featured event from the shared event data. */}
      <section className="bg-[#000000] py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#987654] mb-4 flex items-center gap-3">
                  <span className="inline-block h-px w-8 bg-[#987654]" />
                  Live Music Event
                </p>
                <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.88] tracking-wide text-[#ffffff]">
                  {featured.title}
                  <span className="block text-[#987654] text-[0.45em] tracking-[0.04em] mt-3 font-display">
                    Live Music Experience
                  </span>
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <p className="text-[#ffffff] text-lg leading-8 max-w-md">
                  {featured.description} Discover the artists, enjoy the
                  atmosphere, and experience the power of live music.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.15} className="mt-12">
            <div className="glass-surface grid lg:grid-cols-12 overflow-hidden">
              {/* Clicking the image opens the dynamic event detail page. */}
              <Link
                href={`/events/${featured.slug}`}
                className="relative lg:col-span-7 min-h-[340px] sm:min-h-[460px] lg:min-h-[560px] overflow-hidden group"
              >
                <Image
                  src={featured.image}
                  alt={`${featured.title} music event`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03] grayscale-[20%]"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000735]/60 via-transparent to-transparent" />
              </Link>
              <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
                {/* Event category and date, venue, organizer, time, and performers. */}
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#987654] mb-6">
                  {featured.tag}
                </p>
                <div className="space-y-5">
                  <div className="flex gap-4 items-start">
                    <div>
                      <p className="text-[10px] tracking-[0.18em] uppercase text-[#987654] mb-1">Date</p>
                      <p className="text-lg text-[#ffffff]">{featured.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div>
                      <p className="text-[10px] tracking-[0.18em] uppercase text-[#987654] mb-1">Venue</p>
                      <p className="text-lg text-[#ffffff]">{featured.venue} · Pokhara, Nepal</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div>
                      <p className="text-[10px] tracking-[0.18em] uppercase text-[#987654] mb-1">Organizer</p>
                      <p className="text-lg text-[#ffffff]">{featured.organizer}</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div>
                      <p className="text-[10px] tracking-[0.18em] uppercase text-[#987654] mb-1">Time</p>
                      <p className="text-lg text-[#ffffff]">{featured.time} – 05:00</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div>
                      <p className="text-[10px] tracking-[0.18em] uppercase text-[#987654] mb-1">Artists / Performers</p>
                      <p className="text-lg text-[#ffffff]">{featured.artists}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 pt-7 border-t border-white/10 flex flex-wrap items-end justify-between gap-6">
                  <div>
                    {/* Ticket price comes directly from the featured event record. */}
                    <p className="text-[10px] tracking-[0.18em] uppercase text-[#987654] mb-1">Tickets from</p>
                    <p className="font-display text-5xl text-[#ffffff] tracking-wide">{featured.price}</p>
                    <p className="text-xs text-[#987654] mt-1">Check event details for age requirements</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      {/* Grid of upcoming event cards generated from the events data array. */}
      <section className="bg-[#000000] py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <div>
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#987654] mb-4 flex items-center gap-3">
                  <span className="inline-block h-px w-8 bg-[#987654]" />
                  Upcoming music events
                </p>
                <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] tracking-wide text-[#ffffff]">
                  Find your next
                  <br />
                  <span className="text-[#987654]">music experience.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <div className="max-w-md">
                <p className="text-[#987654] leading-7 mb-5">
                  Explore upcoming concerts, live performances, acoustic
                  sessions, and DJ nights happening across Pokhara. Your next
                  favourite music experience is waiting.
                </p>
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#ffffff] hover:text-[#987654] transition-colors"
                >
                  View All Music Events
                </Link>
              </div>
            </Reveal>
          </div>

          <Stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {/* StaggerItem gives each generated event card an entrance animation. */}
            {upcoming.map((event) => (
              <StaggerItem key={event.slug}>
                <EventCard event={event} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ABOUT TEASER */}
      {/* Short introduction to the CITYVIBE platform and its purpose. */}
      <section className="bg-[#000000] py-20 sm:py-28 overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#987654] mb-4 flex items-center gap-3">
                  <span className="inline-block h-px w-8 bg-[#987654]" />
                  Bringing music together
                </p>
                <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] tracking-wide text-[#ffffff]">
                  More than events.
                  <br />
                  <span className="text-[#987654]">It's a connection.</span>
                </h2>
                <p className="mt-7 text-[#ffffff] text-lg leading-8 max-w-lg">
                  CITYVIBE is a music event discovery platform created to
                  connect music lovers with concerts, live performers, artists,
                  and event organizers across Pokhara.
                </p>
                <p className="mt-5 text-[#987654] leading-7 max-w-lg">
                  From discovering local performances to exploring upcoming
                  music events, CITYVIBE makes it easier to find, register for,
                  and enjoy the music experiences you love.
                </p>
                <Link
                  href="/about"
                  className="mt-9 inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Discover CITYVIBE
                </Link>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal delay={0.15} className="relative">
                {/* Supporting event image and floating information badge. */}
                <div className="relative aspect-[4/5] sm:aspect-[5/4] overflow-hidden bg-[#000000]">
                  <Image
                    src="/nepathya1.jpg"
                    alt="Artist performing at a live music event in Pokhara"
                    fill
                    className="object-cover grayscale-[20%]"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/50 to-transparent" />
                </div>
                <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-[#987654] text-[#000000] p-6 sm:p-8 max-w-[260px]">
                  <p className="font-display text-5xl sm:text-6xl leading-none">100%</p>
                  <p className="mt-2 text-sm font-semibold leading-snug">
                    Dedicated to music events and experiences.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.1} className="mt-20 sm:mt-24">
            {/* Four-step process highlighting how visitors use the platform. */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
              {/* Map the fixed process items into individual statistic cards. */}
              {[
                { num: "01", label: "Discover music events across Pokhara." },
                { num: "02", label: "Explore local artists and performers." },
                { num: "03", label: "Connect with music event organizers." },
                { num: "∞", label: "Create memories through music." },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#000000] p-6 sm:p-8">
                  <p className="font-display text-5xl sm:text-6xl text-[#987654] leading-none">
                    {stat.num}
                  </p>
                  <p className="mt-4 text-sm leading-6 text-[#987654] max-w-[220px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* PAST EVENTS */}
      {/* Archive preview generated from previously completed events. */}
      <section className="bg-[#000000] py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <div>
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#987654] mb-4 flex items-center gap-3">
                  <span className="inline-block h-px w-8 bg-[#987654]" />
                  Past music events
                </p>
                <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] tracking-wide text-[#ffffff]">
                  Moments worth <span className="text-[#987654]">remembering.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <div className="max-w-md">
                <p className="text-[#987654] leading-7 mb-5">
                  Every music event creates a memory. Revisit the performances,
                  artists, and moments that made previous music events special.
                </p>
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#ffffff] hover:text-[#987654] transition-colors"
                >
                  Explore Past Events
                </Link>
              </div>
            </Reveal>
          </div>

          <Stagger className="grid gap-5 md:grid-cols-3">
            {/* Each past event links to its shared event detail page. */}
            {pastEvents.map((event) => (
              <StaggerItem key={event.slug}>
                <Link
                  href={`/events/${event.slug}`}
                  className="group block relative overflow-hidden bg-[#000000] aspect-[4/5]"
                >
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/30 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#ffffff]">
                      Event Ended
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#987654] mb-2">
                      {event.dateShort} · {event.venue}
                    </p>
                    <h3 className="font-display text-4xl sm:text-5xl tracking-wide text-[#ffffff] leading-none">
                      {event.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#ffffff]">{event.artists}</p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <FAQ />
      <Newsletter />
    </main>
  );
}