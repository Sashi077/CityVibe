const items = [
  "Techno",
  "Melodic Techno",
  "Deep House",
  "Acid House",
  "Electro",
  "Drum & Bass",
  "Progressive",
  "Industrial",
];

export function Marquee() {
  const content = [...items, ...items];
  return (
    <div className="border-y border-white/10 bg-[#070b20] py-5 overflow-hidden" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8 px-4">
            {content.map((item, i) => (
              <span key={`${copy}-${item}-${i}`} className="flex items-center gap-8">
                <span className="font-display text-2xl sm:text-3xl tracking-[0.08em] text-[#f5f6ff] whitespace-nowrap">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#91a8ff] flex-shrink-0" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
