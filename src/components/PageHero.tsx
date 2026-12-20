import Image from "next/image";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description: string;
  image: string;
  imageAlt: string;
};

export function PageHero({ eyebrow, title, titleAccent, description, image, imageAlt }: Props) {
  return (
    <section className="relative min-h-[68svh] sm:min-h-[72svh] flex items-end overflow-hidden bg-[#070b20]">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          className="object-cover hero-image-motion"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b20] via-[#070b20]/60 to-[#070b20]/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070b20]/75 via-[#070b20]/20 to-transparent" />
      </div>
      <div className="relative z-10 mx-auto max-w-[1400px] w-full px-5 sm:px-8 lg:px-10 pt-32 pb-14 sm:pb-20">
        <div className="max-w-4xl">
          <Reveal>
            <p className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#91a8ff] mb-6">
              <span className="inline-block h-px w-10 bg-[#91a8ff]" />
              {eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="font-sans font-extrabold text-[3.4rem] leading-[0.95] sm:text-7xl md:text-8xl lg:text-[8.5rem] tracking-[-0.04em] uppercase text-[#ffffff]">
              {title}
              {titleAccent ? (
                <>
                  <br />
                  <span className="text-[#91a8ff]">{titleAccent}</span>
                </>
              ) : null}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-2xl text-base sm:text-lg leading-8 text-[#ffffff]">
              {description}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
