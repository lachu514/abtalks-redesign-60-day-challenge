"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const navigation = [
  ["60-Day Challenge", "#challenge"],
  ["What You’ll Have After 60 Days", "#outcomes"],
  ["How the 60 Days Work", "#how-it-works"],
];

const outcomes = [
  {
    icon: "🧩",
    title: "60 Builds",
    text: "A growing collection of projects you actually created.",
  },
  {
    icon: "🔗",
    title: "120 Proofs",
    text: "GitHub + LinkedIn evidence for your daily work.",
  },
  {
    icon: "📈",
    title: "1 Visible Journey",
    text: "A public record of how your skills and consistency developed.",
  },
  {
    icon: "💼",
    title: "A Stronger Portfolio",
    text: "Real work you can show to recruiters, mentors, and peers.",
  },
];

const steps = [
  {
    number: "01",
    title: "Choose your track",
    text: "Pick a learning track that matches what you want to build and improve.",
  },
  {
    number: "02",
    title: "Get a challenge every day",
    text: "Each day gives you a practical task designed to be completed in a focused session.",
  },
  {
    number: "03",
    title: "Build something real",
    text: "Code, experiment, debug, and turn the day's idea into a working project.",
  },
  {
    number: "04",
    title: "Submit your proof",
    text: "Share your GitHub commit/repository and LinkedIn post.",
  },
  {
    number: "05",
    title: "Keep your streak alive",
    text: "Come back tomorrow, complete the next challenge, and watch your 60-day progress grow.",
  },
  {
    number: "06",
    title: "Finish with proof of consistency",
    text: "At the end of 60 days, you have a visible trail of work showing what you actually built.",
  },
];

const journeyNodes = [
  ["01", "0%"],
  ["15", "25%"],
  ["30", "50%"],
  ["45", "75%"],
  ["60", "100%"],
];

export default function Home() {
  return (
    <main
      className={`${plusJakarta.variable} min-h-screen overflow-x-hidden scroll-smooth font-sans text-zinc-950`}
      style={{
        fontFamily: "var(--font-plus-jakarta), sans-serif",
      }}
    >
      {/* =========================================================
          HERO
      ========================================================== */}
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_80%_5%,rgba(221,214,254,0.7),transparent_30%),radial-gradient(circle_at_5%_35%,rgba(255,243,214,0.85),transparent_35%),linear-gradient(135deg,#fffdf9,#faf7ff_55%,#f5f2ff)]">
        {/* Subtle grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(40,30,60,.8) 1px,transparent 1px),linear-gradient(90deg,rgba(40,30,60,.8) 1px,transparent 1px)",
            backgroundSize: "34px 34px",
          }}
        />

        {/* Ambient glow */}
        <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-violet-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-10 h-64 w-64 rounded-full bg-orange-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-5 pb-20 pt-7 sm:px-8 sm:pt-10">
          {/* =====================================================
              TOP NAVIGATION
          ====================================================== */}
          <header className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="text-xl font-extrabold tracking-[-0.05em] text-zinc-950"
            >
              AB<span className="text-orange-500">Talks</span>
            </Link>

            {/* Right-side navigation */}
            <div className="flex items-center gap-2">
              {/* Visible on larger screens */}
              <a
                href="#challenge"
                className="hidden min-h-10 items-center rounded-full border border-violet-200 bg-white/70 px-4 py-2 text-xs font-bold text-violet-700 shadow-sm backdrop-blur-sm transition duration-150 hover:bg-white active:scale-[0.95] sm:inline-flex"
              >
                60-Day Challenge →
              </a>

              {/* Mock student profile */}
              <Link
                href="/profile"
                aria-label="Open Ananya Menon's profile"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-violet-500 to-orange-400 text-[11px] font-extrabold text-white shadow-md shadow-violet-200/60 transition duration-150 hover:-translate-y-0.5 active:scale-90"
              >
                AM
              </Link>
            </div>
          </header>

          {/* =====================================================
              60-DAY JOURNEY PATH
          ====================================================== */}
          <div className="mt-14">
            <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-violet-600">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
              Your 60-Day Journey
            </div>

            <div className="relative mt-6 h-12">
              {/* Main line */}
              <div className="absolute left-0 right-0 top-3 h-px bg-violet-200" />

              {/* Progress line */}
              <div className="absolute left-0 right-0 top-3 h-px bg-gradient-to-r from-violet-400 via-blue-300 to-transparent" />

              {journeyNodes.map(([label, position], index) => (
                <div
                  key={label}
                  className="absolute top-0 -translate-x-1/2"
                  style={{ left: position }}
                >
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full border text-[9px] font-extrabold ${
                      index === 0
                        ? "border-violet-400 bg-violet-500 text-white shadow-[0_0_16px_rgba(139,92,246,.22)]"
                        : index === journeyNodes.length - 1
                          ? "border-zinc-300 bg-white text-zinc-500"
                          : "border-violet-200 bg-white text-zinc-400"
                    }`}
                  >
                    {label}
                  </div>
                </div>
              ))}

              <span className="absolute left-0 top-9 text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-400">
                Day 01
              </span>

              <span className="absolute right-0 top-9 text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-400">
                Day 60
              </span>
            </div>
          </div>

          {/* =====================================================
              QUICK NAVIGATION
          ====================================================== */}
          <nav
            aria-label="Explore the 60-Day Journey"
            className="mt-8 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex w-max min-w-full gap-2 sm:flex-wrap">
              {navigation.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-zinc-200 bg-white/75 px-4 py-2.5 text-sm font-semibold text-zinc-700 shadow-sm backdrop-blur-sm transition duration-150 ease-out hover:-translate-y-0.5 hover:border-violet-300 hover:bg-white hover:text-violet-700 active:scale-[0.94]"
                >
                  <span>{label}</span>

                  <span className="text-violet-500 transition-transform duration-150 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              ))}
            </div>
          </nav>

          {/* =====================================================
              HERO CONTENT
          ====================================================== */}
          <div className="mt-14 max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50/80 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-orange-700">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              Build. Prove. Repeat.
            </div>

            <h1 className="max-w-3xl text-[clamp(3rem,13vw,5.75rem)] font-extrabold leading-[0.94] tracking-[-0.07em] text-zinc-950">
              60 days.
              <br />
              60 builds.
              <br />
              <span className="text-orange-500">One stronger you.</span>
            </h1>

            <p className="mt-7 max-w-xl text-[17px] font-medium leading-7 text-zinc-600 sm:text-lg">
              Build every day. Prove your work. Build a portfolio that shows
              what you can actually do.
            </p>

            <div className="mt-9">
              <Link
                href="/dashboard"
                className="group inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-zinc-950 px-6 py-4 text-[15px] font-bold text-white shadow-[0_12px_30px_rgba(0,0,0,.12)] transition duration-150 hover:-translate-y-0.5 hover:bg-zinc-800 active:scale-[0.98] sm:w-auto"
              >
                Start the 60-Day Challenge
                <span className="text-lg transition-transform duration-150 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>

            <div className="mt-9 flex items-center gap-3 text-sm font-medium text-zinc-500">
              <div className="flex -space-x-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-zinc-900 text-xs font-bold text-white">
                  C
                </span>

                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-orange-400 text-xs font-bold text-white">
                  B
                </span>

                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-zinc-300 text-xs font-bold">
                  +
                </span>
              </div>

              <span>Built for students who want to ship.</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          60-DAY CHALLENGE
      ========================================================== */}
      <section
        id="challenge"
        className="scroll-mt-6 relative overflow-hidden border-t border-violet-100 bg-[radial-gradient(circle_at_90%_15%,rgba(191,219,254,.58),transparent_30%),radial-gradient(circle_at_5%_80%,rgba(221,214,254,.65),transparent_32%),linear-gradient(135deg,#f7f3ff,#f0f4ff_55%,#eef7ff)] px-5 py-16 sm:px-8 sm:py-24"
      >
        <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-80 -translate-x-1/2 rounded-full bg-blue-200/25 blur-3xl" />

        <div className="relative mx-auto max-w-5xl">
          <div className="rounded-[2rem] border border-white/80 bg-white/65 p-6 shadow-[0_20px_70px_rgba(92,76,150,.08)] backdrop-blur-sm sm:p-10">
            <div className="mb-8 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.15em] text-violet-600">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
              The 60-Day Challenge
            </div>

            {/* Equation */}
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:gap-8">
              <div>
                <p className="text-5xl font-extrabold tracking-[-0.07em] text-zinc-950 sm:text-6xl">
                  60
                </p>

                <p className="mt-1 text-sm font-semibold text-zinc-400">
                  DAYS
                </p>
              </div>

              <div className="pb-5 text-2xl font-light text-violet-300">
                ×
              </div>

              <div>
                <p className="text-5xl font-extrabold tracking-[-0.07em] text-zinc-950 sm:text-6xl">
                  2
                </p>

                <p className="mt-1 text-sm font-semibold text-zinc-400">
                  PROOFS / DAY
                </p>
              </div>

              <div className="pb-5 text-2xl font-light text-violet-300">
                =
              </div>

              <div>
                <p className="text-5xl font-extrabold tracking-[-0.07em] text-violet-600 sm:text-6xl">
                  120
                </p>

                <p className="mt-1 text-sm font-semibold text-zinc-400">
                  MOMENTS OF PROGRESS
                </p>
              </div>
            </div>

            {/* Explanation */}
            <div className="mt-9 grid gap-4 border-t border-violet-100 pt-7 sm:grid-cols-3">
              <div>
                <p className="text-sm font-bold text-zinc-900">60 days</p>

                <p className="mt-1 text-sm font-medium leading-5 text-zinc-500">
                  60 days of practical challenges.
                </p>
              </div>

              <div>
                <p className="text-sm font-bold text-zinc-900">
                  2 proofs every day
                </p>

                <p className="mt-1 text-sm font-medium leading-5 text-zinc-500">
                  GitHub + LinkedIn evidence of your daily work.
                </p>
              </div>

              <div>
                <p className="text-sm font-bold text-zinc-900">
                  120 pieces of proof
                </p>

                <p className="mt-1 text-sm font-medium leading-5 text-zinc-500">
                  120 visible pieces of proof by the end.
                </p>
              </div>
            </div>

            {/* Streak */}
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-violet-100 bg-violet-50/70 p-4">
              <span className="text-2xl">🔥</span>

              <div>
                <p className="font-bold text-zinc-900">6-day streak</p>

                <p className="mt-0.5 text-sm font-medium text-zinc-500">
                  Consistency is built one day at a time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          OUTCOMES
      ========================================================== */}
      <section
        id="outcomes"
        className="scroll-mt-6 relative overflow-hidden border-t border-blue-100/70 bg-[radial-gradient(circle_at_10%_15%,rgba(191,219,254,.58),transparent_30%),radial-gradient(circle_at_90%_80%,rgba(167,243,208,.55),transparent_34%),linear-gradient(135deg,#eef7ff,#f0fbf7)] px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="pointer-events-none absolute -right-28 top-20 h-64 w-64 rounded-full bg-emerald-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-5xl">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.15em] text-blue-600">
              What You&apos;ll Have After 60 Days
            </p>

            <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.05em] text-zinc-950 sm:text-5xl">
              You won&apos;t just have finished.
              <span className="text-zinc-400">
                {" "}
                You&apos;ll have something to show.
              </span>
            </h2>
          </div>

          <div className="mt-12">
            {outcomes.map((outcome, index) => (
              <div
                key={outcome.title}
                className={`grid gap-5 py-7 sm:grid-cols-[70px_1fr] ${
                  index !== outcomes.length - 1
                    ? "border-b border-zinc-900/10"
                    : ""
                }`}
              >
                <div className="text-3xl">{outcome.icon}</div>

                <div>
                  <h3 className="text-xl font-extrabold tracking-[-0.035em] text-zinc-950">
                    {outcome.title}
                  </h3>

                  <p className="mt-2 max-w-xl text-[15px] font-medium leading-6 text-zinc-600">
                    {outcome.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          HOW THE 60 DAYS WORK
      ========================================================== */}
      <section
        id="how-it-works"
        className="scroll-mt-6 relative overflow-hidden border-t border-emerald-100/70 bg-[radial-gradient(circle_at_85%_15%,rgba(253,186,116,.38),transparent_30%),radial-gradient(circle_at_10%_80%,rgba(167,243,208,.58),transparent_34%),linear-gradient(135deg,#effcf6,#fff5ed)] px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="pointer-events-none absolute -left-24 top-28 h-60 w-60 rounded-full bg-emerald-200/35 blur-3xl" />

        <div className="relative mx-auto max-w-5xl">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.15em] text-emerald-700">
              How the 60 Days Work
            </p>

            <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.05em] text-zinc-950 sm:text-5xl">
              One day at a time.
              <br />
              <span className="text-zinc-400">One build at a time.</span>
            </h2>
          </div>

          <div className="mt-12">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`grid gap-5 py-7 sm:grid-cols-[80px_1fr] ${
                  index !== steps.length - 1
                    ? "border-b border-zinc-900/10"
                    : ""
                }`}
              >
                <div className="text-sm font-extrabold tracking-wider text-emerald-600">
                  {step.number}
                </div>

                <div className="max-w-xl">
                  <h3 className="text-xl font-extrabold tracking-[-0.03em] text-zinc-950">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-[15px] font-medium leading-6 text-zinc-600">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Quote */}
          <div className="relative mt-12 overflow-hidden rounded-2xl border border-white/80 bg-white/60 px-5 py-7 text-center shadow-sm backdrop-blur-sm">
            <div className="pointer-events-none absolute left-1/2 top-0 h-px w-24 -translate-x-1/2 bg-emerald-400" />

            <p className="text-lg font-bold leading-7 tracking-[-0.02em] text-zinc-900 sm:text-xl">
              “You don&apos;t need to be perfect.
              <br className="sm:hidden" /> You just need to build today.”
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          FINAL CTA
      ========================================================== */}
      <section className="relative overflow-hidden border-t border-orange-100 bg-[radial-gradient(circle_at_50%_20%,rgba(254,215,170,.65),transparent_34%),radial-gradient(circle_at_15%_90%,rgba(254,240,138,.25),transparent_30%),linear-gradient(135deg,#fff4e9,#fffdf9_55%,#fffaf1)] px-5 py-24 sm:px-8 sm:py-32">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-orange-600">
            Start building
          </p>

          <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-[-0.06em] text-zinc-950 sm:text-6xl">
            Your Day 1
            <br />
            starts here.
          </h2>

          <p className="mx-auto mt-5 max-w-md text-base font-medium leading-7 text-zinc-600">
            Pick your track, take the first challenge, and start building a
            body of work you can be proud of.
          </p>

          <div className="mt-8">
            <Link
              href="/dashboard"
              className="group inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-zinc-950 px-7 py-4 text-base font-bold text-white shadow-[0_12px_30px_rgba(0,0,0,.12)] transition duration-150 hover:-translate-y-0.5 hover:bg-zinc-800 active:scale-[0.98] sm:w-auto"
            >
              Start the challenge
              <span className="text-lg transition-transform duration-150 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          FOOTER
      ========================================================== */}
      <footer className="border-t border-orange-100 bg-[#fffdf9] px-5 py-7 sm:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <span className="text-sm font-extrabold tracking-[-0.04em] text-zinc-950">
            AB<span className="text-orange-500">Talks</span>
          </span>

          <span className="text-xs font-medium text-zinc-400">
            Build. Prove. Repeat.
          </span>
        </div>
      </footer>
    </main>
  );
}