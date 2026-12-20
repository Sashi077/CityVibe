
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Newsletter } from "@/components/Newsletter";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Driven by music. United by culture. Discover the story and vision behind CITYVIBE, Pokhara's dedicated music event discovery platform.",
};

const values = [
  {
    num: "01",
    title: "Music Without Limits",
    body: "From live performances and DJ nights to electronic music and local gigs, we bring different sounds and music experiences together in one place.",
  },
  {
    num: "02",
    title: "People Through Music",
    body: "Music brings people together. CITYVIBE helps music lovers discover events, connect with shared interests, and create unforgettable memories.",
  },
  {
    num: "03",
    title: "Local Music Culture",
    body: "We support Pokhara's music scene by helping artists, organizers, and venues reach audiences and promote authentic music experiences.",
  },
];

export default function AboutPage() {
  return (
    <main className="flex flex-col">
      <PageHero
        eyebrow="About CITYVIBE"
        title="Driven by music."
        titleAccent="Connected by culture."
        description="CITYVIBE is a music event discovery platform created to bring Pokhara's music scene together. Discover live performances, DJ nights, concerts, and music experiences happening around the city."
        image="/city.jpg"
        imageAlt="Crowd enjoying a live music event"
      />

      {/* Who we are */}
      <section className="bg-[#000000] py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#91a8ff] mb-4 flex items-center gap-3">
                  <span className="inline-block h-px w-8 bg-[#91a8ff]" />
                  Who we are
                </p>
                <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] tracking-wide text-[#ffffff]">
                  A platform for
                  <br />
                  <span className="text-[#91a8ff]">music lovers.</span>
                </h2>
                <p className="mt-7 text-[#ffffff] text-lg leading-8 max-w-lg">
                  CITYVIBE is a dedicated music event discovery platform that
                  helps people find live performances, concerts, DJ nights, and
                  other music events happening in Pokhara.
                </p>
                <p className="mt-5 text-[#91a8ff] leading-7 max-w-lg">
                  We connect music lovers with event organizers, artists, and
                  venues through one platform. Our goal is to make discovering
                  and attending music events easier, more accessible, and more
                  enjoyable.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#000000]">
                    <Image
                      src="/nepathya3.jpg"
                      alt="Artist performing live on stage"
                      fill
                      className="object-cover grayscale-[20%]"
                      sizes="(max-width: 1024px) 50vw, 30vw"
                    />
                  </div>
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#000000] mt-10 sm:mt-16">
                    <Image
                      src="/city.jpg"
                      alt="Audience enjoying a music event"
                      fill
                      className="object-cover grayscale-[20%]"
                      sizes="(max-width: 1024px) 50vw, 30vw"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.1} className="mt-16 sm:mt-20">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
              {[
                { num: "01", label: "Music Discovery" },
                { num: "02", label: "Local Artists" },
                { num: "03", label: "Live Experiences" },
                { num: "∞", label: "Shared Passion" },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#000000] p-6 sm:p-8">
                  <p className="font-display text-5xl sm:text-6xl text-[#91a8ff] leading-none">
                    {stat.num}
                  </p>
                  <p className="mt-4 text-sm tracking-wide text-[#91a8ff] uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-[#000000] py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl mb-14">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#91a8ff] mb-4 flex items-center gap-3">
                <span className="inline-block h-px w-8 bg-[#91a8ff]" />
                What we stand for
              </p>
              <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] tracking-wide text-[#ffffff]">
                Our <span className="text-[#91a8ff]">purpose.</span>
              </h2>
              <p className="mt-6 text-[#91a8ff] leading-7 max-w-2xl">
                Three ideas guide how we bring music lovers, artists, and event
                organizers together.
              </p>
            </Reveal>
          </div>

          <Stagger className="grid gap-5 md:grid-cols-3">
            {values.map((v) => (
              <StaggerItem key={v.num}>
                <div className="border border-white/10 bg-[#000000735] p-7 sm:p-8 h-full hover:border-[#91a8ff]/30 transition-colors">
                  <p className="font-display text-5xl text-[#91a8ff]/40 leading-none mb-6">
                    {v.num}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl tracking-wide text-[#ffffff] leading-none">
                    {v.title}
                  </h3>
                  <p className="mt-5 text-[15px] leading-7 text-[#91a8ff]">
                    {v.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* The experience */}
      <section className="bg-[#000000] py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <Reveal>
                <div className="relative aspect-[5/4] overflow-hidden bg-[#000000]">
                  <Image
                    src="/nepathya.jpeg"
                    alt="Audience enjoying a live music performance"
                    fill
                    className="object-cover grayscale-[15%]"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/40 to-transparent" />
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2">
              <Reveal delay={0.1}>
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#91a8ff] mb-4 flex items-center gap-3">
                  <span className="inline-block h-px w-8 bg-[#91a8ff]" />
                  Discover the experience
                </p>
                <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] tracking-wide text-[#ffffff]">
                  Find your
                  <br />
                  <span className="text-[#91a8ff]">next rhythm.</span>
                </h2>
                <p className="mt-7 text-[#ffffff] text-lg leading-8 max-w-lg">
                  From intimate live gigs to energetic concerts and DJ nights,
                  CITYVIBE makes it easier to discover music events that match
                  your interests.
                </p>
                <p className="mt-5 text-[#91a8ff] leading-7 max-w-lg">
                  Explore upcoming events, find the details you need, and
                  register for your next music experience. Whether you love
                  live bands, acoustic sessions, or electronic music, your
                  next favourite event starts here.
                </p>
                <Link
                  href="/events"
                  className="mt-9 inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Explore Music Events
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </main>
  );
}
