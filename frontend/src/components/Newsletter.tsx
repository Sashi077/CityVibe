"use client";

import { Reveal } from "./Reveal";

export function Newsletter() {
  return (
    <section className="relative overflow-hidden bg-[#101735] py-20 sm:py-24" id="newsletter">
      <div className="absolute inset-0 opacity-[0.12]" style={{backgroundImage: "repeating-linear-gradient(90deg, #91a8ff 0, #91a8ff 1px, transparent 1px, transparent 80px), repeating-linear-gradient(0deg, #91a8ff 0, #91a8ff 1px, transparent 1px, transparent 80px)"}} />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 relative">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <Reveal>
            <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#91a8ff] mb-4 flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-[#91a8ff]" />
              Stay in the loop
            </p>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] tracking-wide text-[#ffffff]">
              Become part of
              <br />
              the frequency.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[#bdc5df] text-lg leading-8 max-w-xl mb-6">
              Get first access to lineups, ticket releases, and exclusive mixes
              before anyone else.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <label className="sr-only" htmlFor="newsletter-email">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email"
                className="flex-1 min-w-0 rounded-full bg-[#ffffff]/10 border border-[#ffffff]/20 px-6 py-4 text-[#ffffff] placeholder:text-[#bdc5df] outline-none focus:border-[#ffffff] focus:bg-[#ffffff]/5 transition-colors"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-[#3154d4] px-7 py-4 text-sm font-semibold text-[#ffffff] hover:bg-[#4569e8] transition-colors whitespace-nowrap"
              >
                Join the List
              </button>
            </form>
            <p className="mt-4 text-xs text-[#bdc5df]">
              No spam. Just the good stuff. Unsubscribe anytime.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
