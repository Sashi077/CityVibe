import { Reveal } from "./Reveal";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <main className="flex flex-col bg-[#ffffff]">
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 border-b border-black/10 bg-[#ffffff]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#91a8ff] mb-4 flex items-center gap-3">
              <span className="inline-block h-px w-10 bg-[#91a8ff]" />
              Legal
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] tracking-wide text-[#000000]">
              {title}
            </h1>
            <p className="mt-6 text-[#91a8ff]">Last updated: {updated}</p>
          </Reveal>
        </div>
      </section>
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl space-y-10 text-[#000000] leading-8 text-[15px]">
            {children}
          </div>
        </div>
      </section>
    </main>
  );
}

export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-display text-3xl tracking-wide text-[#000000] mb-4">
        {heading}
      </h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}
