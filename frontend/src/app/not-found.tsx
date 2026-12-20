import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center bg-[#ffffff] px-5 py-32">
      <div className="max-w-xl text-center">
        <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#91a8ff] mb-4">
          404 — Off the frequency
        </p>
        <h1 className="font-display text-6xl sm:text-7xl md:text-8xl leading-[0.9] tracking-wide text-[#000000]">
          This page
          <br />
          <span className="text-[#91a8ff]">doesn’t exist.</span>
        </h1>
        <p className="mt-6 text-[#91a8ff] leading-7">
          The page you’re looking for has moved, ended, or never made the lineup.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex items-center rounded-full bg-[#91a8ff] px-7 py-4 text-sm font-semibold text-[#ffffff] hover:bg-[#91a8ff] transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
