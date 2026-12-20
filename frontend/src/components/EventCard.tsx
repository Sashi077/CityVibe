import Image from "next/image";
import Link from "next/link";
import type { EventItem } from "@/lib/data";

export function EventCard({
  event,
  showImage = true,
}: {
  event: EventItem;
  showImage?: boolean;
}) {
  const isEnded = event.status === "ended";
  const isComing = event.status === "coming-soon";

  return (
    <div className="glass-surface group overflow-hidden rounded-2xl hover:border-[#91a8ff]/50 transition-colors duration-300 flex flex-col h-full">
      {showImage && (
        <Link
          href={`/events/${event.slug}`}
          className="relative block aspect-[4/5] overflow-hidden bg-[#000000]"
        >
          <Image
            src={event.image}
            alt={event.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081713]/95 via-[#081713]/10 to-transparent opacity-90" />
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="bg-[#000000]/80 backdrop-blur-sm border border-white/10 px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#ffffff]">
              {event.tag}
            </span>
            {isEnded && (
              <span className="bg-white/10 backdrop-blur-sm border border-white/10 px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#ffffff]">
                Event Ended
              </span>
            )}
          </div>
          <div className="absolute bottom-4 left-4">
            <span className="font-display text-5xl sm:text-6xl text-white/90 leading-none tracking-wide">
              {event.dateShort.split(",")[0].toUpperCase()}
            </span>
          </div>
        </Link>
      )}

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#91a8ff]">
          {event.dateShort}
        </p>
        <h3 className="mt-2 font-display text-4xl sm:text-[2.75rem] leading-[0.95] tracking-wide text-[#ffffff]">
          <Link href={`/events/${event.slug}`} className="hover:text-[#91a8ff] transition-colors">
            {event.title}
          </Link>
        </h3>
        <p className="mt-4 text-sm text-[#ffffff] leading-relaxed">
          {event.artists}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-[#9ea0ab]">
          <span>Venue: {event.venue}, Pokhara</span>
          <span>Time: {event.time}</span>
          <span>Organizer: {event.organizer}</span>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10 flex items-end justify-between gap-4 mt-auto">
          <div>
            <p className="text-[10px] tracking-[0.18em] uppercase text-[#91a8ff] mb-1">
              Tickets from
            </p>
            <p className="font-display text-3xl text-[#ffffff] tracking-wide leading-none">
              {event.price}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href={`/events/${event.slug}`}
              className="hidden sm:inline-flex text-sm text-[#ffffff] hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-[#91a8ff] transition-colors"
            >
              More Info
            </Link>
            {isEnded ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold tracking-wide text-[#91a8ff]">
                Ended
              </span>
            ) : isComing ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-[#91a8ff]/40 px-4 py-2.5 text-xs font-semibold tracking-wide text-[#91a8ff]">
                Coming Soon
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
