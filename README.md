# ABTalks — 60-Day Build Challenge (Redesign)

Hackathon entry for **Problem 1: Redesign ABTalks** — a mobile-first redesign of
a 60-day coding challenge platform for Indian college students. Students build
something every day and prove it with a GitHub commit and a LinkedIn post.

No login, no accounts, no database — everything runs on static mock data.

## Required routes

| Route | Screen | Status |
|---|---|---|
| `/` | Landing | ✅ built |
| `/dashboard` | Student Dashboard | ✅ built |
| `/day/[dayNumber]` (e.g. `/day/12`) | Challenge Day | ✅ built |

Additional route beyond the original three:

| Route | Screen | Status |
|---|---|---|
| `/profile` | Student Profile | ✅ built |

## Stack

- **Next.js 14** (App Router) — file-based routing gives the required routes directly
- **Plain JavaScript** — no TypeScript
- **Tailwind CSS** — mobile-first utility styling (inline hex/arbitrary values on
  `/dashboard` and `/profile`, rather than the named design tokens `/` and
  `/day/[dayNumber]` use — see "Design direction" below)
- **Static JS mock data** in `/data` — no database, no API calls
- Local **React state** only where needed (no Zustand, no Context)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The layout and content
are designed for a **390px mobile viewport** first; wider screens get the
same content reflowed, not new features.

## Live deployment

[https://abtalks-redesign-60-day-challenge.vercel.app/](https://abtalks-redesign-60-day-challenge.vercel.app/)

## Project structure
```
app/
  layout.jsx                 shared HTML shell + font loading
  page.jsx                   Landing page ("/")
  dashboard/page.jsx         Student Dashboard ("/dashboard") — client component
  day/[dayNumber]/page.js    Challenge Day screen ("/day/12", etc.)
  profile/page.jsx           Student Profile screen ("/profile") — client-rendered, self-contained
  globals.css                Tailwind directives + a few base/accessibility rules
data/
  student.js       mock "current student" object (currentDay = 12)
  challengeDays.js all 60 challenge days: title, theme, difficulty, status, submission
```

> **Note:** `/dashboard` and `/profile` are currently self-contained — neither
> imports a shared component library (no `Badge`, `EmptyState`, `StreakCard`,
> `DayCard`, or `ProgressGrid`). Whether those files still exist elsewhere in
> the project (e.g. still used by `/` or `/day/[dayNumber]`) hasn't been
> confirmed in this pass — worth checking before deleting anything.

## Dashboard (`/dashboard`) notes

- Client component (`"use client"`) — needed for the interactive day grid.
- Imports `challengeDays` via a relative path (`../../data/challengeDays`),
  not the `@/` alias used elsewhere.
- `TOTAL_DAYS` (60), `TODAY` (12), and `currentStreak` (6) are hardcoded
  constants in this file — not derived from `challengeDays` or read from
  `data/student.js`.
- Tapping a day in the 60-day grid doesn't navigate anywhere — it expands an
  inline "selected day" details panel below the grid (toggle via local
  `useState`), auto-scrolled into view. The panel's content branches on the
  day's status:
  - **completed** → a "View Submission →" toggle reveals the stored GitHub
    link, LinkedIn link, and submission date (looked up defensively across
    several possible field-name variants — `githubUrl`/`github`/`githubLink`,
    `submission.githubUrl`, etc. — since the exact shape of `challengeDays`
    entries isn't confirmed to be consistent).
  - **today** → shows a description, a requirements checklist, theme/
    difficulty chips, and a "Continue Challenge →" link to `/day/12`.
  - **missed** → a short "not submitted" note plus "View Details →" linking
    to `/day/[dayNumber]` for that day.
  - **upcoming** → a "coming up" note with theme/difficulty, no link.
- Only two links leave the day grid entirely: "Continue Challenge" (today,
  always `/day/12`) and missed-day "View Details" (`/day/[dayNumber]`).
- Header avatar links to `/profile`; a "Quick Actions" section near the
  bottom links to `/profile` and `/`.

## Profile (`/profile`) notes

- Fully self-contained: defines its own local `student` object (name, role,
  college, year, track, day/streak/completion numbers) rather than importing
  `data/student.js` or deriving anything from `data/challengeDays.js`.
- These numbers are **separate from** the dashboard's hardcoded numbers —
  e.g. `longestStreak` and `proofsPublished` only exist here, not on the
  dashboard, and `currentStreak` is duplicated in both places rather than
  shared. Updating one won't update the other.
- Two small local components at the bottom of the file (`AchievementCard`,
  `TimelineItem`) — not extracted into `/components`.
- Links out to `/day/12` ("Continue Today's Challenge"), `/dashboard`, and
  back to itself via the header.

## Challenge Day (`/day/[dayNumber]`) notes

*(as originally built — not touched in this pass)*

- Dynamic route reads `params.dayNumber`, looks it up in `challengeDays`, and
  calls Next.js's `notFound()` for anything outside 1–60.
- Shows the day's title, theme, difficulty, an estimated time derived from
  difficulty, and a short "what counts as done" checklist.
- The GitHub/LinkedIn submission form uses local `useState` only; a valid
  submission flips to a success state for the rest of the session (not
  persisted).
- Already-`completed` days show their stored mock submission instead of a
  form; `missed`/`upcoming` days show an empty-state message with a link
  back to today's challenge.
- Prev/next day navigation, disabled at the 1 and 60 boundaries; a link back
  to `/dashboard` sits at the top.

## Mock data notes

- `data/student.js` sets `currentDay: 12`, which is why `/day/12` is the
  challenge day the evaluator will screenshot as "today." (Note: `/dashboard`
  and `/profile` no longer read this file — see above.)
- `data/challengeDays.js` hand-sets `status` per day (`completed`, `missed`,
  `today`, `upcoming`) rather than computing it from real dates.
- Day 5 is deliberately `missed` and Day 12 is `today`, so both states are
  always present in the sample data.

## Design direction

- The Landing page and Challenge Day screen use named Tailwind tokens
  (documented in `tailwind.config.js`) and a Fraunces/Plex Mono/Inter type
  pairing.
- `/dashboard` and `/profile` currently use inline hex colors and a soft
  pastel violet/blue/peach gradient aesthetic directly in their `className`
  strings, rather than the named tokens — a different visual system from the
  rest of the app. Worth deciding whether to reconcile these before final
  submission.

## AI usage

See [`AI_USAGE_LOG.md`](./AI_USAGE_LOG.md) for a running log of how AI
assistance was used throughout this build.

