"use client";

import { useState } from "react";
import { faqs } from "@/lib/data";
import { Reveal } from "./Reveal";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-[#070b20] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#91a8ff] mb-4 flex items-center gap-3">
                <span className="inline-block h-px w-8 bg-[#91a8ff]" />
                Good to know
              </p>
              <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] tracking-wide text-[#f5f6ff]">
                Frequently asked
                <br />
                <span className="text-[#91a8ff]">questions.</span>
              </h2>
              <p className="mt-6 text-[#91a8ff] leading-7 max-w-sm">
                Still have questions? Our team is happy to help with tickets,
                access, and artist submissions.
              </p>
              <a
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#f5f6ff] underline underline-offset-4 decoration-[#91a8ff] hover:text-[#91a8ff] transition-colors"
              >
                Contact Us
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              {faqs.map((faq, i) => {
                const isOpen = open === i;
                return (
                  <Reveal key={faq.q} delay={i * 0.04}>
                    <div>
                      <button
                        className="w-full flex items-start justify-between gap-6 py-6 text-left group"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                      >
                        <span className="font-display text-2xl sm:text-3xl tracking-wide text-[#f5f6ff] group-hover:text-[#91a8ff] transition-colors pr-4">
                          {faq.q}
                        </span>
                        <span className="mt-1 flex-shrink-0 text-xs font-semibold uppercase tracking-wide text-[#91a8ff]">
                          {isOpen ? "Close" : "Open"}
                        </span>
                      </button>
                      <div
                        className={`grid transition-all duration-300 ease-out ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="pb-7 pr-10 text-[15px] leading-7 text-[#91a8ff] max-w-2xl">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
