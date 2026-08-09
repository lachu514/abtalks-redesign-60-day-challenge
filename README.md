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
| `/day/12` | Challenge Day | ⏳ not yet built |

**Note:** the Dashboard's progress grid links to `/day/1` through `/day/60`.
Until the Challenge Day screen is built, every one of those links 404s —
including `/day/12`. This is expected at this stage of the build, the same
way `/dashboard` intentionally 404'd from the Landing page before this step.

## Stack

- **Next.js 14** (App Router) — file-based routing gives the required routes directly
- **Plain JavaScript** — no TypeScript
- **Tailwind CSS** — mobile-first utility styling
- **lucide-react** — icons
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

## Project structure

```
app/
  layout.jsx           shared HTML shell + font loading + <BottomNav />
  page.jsx             Landing page ("/")
  dashboard/page.jsx   Student Dashboard ("/dashboard")
  globals.css          Tailwind directives + a few base/accessibility rules
components/
  BottomNav.jsx        fixed bottom tab bar (Home / Dashboard), only client component in the app
  Badge.jsx            small colored pill for difficulty/status labels
  EmptyState.jsx       reusable "nothing here yet" block (zero-streak now, missed-day next)
  StreakCard.jsx       current streak, longest streak, total completed — all derived, none stored
  DayCard.jsx          highlighted "today's challenge" card
  ProgressGrid.jsx     60-cell interactive day picker, 6 columns for a real tap target at 390px
data/
  student.js       mock "current student" object (currentDay = 12)
  challengeDays.js all 60 challenge days: title, theme, difficulty, status, submission
```

`day/[dayNumber]/page.jsx` (the Challenge Day screen) will be added next.

## Dashboard notes

- The profile row and social links are written inline in `dashboard/page.jsx`
  rather than as their own component — they're a handful of lines that only
  appear once, so a dedicated component would just be indirection.
- All three streak numbers (current streak, longest streak, total completed)
  are computed at render time from `challengeDays` inside `StreakCard.jsx`
  — nothing is stored, so nothing can drift out of sync with the day list.
- The Landing page's mini heatmap (12 columns, `aria-hidden`, decorative)
  and the Dashboard's progress grid (6 columns, tappable, with visible day
  numbers) intentionally look different: one is atmosphere, the other is a
  navigation control that needs a real touch target at 390px.
- `BottomNav` is the one client component (`"use client"`) in the project —
  it needs the current path to highlight the active tab. Everything else
  is a plain server component reading static data.

## Mock data notes

- `data/student.js` sets `currentDay: 12`, which is why `/day/12` is the
  challenge day the evaluator will screenshot as "today."
- `data/challengeDays.js` hand-sets `status` per day (`completed`, `missed`,
  `today`, `upcoming`) rather than computing it from real dates — this keeps
  the app deterministic for screenshots and avoids date-math edge cases.
- **Day 5 is deliberately `missed`** and **Day 12 is `today`** so the
  missed-day and current-day states are always present in the sample data.
- `student.avatarUrl` is deliberately `null` to exercise the empty-profile
  fallback (initials avatar instead of a broken image).
- Streak counts are **not stored** — they're derived on the fly from
  `challengeDays` wherever needed, so they can't drift out of sync with the
  day list.

## Design direction

- Colors, type pairing (Fraunces display / IBM Plex Mono for data / Inter for
  body), and the commit-heatmap hero graphic are documented inline as code
  comments in `tailwind.config.js` and `app/page.jsx`.
- The hero's mini progress grid is not decorative — it's rendered directly
  from `challengeDays`, using the same status colors the real dashboard will use.

## Deployment

Not yet deployed. Once all three routes are built, this will be deployed to
Vercel and the live URL added here.

## AI usage

See [`AI_USAGE_LOG.md`](./AI_USAGE_LOG.md) for a running log of how AI
assistance was used throughout this build.
