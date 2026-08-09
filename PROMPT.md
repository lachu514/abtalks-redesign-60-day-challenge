# AI Usage Log

This project was built solo with AI assistance (Claude) used as a pair-programmer
and planning partner. This log documents what AI was used for at each stage,
kept up to date as the build progresses.

---

### 2026-08-08 — Planning & architecture

**Used AI for:**
- Drafting an initial technical proposal (stack, architecture, data shape,
  component list, design direction, user flow, UX ideas, edge cases) before
  any code was written.
- Reviewing and simplifying that proposal on request — removed TypeScript,
  shadcn/ui, Zustand, and a separate derivation/`lib/` layer in favor of
  plain JS, local React state, and inline computation, to keep the codebase
  small enough for one person to hold in their head under a deadline.

**Human review/decisions:**
- Chose which parts of the AI's original proposal to keep vs. cut (e.g.
  rejected the "streak freeze" UX idea as unnecessary added state; kept the
  commit-heatmap hero concept).
- All architectural trade-offs (Next.js App Router, no database, mock JSON
  shape) were reviewed and approved before implementation began.

---

### 2026-08-08 — Project foundation + Landing page (`/`)

**Used AI for:**
- Scaffolding the Next.js project files: `package.json`, `next.config.js`,
  `tailwind.config.js`, `postcss.config.js`, `jsconfig.json`, `.gitignore`,
  `app/globals.css`, `app/layout.jsx`.
- Authoring the mock data files (`data/student.js`, `data/challengeDays.js`)
  — 60 hand-written, realistic day entries with titles, themes, difficulty,
  status, and mock GitHub/LinkedIn submission URLs.
- Designing the visual system (color palette, type pairing: Fraunces /
  IBM Plex Mono / Inter) and writing the Landing page (`app/page.jsx`),
  including the commit-heatmap hero graphic driven by the real mock data.
- Writing copy for the hero, three-step "how it works" section, and CTAs.
- Syntax-validating every generated `.js`/`.jsx` file with esbuild (the same
  transform engine Next.js uses) and manually verifying the mock dataset
  (60 sequential days, exactly one `today`, at least one `missed`, no
  `completed` day missing a submission) — full `npm install`/`npm run dev`
  could not be run in the authoring sandbox (no network access), so this
  was the available offline verification step. **Still to do: run `npm
  install && npm run dev` locally / in CI and visually confirm at 390px.**

**Human review/decisions:**
- Approved the "no bottom nav yet" call (added only once `/dashboard` and
  `/day/:n` exist, so it never links to a 404 route mid-build).
- Approved the design direction (colors, fonts, hero concept) before it was
  written into code.

---

### 2026-08-08 — Verification pass (foundation + Landing)

**Used AI for:**
- Confirmed the sandbox has no network access (`npm install` returns
  `403 Forbidden` from the registry proxy), so `npm run dev`/`build` cannot
  be executed here. Ran the strongest offline checks available instead:
  1. **Syntax check** — ran `esbuild` (found bundled with a local `tsx`
     install) directly against every `.js`/`.jsx` file in `app/`, `components/`,
     `data/` with JSX parsing enabled. All 4 files parsed clean.
  2. **Data integrity check** — a throwaway Node script imported
     `data/student.js` and `data/challengeDays.js` and asserted: exactly 60
     days numbered 1–60 with no gaps or duplicates; exactly one day marked
     `today` and it matches `student.currentDay`; at least one `missed` day
     exists; every `completed` day has a submission and every non-completed
     day has `submission: null`; no day before `currentDay` is `upcoming`
     and none after it is `completed`/`missed`; `avatarUrl` is `null`. All
     checks passed.
  3. **Tailwind token cross-check** — extracted every custom color/font
     class used in `app/page.jsx` (`bg-ember`, `text-signalDark`,
     `font-display`, etc.) and confirmed each one is actually defined in
     `tailwind.config.js` — catches classes that would silently do nothing.
  4. **Structural check** — confirmed the `@/*` import alias in
     `jsconfig.json` resolves to real files, and that JSX tags
     (`<section>`, `<header>`, `<footer>`, `<main>`) are balanced.
- All checks passed. **Still outstanding, and only possible with network
  access:** running `npm install && npm run dev` and visually confirming
  the rendered page at a 390px viewport (e.g. via browser devtools or
  deploying to Vercel, which does have registry access).

**Human review/decisions:**
- Accepted the offline-verification approach as sufficient to catch code
  defects before a real `npm install`, given the sandbox constraint; the
  visual/browser confirmation step is deferred to local dev or the Vercel
  deploy.

### 2026-08-08 — Student Dashboard (`/dashboard`)

**Used AI for:**
- Building the Dashboard screen exactly per the approved simplified
  component list: `StreakCard`, `DayCard`, `ProgressGrid`, `EmptyState`,
  and `BottomNav` — no components or dependencies beyond what that plan
  named.
- Deriving all streak numbers (current streak, longest streak, total
  completed) inline in `StreakCard.jsx` from `challengeDays` at render
  time, matching the "nothing stored, nothing to drift out of sync" rule
  from the approved data design.
- Implementing the zero-streak edge case (encouraging copy instead of a
  bare "0") using the shared `EmptyState` component, and the empty-profile
  edge case (initials-avatar fallback, "not linked yet" chips) as inline
  conditionals directly in `dashboard/page.jsx`, per the approved plan's
  distinction between the two.
- Adding `BottomNav` to `app/layout.jsx` now that a second real route
  exists — this was always the plan for the shared shell, not new scope.
  Adjusted the Landing page's bottom padding so its content clears the
  new fixed nav.
- Choosing a 6-column grid for the Dashboard's `ProgressGrid` (vs. the
  Landing hero's 12-column decorative heatmap), specifically so each cell
  is large enough to tap reliably at 390px — the hero grid is atmosphere,
  this one is a real navigation control.
- Re-ran the same offline verification approach as the previous session
  (still no network access in the sandbox): `esbuild` syntax check on all
  11 project files (pass), a script re-deriving `StreakCard`'s exact logic
  against the mock data to confirm the numbers it will render (current
  streak 6, longest streak 6, total completed 10, today = Day 12 — all
  correct), a full cross-check of every custom Tailwind class used
  anywhere in the project against `tailwind.config.js` (no orphaned
  classes), and confirmed every `@/` and relative import resolves to a
  real file.

**Human review/decisions:**
- Confirmed the profile row should stay inline rather than become its own
  component, since the approved component list didn't include a
  `ProfileHeader` and it's only a few lines used once.
- Approved that `/day/1`–`/day/60` (including `/day/12`) will 404 until
  the Challenge Day screen is built next — flagged clearly in the README
  rather than worked around.
- **Still outstanding, and only possible with network access:** running
  `npm install && npm run dev` and visually confirming both `/` and
  `/dashboard` render correctly together at a 390px viewport, including
  that the bottom nav doesn't overlap page content on either screen.

Redesign the visual style of the existing ABTalks landing page `/`.

IMPORTANT: I do NOT want a dark or futuristic dark theme.

I want a LIGHT, modern, soft-gradient experience that visually changes as the user scrolls through the 60-day journey.

BACKGROUND CONCEPT:

Use very subtle pastel gradients that transition between sections:

Hero:
soft cream + lavender

60-Day Challenge:
soft lavender + light blue

What You'll Have After 60 Days:
light blue + mint

How the 60 Days Work:
mint + soft peach

Final CTA:
soft peach + cream

The transitions should feel continuous rather than like separate colored boxes. The background should subtly evolve as the user scrolls.

Keep the text readable with good contrast.

Add a subtle visual “60-Day Journey” path in the background. It should represent Day 01 → Day 60 using small nodes and a thin connecting line. Keep it elegant and minimal.

TOP NAVIGATION:

Near the top, include three interactive navigation items:

“60-Day Challenge →”
“What You’ll Have After 60 Days →”
“How the 60 Days Work →”

When clicked:

- The item should have a subtle press/scale animation.
- Then smoothly scroll to its corresponding section.
- Use #challenge, #outcomes and #how-it-works.
- Do not navigate to another page.

As the user scrolls, the background gradient should subtly transition toward the next section's colors.

The effect should feel like progressing through different stages of a 60-day journey.

HERO:

“60 days. 60 builds. One stronger you.”

Supporting text:
“Build every day. Prove your work. Build a portfolio that shows what you can actually do.”

Primary CTA:
“Start the 60-Day Challenge →”

CTA links to `/dashboard`.

KEEP THESE SECTIONS:

1. 60-Day Challenge
   60 DAYS × 2 PROOFS = 120 MOMENTS OF PROGRESS

2. What You'll Have After 60 Days

- 60 Builds
- 120 Proofs
- 1 Visible Journey
- A Stronger Portfolio

3. How the 60 Days Work
   01 Choose your track
   02 Get a challenge every day
   03 Build something real
   04 Submit your proof
   05 Keep your streak alive
   06 Finish with proof of consistency

Include:
“You don't need to be perfect. You just need to build today.”

4. Final CTA
   “Your Day 1 starts here.”

DESIGN GOALS:

- Light and premium.
- Soft pastel gradients.
- Smooth visual transition while scrolling.
- Mobile-first at 390px.
- Modern student-focused design.
- Curious and engaging without being childish.
- Subtle animations only.
- No dark theme.
- No large background images.
- No video.
- No animation libraries.
- Use CSS/Tailwind transitions and gradients.
- Keep performance fast.

TECHNICAL:

Do not modify `/dashboard` or `/day/[dayNumber]`.

Do not add:

- authentication
- database
- APIs
- Zustand
- TypeScript
- new dependencies
- unnecessary state

Give me the complete `app/page.js` code only, in one code block.

"use client";

import { Plus\_Jakarta\_Sans } from "next/font/google";
import Link from "next/link";

const plusJakarta = Plus\_Jakarta\_Sans({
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
\<main
className={`${plusJakarta.variable} min-h-screen overflow-x-hidden scroll-smooth font-sans text-zinc-950`}
style={{
fontFamily: "var(--font-plus-jakarta), sans-serif",
}}
\>
{/\* =========================================================
HERO
\========================================================== */}*

*{/* Subtle grid \*/}
\<div
className="pointer-events-none absolute inset-0 opacity-[0.025]"
style={{
backgroundImage:
"linear-gradient(rgba(40,30,60,.8) 1px,transparent 1px),linear-gradient(90deg,rgba(40,30,60,.8) 1px,transparent 1px)",
backgroundSize: "34px 34px",
}}
/>

```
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
```

);
}

Update the existing ABTalks project to add a consistent mobile bottom navigation.

BOTTOM NAVIGATION:

Create a simple fixed bottom navigation with three items:

🏠 Home
▣ Dashboard
👤 Profile

Routes:

- Home → `/`
- Dashboard → `/dashboard`
- Profile → `/profile`

The Profile item should use the same mock Ananya Menon profile/avatar as the top navigation.

Requirements:

- Mobile-first, especially 390px.
- Fixed to the bottom of the viewport.
- Clean white/light background with a subtle border or shadow.
- Clearly indicate the currently active page.
- Make each item large enough to tap comfortably.
- Add appropriate bottom padding to page content so the navigation never covers content.
- Keep the design consistent with the existing ABTalks light pastel gradient theme.
- Use existing dependencies only.
- No authentication.
- No database.
- No APIs.
- No Zustand.
- No TypeScript.
- No unnecessary state.

IMPORTANT:
The bottom navigation should be reusable across `/`, `/dashboard`, `/profile`, and `/day/[dayNumber]`.

Do not break the existing navigation or challenge functionality.

Give me the complete code for every NEW or MODIFIED file, clearly labelled with its file path.

Do not create a ZIP.

// Shared shell — lives in app/layout.jsx so it's present on every screen.
// Only a client component because it needs the current path to highlight
// the active tab; everything else in this project is a server component.

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, User } from "lucide-react";

export default function BottomNav() {
const pathname = usePathname();

const homeActive = pathname === "/";
const dashboardActive =
pathname === "/dashboard" || pathname.startsWith("/day/");
const profileActive = pathname === "/profile";

return (



```
    <Link
      href="/"
      className={`flex h-14 flex-1 flex-col items-center justify-center gap-1 rounded-xl ${
        homeActive
          ? "bg-violet-50 text-violet-700"
          : "text-zinc-400"
      }`}
    >
      <Home size={21} strokeWidth={homeActive ? 2.5 : 2} />
      <span className="text-[11px] font-semibold">
        Home
      </span>
    </Link>

    <Link
      href="/dashboard"
      className={`flex h-14 flex-1 flex-col items-center justify-center gap-1 rounded-xl ${
        dashboardActive
          ? "bg-violet-50 text-violet-700"
          : "text-zinc-400"
      }`}
    >
      <LayoutGrid
        size={21}
        strokeWidth={dashboardActive ? 2.5 : 2}
      />
      <span className="text-[11px] font-semibold">
        Dashboard
      </span>
    </Link>

    <Link
      href="/profile"
      className={`flex h-14 flex-1 flex-col items-center justify-center gap-1 rounded-xl ${
        profileActive
          ? "bg-violet-50 text-violet-700"
          : "text-zinc-400"
      }`}
    >
      <div
        className={`flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-bold text-white ${
          profileActive
            ? "bg-gradient-to-br from-violet-500 to-orange-400"
            : "bg-zinc-400"
        }`}
      >
        AM
      </div>

      <span className="text-[11px] font-semibold">
        Profile
      </span>
    </Link>

  </div>

  <div
    style={{
      height: "env(safe-area-inset-bottom)",
    }}
  />
</nav>
```

);
}

pdate the /profile page.

I want the ENTIRE PAGE BACKGROUND to be light and soft.

Do NOT use:

- dark backgrounds
- black/gray backgrounds
- strong or neon colors
- heavy gradients

Use a very subtle pastel background, preferably:
soft lavender + very light blue + white.

The background should feel:

- clean
- calm
- modern
- youthful
- premium
- student-friendly

Use a subtle gradient that blends naturally across the page rather than obvious colored sections.

The main profile card should be white/light with a very soft shadow and subtle border so it stands out gently from the pastel background.

Keep the existing:

- Ananya Menon profile
- profile avatar
- 6 day streak
- 12/60 progress
- achievement cards
- journey timeline
- Continue Today's Challenge button
- View Dashboard button
- bottom navigation

Make sure the entire page remains visually consistent with the light pastel landing page.

Optimize specifically for 390px mobile.

Do not add new dependencies or change existing routes.

import Link from "next/link";

const student = {
name: "Ananya Menon",
role: "B.Tech Computer Science Student",
college: "GNIT Trichy",
year: "3rd Year",
track: "Full Stack Development",
currentDay: 12,
totalDays: 60,
completedDays: 10,
missedDays: 1,
currentStreak: 6,
longestStreak: 8,
proofsPublished: 20,
};

const progress = Math.round(
(student.currentDay / student.totalDays) \* 100
);

export default function ProfilePage() {
return (



```
    {/* TOP BAR */}
    <header className="flex items-center justify-between px-1">
      <Link
        href="/"
        className="text-[21px] font-extrabold tracking-[-0.055em] text-slate-900"
      >
        AB<span className="text-violet-500">Talks</span>
      </Link>

      <Link
        href="/dashboard"
        className="rounded-full border border-slate-200/80 bg-white/80 px-3.5 py-2 text-[11px] font-bold text-slate-600 shadow-sm transition active:scale-95"
      >
        Dashboard →
      </Link>
    </header>

    {/* PROFILE HERO */}
    <section className="mt-6 rounded-[28px] border border-white/90 bg-white/90 p-6 text-center shadow-[0_16px_45px_rgba(91,82,140,0.08)] backdrop-blur-sm">

      {/* Avatar */}
      <div className="mx-auto flex h-[82px] w-[82px] items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-indigo-400 text-[22px] font-extrabold tracking-tight text-white shadow-[0_10px_25px_rgba(129,113,190,0.20)]">
        AM
      </div>

      <h1 className="mt-4 text-[25px] font-extrabold tracking-[-0.055em] text-slate-900">
        {student.name}
      </h1>

      <p className="mt-1 text-[13px] font-semibold text-slate-500">
        {student.role}
      </p>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <span className="rounded-full bg-violet-50 px-3 py-1.5 text-[10px] font-bold text-violet-600">
          {student.track}
        </span>

        <span className="rounded-full bg-blue-50 px-3 py-1.5 text-[10px] font-bold text-blue-600">
          {student.year}
        </span>
      </div>

      <p className="mx-auto mt-4 max-w-[280px] text-[12px] font-medium leading-5 text-slate-500">
        {student.college}
      </p>
    </section>

    {/* CURRENT JOURNEY */}
    <section className="mt-4 rounded-[26px] border border-white/90 bg-white/90 p-5 shadow-[0_14px_40px_rgba(91,82,140,0.06)]">

      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-violet-500">
            Current Journey
          </p>

          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-[38px] font-extrabold tracking-[-0.07em] text-slate-900">
              {student.currentDay}
            </span>

            <span className="text-[17px] font-bold text-slate-300">
              /{student.totalDays}
            </span>
          </div>
        </div>

        <span className="mb-1 text-[12px] font-extrabold text-violet-500">
          {progress}% complete
        </span>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-violet-400 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-3 text-[12px] font-medium text-slate-500">
        Day {student.currentDay} of your 60-day journey.
      </p>
    </section>

    {/* STATS */}
    <section className="mt-4 grid grid-cols-2 gap-3">

      <AchievementCard
        icon="🔥"
        value={`${student.currentStreak}`}
        label="Day Streak"
        detail="Keep going"
      />

      <AchievementCard
        icon="⚡"
        value={`${student.longestStreak}`}
        label="Longest Streak"
        detail="Personal best"
      />

      <AchievementCard
        icon="🧩"
        value={`${student.completedDays}`}
        label="Builds Completed"
        detail="Projects shipped"
      />

      <AchievementCard
        icon="🔗"
        value={`${student.proofsPublished}`}
        label="Proofs Published"
        detail="GitHub + LinkedIn"
      />

    </section>

    {/* JOURNEY TIMELINE */}
    <section className="mt-4 rounded-[26px] border border-white/90 bg-white/90 p-5 shadow-[0_14px_40px_rgba(91,82,140,0.06)]">

      <div>
        <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-blue-500">
          Your Journey
        </p>

        <h2 className="mt-1 text-[19px] font-extrabold tracking-[-0.04em] text-slate-900">
          Keep building momentum.
        </h2>
      </div>

      <div className="mt-5 space-y-0">

        <TimelineItem
          number="01"
          title="Challenge started"
          text="You began your 60-day journey."
          completed
        />

        <TimelineItem
          number="06"
          title="6-day streak"
          text="Consistency is becoming a habit."
          completed
        />

        <TimelineItem
          number="12"
          title="You're here"
          text="Day 12 — keep today's build moving."
          current
        />

        <TimelineItem
          number="60"
          title="Finish line"
          text="60 builds. 120 proofs. One stronger you."
        />

      </div>
    </section>

    {/* MOTIVATION */}
    <section className="mt-4 rounded-[26px] border border-violet-100/80 bg-violet-50/70 p-5 text-center">
      <p className="text-[18px] font-extrabold tracking-[-0.04em] text-slate-800">
        “You don't need to be perfect.”
      </p>

      <p className="mt-1 text-[12px] font-medium text-slate-500">
        You just need to build today.
      </p>
    </section>

    {/* ACTIONS */}
    <div className="mt-4 space-y-3">

      <Link
        href="/day/12"
        className="flex min-h-[54px] w-full items-center justify-center rounded-2xl bg-slate-900 px-5 text-[13px] font-bold text-white shadow-[0_10px_25px_rgba(30,41,59,0.12)] transition active:scale-[0.98]"
      >
        Continue Today's Challenge →
      </Link>

      <Link
        href="/dashboard"
        className="flex min-h-[54px] w-full items-center justify-center rounded-2xl border border-slate-200 bg-white/90 px-5 text-[13px] font-bold text-slate-700 shadow-sm transition active:scale-[0.98]"
      >
        View Dashboard →
      </Link>

    </div>

    <p className="pb-4 pt-6 text-center text-[10px] font-medium text-slate-400">
      Build. Prove. Repeat.
    </p>
  </div>
</main>
```

);
}

/\* =========================================================
ACHIEVEMENT CARD
\========================================================= \*/

function AchievementCard({ icon, value, label, detail }) {
return (

{icon}

```
    <span className="text-[23px] font-extrabold tracking-[-0.05em] text-slate-900">
      {value}
    </span>
  </div>

  <p className="mt-3 text-[11px] font-extrabold text-slate-700">
    {label}
  </p>

  <p className="mt-0.5 text-[9px] font-medium text-slate-400">
    {detail}
  </p>
</div>
```

);
}

/\* =========================================================
TIMELINE ITEM
\========================================================= \*/

function TimelineItem({
number,
title,
text,
completed = false,
current = false,
}) {
return (

\<div
className={`flex h-8 w-8 items-center justify-center rounded-full text-[9px] font-extrabold ${             current               ? "bg-violet-500 text-white shadow-sm"               : completed               ? "bg-violet-100 text-violet-600"               : "bg-slate-100 text-slate-400"           }`}
\>
{number}

```
    {number !== "60" && (
      <div className="mt-1 h-9 w-px bg-slate-100" />
    )}
  </div>

  <div className="pb-4">
    <p
      className={`text-[12px] font-extrabold ${
        current ? "text-violet-600" : "text-slate-800"
      }`}
    >
      {title}
    </p>

    <p className="mt-0.5 text-[10px] font-medium leading-4 text-slate-400">
      {text}
    </p>
  </div>
</div>
```

);
}

Update the `/day/[dayNumber]` challenge page styling.

I want a LIGHT, SOFT PASTEL gradient background.

The previous colors were too strong. Make them significantly lighter.

Use this palette:

- very light dusty pink
- soft warm cream
- very light lavender

Create a subtle gradient:
light dusty pink → warm cream → light lavender

IMPORTANT:

- The colors should be clearly visible but very soft.
- Do NOT use dark colors.
- Do NOT use strong coral.
- Do NOT use saturated yellow.
- Do NOT use neon colors.
- Do NOT make the background pure white.
- Do NOT make the gradient too colorful or distracting.

The overall feeling should be:
soft + modern + clean + attractive.

CONTENT:
Keep the cards mostly white with very subtle borders and shadows so they stand out from the background.

Use dark charcoal text for readability.

Use slightly stronger pastel accents for:

- Day badge
- Progress bar
- Check icons
- Submit button
- Success state

Keep all existing functionality exactly unchanged:

- Day number
- Challenge content
- Difficulty
- Estimated time
- Requirements
- GitHub input
- LinkedIn input
- URL validation
- Submit functionality
- Success state
- Previous/Next navigation
- Dashboard navigation

Optimize for 390px mobile.

Do not add dependencies.
Do not change routes.
Do not change the challenge data.
Do not modify `/`, `/dashboard`, or `/profile`.

Only improve the visual styling.

Give me the complete modified challenge page code only.

"use client";

import Link from "next/link";
import { useState } from "react";
import { challengeDays } from "../../../data/challengeDays";

export default function DayPage({ params }) {
const dayNumber = Number(params?.dayNumber);
const day = challengeDays.find((item) => item.dayNumber === dayNumber);

const [githubUrl, setGithubUrl] = useState(day?.submission?.githubUrl || "");
const [linkedinUrl, setLinkedinUrl] = useState(
day?.submission?.linkedinUrl || ""
);
const [errors, setErrors] = useState({});
const [submitted, setSubmitted] = useState(Boolean(day?.submission));

if (!day) {
return (

ABTalks

```
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#34313a]">
        Day not found
      </h1>

      <p className="mt-2 text-sm text-[#77717a]">
        This challenge day does not exist.
      </p>

      <Link
        href="/dashboard"
        className="mt-6 block rounded-2xl bg-[#b67d87] px-4 py-3 text-center text-sm font-semibold text-white shadow-[0_8px_20px_rgba(182,125,135,0.16)] transition active:scale-[0.98]"
      >
        Back to Dashboard
      </Link>
    </div>
  </main>
);
```

}

const currentIndex = challengeDays.findIndex(
(item) => item.dayNumber === day.dayNumber
);

const previousDay =
currentIndex > 0 ? challengeDays[currentIndex - 1] : null;

const nextDay =
currentIndex < challengeDays.length - 1
? challengeDays[currentIndex + 1]
: null;

const progress = Math.round(
((currentIndex + 1) / challengeDays.length) \* 100
);

const validateUrl = (value, type) => {
if (!value.trim()) {
return `${type} link is required.`;
}

```
try {
  const url = new URL(value.trim());

  if (!["http:", "https:"].includes(url.protocol)) {
    return `Please enter a valid ${type} URL.`;
  }

  const hostname = url.hostname.toLowerCase();

  if (type === "GitHub" && !hostname.includes("github.com")) {
    return "Please enter a valid GitHub URL.";
  }

  if (type === "LinkedIn" && !hostname.includes("linkedin.com")) {
    return "Please enter a valid LinkedIn URL.";
  }

  return "";
} catch {
  return `Please enter a valid ${type} URL.`;
}
```

};

const handleSubmit = (event) => {
event.preventDefault();

```
const githubError = validateUrl(githubUrl, "GitHub");
const linkedinError = validateUrl(linkedinUrl, "LinkedIn");

const nextErrors = {
  ...(githubError ? { github: githubError } : {}),
  ...(linkedinError ? { linkedin: linkedinError } : {}),
};

setErrors(nextErrors);

if (Object.keys(nextErrors).length > 0) {
  setSubmitted(false);
  return;
}

setSubmitted(true);
```

};

const statusLabel = {
completed: "Completed",
missed: "Missed",
today: "Today",
upcoming: "Upcoming",
};

const difficultyStyle = {
Beginner: "bg-[#e0eee4] text-[#557460]",
Intermediate: "bg-[#f4e9c9] text-[#806d3f]",
Advanced: "bg-[#f1dfe2] text-[#8a5c65]",
};

if (submitted) {
return (



←

```
        <div className="text-right">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8b7f89]">
            ABTalks
          </p>

          <p className="text-sm font-bold text-[#34313a]">
            Day {day.dayNumber}
          </p>
        </div>
      </header>

      <div className="mb-8 h-1.5 overflow-hidden rounded-full bg-white/70">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#c28a94] via-[#d7bb7b] to-[#a99bc5] transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      <section className="flex min-h-[70vh] flex-col items-center justify-center rounded-[30px] border border-white/90 bg-white/90 px-5 py-10 text-center shadow-[0_18px_45px_rgba(91,76,100,0.08)] backdrop-blur-sm">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#dcebdd]">
          <span className="text-3xl font-bold text-[#63856b]">✓</span>
        </div>

        <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#66816c]">
          Submission successful
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#34313a]">
          Day {day.dayNumber} complete
        </h1>

        <p className="mt-3 max-w-sm text-sm leading-6 text-[#77717a]">
          Your proof of work has been submitted for this challenge.
          Keep your streak going.
        </p>

        <div className="mt-8 w-full rounded-2xl border border-[#eee7e5] bg-[#fcfaf8] p-4 text-left">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#a0959c]">
              GitHub
            </p>

            <p className="mt-1 truncate text-sm font-medium text-[#45404a]">
              {githubUrl}
            </p>
          </div>

          <div className="my-4 h-px bg-[#eee7e5]" />

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#a0959c]">
              LinkedIn
            </p>

            <p className="mt-1 truncate text-sm font-medium text-[#45404a]">
              {linkedinUrl}
            </p>
          </div>
        </div>

        <Link
          href="/dashboard"
          className="mt-6 w-full rounded-2xl bg-gradient-to-r from-[#b97e88] via-[#c7a866] to-[#a395bf] px-5 py-3.5 text-center text-sm font-semibold text-white shadow-[0_9px_22px_rgba(160,125,135,0.16)] transition active:scale-[0.98]"
        >
          Back to Dashboard
        </Link>

        {nextDay && (
          <Link
            href={`/day/${nextDay.dayNumber}`}
            className="mt-4 text-sm font-semibold text-[#716874] transition hover:text-[#34313a]"
          >
            Continue to Day {nextDay.dayNumber} →
          </Link>
        )}
      </section>
    </div>
  </main>
);
```

}

return (



←

```
      <div className="text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8b7f89]">
          ABTalks Challenge
        </p>

        <p className="mt-1 text-sm font-bold text-[#34313a]">
          Day {day.dayNumber} of {challengeDays.length}
        </p>
      </div>

      <Link
        href="/dashboard"
        className="text-sm font-semibold text-[#716874] transition hover:text-[#34313a]"
      >
        Home
      </Link>
    </header>

    <div className="mb-7 h-1.5 overflow-hidden rounded-full bg-white/70 shadow-inner">
      <div
        className="h-full rounded-full bg-gradient-to-r from-[#c28a94] via-[#d7bb7b] to-[#a99bc5] transition-all"
        style={{ width: `${progress}%` }}
      />
    </div>

    <section>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[#c08a94] px-3 py-1 text-xs font-bold text-white shadow-sm">
          Day {day.dayNumber}
        </span>

        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            difficultyStyle[day.difficulty] ||
            "bg-[#f0ebeb] text-[#6f686e]"
          }`}
        >
          {day.difficulty}
        </span>

        <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-[#716a72]">
          {statusLabel[day.status] || day.status}
        </span>
      </div>

      <p className="mt-5 text-sm font-semibold text-[#897782]">
        {day.theme}
      </p>

      <h1 className="mt-2 text-[30px] font-bold leading-[1.12] tracking-tight text-[#34313a]">
        {day.title}
      </h1>

      <p className="mt-4 text-sm leading-6 text-[#716b74]">
        Complete today&apos;s challenge, build something real, and submit
        your proof of work to keep your learning streak moving.
      </p>
    </section>

    <section className="mt-8 rounded-[24px] border border-white/90 bg-white/90 p-5 shadow-[0_14px_35px_rgba(91,76,100,0.07)]">
      <h2 className="text-base font-bold text-[#34313a]">
        Today&apos;s challenge
      </h2>

      <p className="mt-3 text-sm leading-6 text-[#625d65]">
        {day.title}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-[#eee7e5] bg-[#fcfaf8] p-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#a0959c]">
            Theme
          </p>

          <p className="mt-1 text-sm font-bold text-[#45404a]">
            {day.theme}
          </p>
        </div>

        <div className="rounded-xl border border-[#eee7e5] bg-[#fcfaf8] p-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#a0959c]">
            Difficulty
          </p>

          <p className="mt-1 text-sm font-bold text-[#45404a]">
            {day.difficulty}
          </p>
        </div>
      </div>
    </section>

    <section className="mt-8 rounded-[24px] border border-white/90 bg-white/90 p-5 shadow-[0_14px_35px_rgba(91,76,100,0.07)]">
      <div>
        <h2 className="text-lg font-bold text-[#34313a]">
          Submit your proof
        </h2>

        <p className="mt-1 text-sm leading-5 text-[#77717a]">
          Share the work you completed today.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-5" noValidate>
        <div>
          <label
            htmlFor="github"
            className="mb-2 block text-sm font-semibold text-[#45404a]"
          >
            GitHub repository or commit
          </label>

          <input
            id="github"
            name="github"
            type="url"
            value={githubUrl}
            onChange={(event) => {
              setGithubUrl(event.target.value);

              if (errors.github) {
                setErrors((current) => ({
                  ...current,
                  github: "",
                }));
              }
            }}
            placeholder="https://github.com/username/repository"
            aria-invalid={Boolean(errors.github)}
            className={`w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-[#34313a] outline-none transition placeholder:text-[#aaa1a6] focus:ring-2 focus:ring-[#c08a94]/15 ${
              errors.github
                ? "border-[#d99ba2] focus:border-[#c68b94]"
                : "border-[#e8dfdd] focus:border-[#c08a94]"
            }`}
          />

          {errors.github && (
            <p className="mt-2 text-xs font-medium text-[#a75f67]">
              {errors.github}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="linkedin"
            className="mb-2 block text-sm font-semibold text-[#45404a]"
          >
            LinkedIn post
          </label>

          <input
            id="linkedin"
            name="linkedin"
            type="url"
            value={linkedinUrl}
            onChange={(event) => {
              setLinkedinUrl(event.target.value);

              if (errors.linkedin) {
                setErrors((current) => ({
                  ...current,
                  linkedin: "",
                }));
              }
            }}
            placeholder="https://www.linkedin.com/posts/..."
            aria-invalid={Boolean(errors.linkedin)}
            className={`w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-[#34313a] outline-none transition placeholder:text-[#aaa1a6] focus:ring-2 focus:ring-[#c08a94]/15 ${
              errors.linkedin
                ? "border-[#d99ba2] focus:border-[#c68b94]"
                : "border-[#e8dfdd] focus:border-[#c08a94]"
            }`}
          />

          {errors.linkedin && (
            <p className="mt-2 text-xs font-medium text-[#a75f67]">
              {errors.linkedin}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-2xl bg-gradient-to-r from-[#bd818b] via-[#c8a96d] to-[#a394bd] px-5 py-3.5 text-sm font-bold text-white shadow-[0_9px_22px_rgba(160,125,135,0.16)] transition active:scale-[0.98]"
        >
          Submit Day {day.dayNumber}
        </button>
      </form>
    </section>

    <nav className="mt-8 grid grid-cols-2 gap-3 border-t border-white/60 pt-6">
      {previousDay ? (
        <Link
          href={`/day/${previousDay.dayNumber}`}
          className="rounded-xl border border-white/90 bg-white/70 px-4 py-3 text-center text-sm font-semibold text-[#625c64] shadow-sm transition active:scale-[0.98]"
        >
          ← Day {previousDay.dayNumber}
        </Link>
      ) : (
        <span className="rounded-xl border border-white/60 bg-white/45 px-4 py-3 text-center text-sm font-semibold text-[#aaa1a6]">
          ← Previous
        </span>
      )}

      {nextDay ? (
        <Link
          href={`/day/${nextDay.dayNumber}`}
          className="rounded-xl border border-white/90 bg-white/70 px-4 py-3 text-center text-sm font-semibold text-[#625c64] shadow-sm transition active:scale-[0.98]"
        >
          Day {nextDay.dayNumber} →
        </Link>
      ) : (
        <span className="rounded-xl border border-white/60 bg-white/45 px-4 py-3 text-center text-sm font-semibold text-[#aaa1a6]">
          Next →
        </span>
      )}
    </nav>

    <div className="mt-6 text-center">
      <Link
        href="/dashboard"
        className="text-xs font-semibold text-[#8b8088] transition hover:text-[#625c64]"
      >
        Back to Dashboard
      </Link>
    </div>
  </div>
</main>
```

);
}

Redesign ONLY `/dashboard`.

IMPORTANT:
Do NOT modify:

- `/`
- `/profile`
- `/day/[dayNumber]`
- `data/challengeDays.js`

The MAIN dashboard interaction should be a 60-DAY GRID.

Create a section:

"Your 60-Day Journey"

Display ALL 60 challenge days as compact clickable boxes.

On a 390px mobile screen, use a clean grid such as 5 or 6 columns depending on what looks best.

Each box should show only:

Day number

and a small visual status indicator.

STATUS STYLES:

Completed:

- green/pastel check
- subtle completed styling

Missed:

- muted pink/red styling
- missed indicator

Today:

- visually highlighted
- subtle glow/pulse
- clearly distinguish Day 12

Upcoming:

- light neutral/pastel styling

The boxes should be compact, evenly sized, and easy to tap.

DO NOT show the challenge title inside every box.

IMPORTANT:

Challenge details should NOT be visible initially.

When the user clicks a day box, reveal the details for ONLY that selected day.

Use React state for the selected day.

The details can appear directly underneath the grid as an expandable/selected-day panel.

Clicking another day should replace the currently displayed details.

Clicking the selected day again can close the details.

When Day 12 is selected, show:

Day 12

Containerize and deploy a mini API with Docker

Theme: DevOps
Difficulty: Intermediate
Estimated time: 60–90 min

Show a short:

"What you'll do"

section explaining the task.

Then show:

[ Continue Challenge → ]

This MUST navigate to:

`/day/12`

Also provide a way to close the details.

When a completed day is clicked:

Show:

✓ Day X

Challenge name

Then:

[ View Submission → ]

Clicking "View Submission" should reveal or open the submission information:

- GitHub URL
- LinkedIn URL
- submitted date

Do NOT show the full challenge instructions for completed days unless needed.

When a missed day is clicked:

Show:

Day X
Challenge name

Missed

Optionally provide:

[ View Details ]

but keep it visually secondary.

When an upcoming day is clicked:

Show:

Day X
Challenge name

Theme
Difficulty

"Upcoming"

Do not show submission information because it has not been submitted.

Above the grid, keep a compact progress header:

"Your 60-Day Journey"

12 / 60

20% complete

🔥 6 day streak

Do NOT make this a large statistics dashboard.

The 60-day grid itself should be the main visual element.

Above the 60-day grid, show a featured "Today's Challenge" card for Day 12.

Show:

Day 12
Containerize and deploy a mini API with Docker

[ Continue Challenge → ]

[ View Details ]

"View Details" should select/highlight Day 12 in the 60-day grid and reveal its details.

Avoid duplicating a large amount of information.

Use the existing ABTalks light pastel visual identity.

Background:

- light pastel gradient
- soft lavender/blue/cream tones
- not too light
- not too dark
- not neon
- not heavily saturated

Cards:

- white/light background
- rounded corners
- subtle border
- soft shadow

60-day boxes:

- compact
- clean
- slightly rounded
- clear status colors
- subtle hover/tap effect

Today's Day 12 box should be the most noticeable.

Primary target: 390px.

Make sure:

- All 60 boxes fit naturally within the screen.
- No horizontal overflow.
- Boxes remain large enough to tap.
- Selected details are readable.
- Bottom navigation doesn't cover content.

Keep:

Home → `/`
Dashboard → `/dashboard`
Profile → `/profile`

Dashboard is the active tab.

Use the existing `challengeDays` array.

Do NOT create another challenge data source.

Use the existing statuses:

completed
missed
today
upcoming

Use the submission information already stored on each day.

Do NOT add:

- database
- authentication
- API
- Redux
- Zustand
- TypeScript
- new dependencies

React `useState` is enough for the selected-day interaction.

ONLY modify `/dashboard`.

Do not modify:

`/`
`/profile`
`/day/[dayNumber]`
`data/challengeDays.js`

Do not change existing challenge data.

Give me complete working code for every NEW or MODIFIED file.

Clearly label each file with its exact path.

Do not give pseudocode.

Do not create a ZIP.

At the end, tell me exactly which files were modified.

"use client";

import Link from "next/link";
import { useState } from "react";
import { challengeDays } from "../../data/challengeDays";

const TOTAL\_DAYS = 60;
const TODAY = 12;

function getStatus(day) {
return day?.status || "upcoming";
}

function initials(name = "Ananya Menon") {
return name
.split(" ")
.map((part) => part[0])
.join("")
.slice(0, 2)
.toUpperCase();
}

function formatList(value) {
if (!value) return [];
if (Array.isArray(value)) return value;
return [value];
}

function getDescription(day) {
return (
day?.description ||
day?.details ||
day?.overview ||
day?.goal ||
"Complete this practical challenge and submit your proof of work."
);
}

function getRequirements(day) {
return formatList(
day?.requirements ||
day?.requirement ||
day?.tasks
);
}

function getSubmission(day) {
const submission = day?.submissionData || day?.submission;

return {
github:
day?.githubUrl ||
day?.github ||
day?.githubLink ||
submission?.githubUrl ||
submission?.github ||
submission?.githubLink ||
"",
linkedin:
day?.linkedinUrl ||
day?.linkedin ||
day?.linkedinLink ||
submission?.linkedinUrl ||
submission?.linkedin ||
submission?.linkedinLink ||
"",
submittedDate:
day?.submittedDate ||
day?.submittedAt ||
day?.submissionDate ||
submission?.submittedDate ||
submission?.submittedAt ||
submission?.date ||
"",
};
}

function statusLabel(day) {
const status = getStatus(day);

if (status === "completed") return "Completed";
if (status === "missed") return "Missed";
if (status === "today" || day?.dayNumber === TODAY) return "Today";

return "Upcoming";
}

export default function DashboardPage() {
const [selectedDayNumber, setSelectedDayNumber] = useState(null);
const [showSubmission, setShowSubmission] = useState(false);

const today =
challengeDays.find((day) => day.dayNumber === TODAY) ||
challengeDays[TODAY - 1];

const selectedDay =
challengeDays.find(
(day) => day.dayNumber === selectedDayNumber
) || null;

const completedDays = challengeDays.filter(
(day) => getStatus(day) === "completed"
).length;

const currentStreak = 6;
const progress = Math.round((TODAY / TOTAL\_DAYS) \* 100);

function selectDay(dayNumber) {
if (selectedDayNumber === dayNumber) {
setSelectedDayNumber(null);
setShowSubmission(false);
return;
}

```
setSelectedDayNumber(dayNumber);
setShowSubmission(false);

window.setTimeout(() => {
  document
    .getElementById("selected-day-details")
    ?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
}, 50);
```

}

function showTodayDetails() {
setSelectedDayNumber(TODAY);
setShowSubmission(false);

```
window.setTimeout(() => {
  document
    .getElementById("journey-grid")
    ?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
}, 50);
```

}

const selectedStatus = selectedDay
? getStatus(selectedDay)
: null;

const selectedSubmission = selectedDay
? getSubmission(selectedDay)
: null;

return (



```
    {/* HEADER */}
    <header className="pt-5 sm:pt-7">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 transition active:scale-[0.97]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3e4d51] text-sm font-bold text-white shadow-sm">
            AB
          </span>

          <span className="text-base font-bold tracking-tight">
            ABTalks
          </span>
        </Link>

        <Link
          href="/profile"
          aria-label="Open Ananya Menon's profile"
          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#b8c4c5] text-[11px] font-bold text-white shadow-[0_5px_16px_rgba(70,80,80,0.12)] transition active:scale-95"
        >
          {initials()}
        </Link>
      </div>

      <div className="mt-6">
        <p className="text-sm font-medium text-[#7d888b]">
          Good morning, Ananya 👋
        </p>

        <h1 className="mt-1 text-[27px] font-bold leading-tight tracking-[-0.03em]">
          Your 60-day journey
        </h1>

        <p className="mt-1 text-sm text-[#818b8d]">
          Keep building. Keep showing up.
        </p>
      </div>
    </header>

    {/* COMPACT PROGRESS */}
    <section className="mt-5">
      <div className="rounded-[22px] border border-white/90 bg-white/75 p-4 shadow-[0_10px_28px_rgba(75,82,90,0.06)]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#8b9698]">
              Progress
            </p>

            <p className="mt-1 text-lg font-bold text-[#384143]">
              {TODAY} / {TOTAL_DAYS} days
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm font-bold text-[#617477]">
              {progress}% complete
            </p>

            <p className="mt-1 text-xs font-semibold text-[#858f91]">
              🔥 {currentStreak} day streak
            </p>
          </div>
        </div>

        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#e8ebeb]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#b6d7df] via-[#c7d9ca] to-[#d6c8df] transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </section>

    {/* TODAY'S CHALLENGE */}
    <section className="mt-6">
      <div className="overflow-hidden rounded-[27px] border border-white/90 bg-gradient-to-br from-[#e4f1f4] via-[#edf5ed] to-[#eee8f5] p-5 shadow-[0_18px_42px_rgba(75,88,91,0.09)] sm:p-7">

        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-white/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.13em] text-[#647477] shadow-sm">
            Today&apos;s challenge
          </span>

          <span className="rounded-full bg-white/65 px-3 py-1.5 text-[10px] font-bold text-[#748184]">
            Day {TODAY}
          </span>
        </div>

        <div className="mt-5">
          <h2 className="text-[24px] font-bold leading-[1.18] tracking-[-0.025em] text-[#292f31]">
            {today?.title ||
              "Containerize and deploy a mini API with Docker"}
          </h2>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#657477]">
              {today?.theme || "DevOps"}
            </span>

            <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#657477]">
              {today?.difficulty || "Intermediate"}
            </span>

            {today?.estimatedTime && (
              <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#657477]">
                {today.estimatedTime}
              </span>
            )}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-2.5">
            <Link
              href={`/day/${TODAY}`}
              className="flex min-h-12 items-center justify-center rounded-2xl bg-[#43595d] px-5 py-3.5 text-sm font-bold text-white shadow-[0_9px_22px_rgba(67,89,93,0.16)] transition hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Continue Challenge →
            </Link>

            <button
              type="button"
              onClick={showTodayDetails}
              className="flex min-h-11 items-center justify-center rounded-2xl border border-white bg-white/80 px-5 py-3 text-sm font-bold text-[#5f7073] shadow-sm transition active:scale-[0.98]"
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </section>

    {/* MAIN JOURNEY */}
    <section
      id="journey-grid"
      className="mt-7 scroll-mt-5"
    >
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8a9698]">
            Your progress
          </p>

          <h2 className="mt-1 text-xl font-bold tracking-tight">
            Your 60-Day Journey
          </h2>
        </div>

        <p className="text-[10px] font-semibold text-[#919a9c]">
          Tap a day
        </p>
      </div>

      {/* 60 DAY GRID */}
      <div className="mt-4 rounded-[25px] border border-white/90 bg-white/80 p-4 shadow-[0_14px_34px_rgba(70,80,85,0.06)]">
        <div className="grid grid-cols-6 gap-2">
          {Array.from({ length: TOTAL_DAYS }, (_, index) => {
            const dayNumber = index + 1;

            const day =
              challengeDays.find(
                (item) => item.dayNumber === dayNumber
              ) || challengeDays[index];

            const status = getStatus(day);
            const isToday = dayNumber === TODAY;
            const isSelected =
              selectedDayNumber === dayNumber;

            let boxClass =
              "border-[#e4e8e8] bg-[#f4f6f6] text-[#9aa3a5]";

            if (status === "completed") {
              boxClass =
                "border-[#cde1d6] bg-[#e5f2e9] text-[#557261]";
            }

            if (status === "missed") {
              boxClass =
                "border-[#ead5da] bg-[#f8e9ec] text-[#9a6d76]";
            }

            if (status === "upcoming") {
              boxClass =
                "border-[#e4e7e8] bg-[#f5f6f5] text-[#9da5a6]";
            }

            if (status === "today" || isToday) {
              boxClass =
                "border-[#8ebdc7] bg-[#dceef2] text-[#3d6971] shadow-[0_0_0_2px_rgba(142,189,199,0.12)]";
            }

            if (isSelected) {
              boxClass +=
                " ring-2 ring-[#719faa] ring-offset-2 ring-offset-white";
            }

            return (
              <button
                key={dayNumber}
                type="button"
                onClick={() => selectDay(dayNumber)}
                aria-label={`View Day ${dayNumber}`}
                aria-pressed={isSelected}
                className={`relative flex h-10 min-w-0 items-center justify-center rounded-[10px] border text-[11px] font-bold transition duration-150 hover:-translate-y-0.5 active:scale-90 ${boxClass}`}
              >
                {status === "completed" && (
                  <span className="absolute right-1 top-0.5 text-[7px] font-bold">
                    ✓
                  </span>
                )}

                {isToday && (
                  <span className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#669da8] shadow-[0_0_0_3px_rgba(102,157,168,0.10)]" />
                )}

                {dayNumber}
              </button>
            );
          })}
        </div>

        {/* LEGEND */}
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#edf0f0] pt-3 text-[9px] font-semibold text-[#899396]">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[4px] bg-[#cde1d6]" />
            Completed
          </span>

          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[4px] bg-[#ead5da]" />
            Missed
          </span>

          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[4px] bg-[#8ebdc7]" />
            Today
          </span>

          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[4px] bg-[#e4e7e8]" />
            Upcoming
          </span>
        </div>
      </div>

      {/* SELECTED DAY DETAILS */}
      {selectedDay && (
        <div
          id="selected-day-details"
          className="mt-4 overflow-hidden rounded-[24px] border border-white/90 bg-white/90 shadow-[0_14px_34px_rgba(70,80,85,0.07)]"
        >
          <div className="p-5">

            {/* DETAILS HEADER */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eaf1f2] text-xs font-bold text-[#5d7377]">
                    {selectedDayNumber}
                  </span>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#90999b]">
                      Selected day
                    </p>

                    <p className="text-sm font-bold text-[#394345]">
                      Day {selectedDayNumber}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedDayNumber(null);
                  setShowSubmission(false);
                }}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f1f3f3] text-sm font-bold text-[#778184] transition active:scale-90"
                aria-label="Close details"
              >
                ×
              </button>
            </div>

            {/* STATUS */}
            <div className="mt-4">
              <span
                className={`inline-flex rounded-full px-3 py-1.5 text-[10px] font-bold ${
                  selectedStatus === "completed"
                    ? "bg-[#e4f2e8] text-[#557461]"
                    : selectedStatus === "missed"
                    ? "bg-[#f8e8eb] text-[#986b75]"
                    : selectedStatus === "today"
                    ? "bg-[#dceef2] text-[#426b73]"
                    : "bg-[#f0f2f2] text-[#7c8688]"
                }`}
              >
                {selectedStatus === "completed"
                  ? "✓ Completed"
                  : selectedStatus === "missed"
                  ? "Missed"
                  : selectedStatus === "today" ||
                    selectedDayNumber === TODAY
                  ? "Today"
                  : "Upcoming"}
              </span>
            </div>

            {/* TITLE */}
            <h3 className="mt-4 text-[20px] font-bold leading-6 tracking-tight text-[#303638]">
              {selectedDay?.title ||
                `Day ${selectedDayNumber} Challenge`}
            </h3>

            {/* COMPLETED */}
            {selectedStatus === "completed" && (
              <div className="mt-4">
                <div className="rounded-2xl border border-[#d9e8de] bg-[#f4faf6] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7d9385]">
                    Challenge completed
                  </p>

                  <p className="mt-2 text-sm leading-5 text-[#687770]">
                    You completed this challenge and published your proof.
                  </p>
                </div>

                {!showSubmission ? (
                  <button
                    type="button"
                    onClick={() => setShowSubmission(true)}
                    className="mt-3 flex min-h-11 w-full items-center justify-center rounded-2xl border border-[#dce8df] bg-[#f4faf6] px-4 py-3 text-sm font-bold text-[#557161] transition active:scale-[0.98]"
                  >
                    View Submission →
                  </button>
                ) : (
                  <div className="mt-3 rounded-2xl border border-[#dce8df] bg-[#f4faf6] p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7d9385]">
                        Submission
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          setShowSubmission(false)
                        }
                        className="text-[10px] font-bold text-[#71827a]"
                      >
                        Hide
                      </button>
                    </div>

                    <div className="mt-3 space-y-3">
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#95a29c]">
                          GitHub
                        </p>

                        {selectedSubmission?.github ? (
                          <a
                            href={selectedSubmission.github}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-1 block break-all text-xs font-semibold text-[#52737a] underline underline-offset-2"
                          >
                            {selectedSubmission.github}
                          </a>
                        ) : (
                          <p className="mt-1 text-xs text-[#87918e]">
                            GitHub submission not available.
                          </p>
                        )}
                      </div>

                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#95a29c]">
                          LinkedIn
                        </p>

                        {selectedSubmission?.linkedin ? (
                          <a
                            href={selectedSubmission.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-1 block break-all text-xs font-semibold text-[#52737a] underline underline-offset-2"
                          >
                            {selectedSubmission.linkedin}
                          </a>
                        ) : (
                          <p className="mt-1 text-xs text-[#87918e]">
                            LinkedIn submission not available.
                          </p>
                        )}
                      </div>

                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#95a29c]">
                          Submitted
                        </p>

                        <p className="mt-1 text-xs font-semibold text-[#697671]">
                          {selectedSubmission?.submittedDate ||
                            "Submission date not available."}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TODAY */}
            {(selectedStatus === "today" ||
              selectedDayNumber === TODAY) && (
              <div className="mt-4">
                <div className="rounded-2xl border border-[#e1eaec] bg-[#f6fafb] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#819397]">
                    What you&apos;ll do
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#687679]">
                    {getDescription(selectedDay)}
                  </p>

                  {getRequirements(selectedDay).length > 0 && (
                    <div className="mt-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#819397]">
                        Main requirements
                      </p>

                      <ul className="mt-2 space-y-2">
                        {getRequirements(selectedDay).map(
                          (requirement, index) => (
                            <li
                              key={`${requirement}-${index}`}
                              className="flex gap-2 text-xs leading-5 text-[#687679]"
                            >
                              <span className="mt-1 text-[#79a9b2]">
                                ✓
                              </span>

                              <span>{requirement}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  )}

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {selectedDay?.theme && (
                      <div className="rounded-xl border border-[#e2e9ea] bg-white p-3">
                        <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#9aa3a5]">
                          Theme
                        </p>

                        <p className="mt-1 text-xs font-bold text-[#5d6c6f]">
                          {selectedDay.theme}
                        </p>
                      </div>
                    )}

                    {selectedDay?.difficulty && (
                      <div className="rounded-xl border border-[#e2e9ea] bg-white p-3">
                        <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#9aa3a5]">
                          Difficulty
                        </p>

                        <p className="mt-1 text-xs font-bold text-[#5d6c6f]">
                          {selectedDay.difficulty}
                        </p>
                      </div>
                    )}
                  </div>

                  {selectedDay?.estimatedTime && (
                    <p className="mt-3 text-xs font-semibold text-[#7b8789]">
                      Estimated time:{" "}
                      <span className="text-[#566568]">
                        {selectedDay.estimatedTime}
                      </span>
                    </p>
                  )}

                  <p className="mt-3 text-xs leading-5 text-[#788486]">
                    Submit your GitHub work and LinkedIn proof after completing the challenge.
                  </p>
                </div>

                <Link
                  href={`/day/${TODAY}`}
                  className="mt-3 flex min-h-12 w-full items-center justify-center rounded-2xl bg-[#435b5f] px-4 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(67,91,95,0.14)] transition hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  Continue Challenge →
                </Link>
              </div>
            )}

            {/* MISSED */}
            {selectedStatus === "missed" && (
              <div className="mt-4">
                <div className="rounded-2xl border border-[#ead9dd] bg-[#fcf4f5] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#9a7a81]">
                    Missed
                  </p>

                  <p className="mt-2 text-sm leading-5 text-[#7c686d]">
                    This challenge was not submitted.
                  </p>
                </div>

                <Link
                  href={`/day/${selectedDayNumber}`}
                  className="mt-3 flex min-h-11 w-full items-center justify-center rounded-2xl border border-[#ead9dd] bg-white px-4 py-3 text-sm font-bold text-[#806a70] transition active:scale-[0.98]"
                >
                  View Details →
                </Link>
              </div>
            )}

            {/* UPCOMING */}
            {selectedStatus === "upcoming" && (
              <div className="mt-4">
                <div className="rounded-2xl border border-[#e6e8e8] bg-[#f8f9f8] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#939b9c]">
                    Coming up
                  </p>

                  <p className="mt-2 text-sm leading-5 text-[#737d7f]">
                    This challenge will become available as you progress through your 60-day journey.
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {selectedDay?.theme && (
                      <div className="rounded-xl border border-[#e4e7e7] bg-white p-3">
                        <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#9da4a5]">
                          Theme
                        </p>

                        <p className="mt-1 text-xs font-bold text-[#687476]">
                          {selectedDay.theme}
                        </p>
                      </div>
                    )}

                    {selectedDay?.difficulty && (
                      <div className="rounded-xl border border-[#e4e7e7] bg-white p-3">
                        <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#9da4a5]">
                          Difficulty
                        </p>

                        <p className="mt-1 text-xs font-bold text-[#687476]">
                          {selectedDay.difficulty}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>

    {/* SMALL JOURNEY NOTE */}
    <section className="mt-7">
      <div className="rounded-[23px] border border-white/90 bg-white/65 p-5 shadow-[0_10px_26px_rgba(70,80,85,0.04)]">
        <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#929b9d]">
          Keep moving
        </p>

        <p className="mt-2 text-sm font-semibold leading-6 text-[#657073]">
          Every completed box is another piece of proof that you showed up.
        </p>
      </div>
    </section>

    {/* QUICK ACTIONS */}
    <section className="mt-6 grid grid-cols-2 gap-3">
      <Link
        href="/profile"
        className="flex min-h-12 items-center justify-between rounded-2xl border border-white bg-white/80 px-4 text-xs font-bold text-[#566467] shadow-sm transition active:scale-[0.98]"
      >
        Profile
        <span>→</span>
      </Link>

      <Link
        href="/"
        className="flex min-h-12 items-center justify-between rounded-2xl border border-white bg-white/80 px-4 text-xs font-bold text-[#566467] shadow-sm transition active:scale-[0.98]"
      >
        Home
        <span>→</span>
      </Link>
    </section>
  </div>
</main>
```

);
}
