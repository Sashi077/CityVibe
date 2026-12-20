"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

type Mode = "login" | "signup";

export function AuthPanel() {
  const [mode, setMode] = useState<Mode>("login");
  const [forgotPassword, setForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const isSignup = mode === "signup";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#000000] px-5 pb-16 pt-28 sm:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(82,109,255,0.2),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#000000]/20 to-[#000000]" />

      <motion.div layout className="relative z-10 w-full max-w-md">
        <Link
          href="/"
          className="mb-8 inline-flex text-sm text-[#91a8ff] transition-colors hover:text-[#ffffff]"
        >
          Back to CITYVIBE
        </Link>

        <div className="border border-white/10 bg-[#000000735]/90 p-7 shadow-2xl shadow-black/20 backdrop-blur-md sm:p-10">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#91a8ff]">
            Member access
          </p>
          <h1 className="font-sans text-4xl font-extrabold uppercase tracking-[-0.04em] text-[#ffffff] sm:text-5xl">
            {forgotPassword
              ? "Reset password"
              : isSignup
                ? "Create account"
                : "Welcome back"}
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#91a8ff]">
            {forgotPassword
              ? "Enter your email to receive a password reset link."
              : isSignup
              ? "Create your CITYVIBE account to get closer to the music."
              : "Sign in to your CITYVIBE account."}
          </p>

          <div
            className="mt-7 grid grid-cols-2 rounded-full border border-white/10 bg-[#000000] p-1"
            role="tablist"
            aria-label="Account access"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!isSignup}
              onClick={() => {
                setMode("login");
                setForgotPassword(false);
                setShowPassword(false);
              }}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                !isSignup
                  ? "bg-[#91a8ff] text-[#000000]"
                  : "text-[#91a8ff] hover:text-white"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isSignup}
              onClick={() => {
                setMode("signup");
                setForgotPassword(false);
                setShowPassword(false);
              }}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                isSignup
                  ? "bg-[#91a8ff] text-[#000000]"
                  : "text-[#91a8ff] hover:text-white"
              }`}
            >
              Register
            </button>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode}
              initial={{ opacity: 0, x: isSignup ? 28 : -28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isSignup ? -28 : 28 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 space-y-5"
            >
              {isSignup && (
                <>
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ffffff]"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      required
                      className="w-full border border-white/10 bg-[#000000] px-4 py-3.5 text-sm text-[#ffffff] outline-none transition-colors placeholder:text-[#91a8ff] focus:border-[#91a8ff]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ffffff]"
                    >
                      Contact number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+977 9800000000"
                      required
                      className="w-full border border-white/10 bg-[#000000] px-4 py-3.5 text-sm text-[#ffffff] outline-none transition-colors placeholder:text-[#91a8ff] focus:border-[#91a8ff]"
                    />
                  </div>
                </>
              )}

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ffffff]"
                >
                  {isSignup
                    ? "Email address"
                    : forgotPassword
                      ? "Email address"
                      : "Email or mobile number"}
                </label>
                <input
                  id="email"
                  name="email"
                  type={isSignup || forgotPassword ? "email" : "text"}
                  inputMode={isSignup || forgotPassword ? "email" : "text"}
                  autoComplete={isSignup || forgotPassword ? "email" : "username"}
                  placeholder={
                    isSignup || forgotPassword
                      ? "you@example.com"
                      : "you@example.com or 9800000000"
                  }
                  required
                  className="w-full border border-white/10 bg-[#000000] px-4 py-3.5 text-sm text-[#ffffff] outline-none transition-colors placeholder:text-[#91a8ff] focus:border-[#91a8ff]"
                />
              </div>

              {!forgotPassword && (
                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ffffff]"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={isSignup ? "new-password" : "current-password"}
                      minLength={isSignup ? 8 : undefined}
                      placeholder={isSignup ? "At least 8 characters" : "Enter your password"}
                      required
                      className="w-full border border-white/10 bg-[#000000] px-4 py-3.5 pr-12 text-sm text-[#ffffff] outline-none transition-colors placeholder:text-[#91a8ff] focus:border-[#91a8ff]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((visible) => !visible)}
                      className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#91a8ff] transition-colors hover:text-white"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      aria-pressed={showPassword}
                    >
                      {showPassword ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                          <path d="M3 3l18 18M10.6 10.7a2 2 0 002.7 2.7M9.9 4.2A11 11 0 0112 4c5.5 0 9 6 9 6a13.8 13.8 0 01-3.1 3.9M6.6 6.6C4.2 8.2 3 10 3 10s3.5 6 9 6c1.1 0 2.1-.2 3-.5" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                          <path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z" />
                          <circle cx="12" cy="12" r="2.5" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {!isSignup && !forgotPassword && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setForgotPassword(true);
                      setShowPassword(false);
                    }}
                    className="text-xs text-[#91a8ff] underline underline-offset-4 transition-colors hover:text-white"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed rounded-full bg-[#91a8ff] px-6 py-3.5 text-sm font-semibold text-[#000000] opacity-60"
              >
                {forgotPassword
                  ? "Send reset link"
                  : isSignup
                    ? "Create account"
                    : "Sign in"}
              </button>

              {forgotPassword && (
                <button
                  type="button"
                  onClick={() => {
                    setForgotPassword(false);
                    setShowPassword(false);
                  }}
                  className="w-full text-sm text-[#91a8ff] underline underline-offset-4 transition-colors hover:text-white"
                >
                  Back to login
                </button>
              )}

              <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#91a8ff]">
                <span className="h-px flex-1 bg-white/10" />
                Or
                <span className="h-px flex-1 bg-white/10" />
              </div>

              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-[#ffffff] opacity-60 transition-colors"
              >
                Continue with Google
              </button>
            </motion.div>
          </AnimatePresence>

          <p className="mt-5 text-center text-xs leading-5 text-[#91a8ff]">
            {isSignup
              ? "Account creation isn’t connected yet."
              : "Sign-in isn’t connected yet."}{" "}
            Need help?{" "}
            <Link
              href="/contact"
              className="text-[#91a8ff] underline underline-offset-4 transition-colors hover:text-white"
            >
              Contact us
            </Link>
            .
          </p>
        </div>
      </motion.div>
    </main>
  );
}
