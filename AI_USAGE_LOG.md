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

## How to keep this log going

Add a dated entry each work session covering: what AI was asked to do, what
it produced, and what a human reviewed/decided/changed. Be specific about
AI-authored vs. human-directed decisions rather than a blanket "AI helped."
