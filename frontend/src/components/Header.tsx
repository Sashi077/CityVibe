"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const nav = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-5"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className={`glass-nav flex h-16 items-center justify-between gap-6 rounded-full px-4 sm:px-7 transition-colors duration-300 ${scrolled || open ? "bg-[#081713]/85" : ""}`}>
          <Link
            href="/"
            className="relative z-10 inline-flex items-center gap-3 font-logo text-3xl tracking-[0.08em] text-white hover:text-[#91a8ff] transition-colors"
            onClick={() => setOpen(false)}
          >
            CITYVIBE
          </Link>

          <nav className="hidden xl:flex items-center gap-8" aria-label="Primary">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm tracking-wide transition-colors relative group ${
                    active ? "text-[#91a8ff]" : "text-white hover:text-[#91a8ff]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-[#987654] transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden xl:flex items-center gap-5">
            <span className="hidden lg:inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#91a8ff]">
              Pokhara, Nepal
            </span>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-full bg-[#3154d4] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4569e8] transition-colors"
            >
              Join CityVibe
            </Link>
          </div>

          <button
            className="glass-action xl:hidden relative z-10 inline-flex h-10 items-center justify-center rounded-full px-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="glass-nav xl:hidden mt-2 overflow-hidden rounded-3xl"
          >
            <nav className="mx-auto max-w-[1400px] px-5 sm:px-8 py-8 flex flex-col gap-1">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * i }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block py-3 font-display text-4xl tracking-wide ${
                      pathname === item.href ? "text-[#91a8ff]" : "text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#3154d4] px-6 py-3.5 text-sm font-semibold text-[#ffffff]"
              >
                Join CityVibe
              </Link>
              <p className="mt-6 text-xs tracking-[0.2em] uppercase text-[#987654]">
                Pokhara, Nepal · Underground Electronic Music
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
