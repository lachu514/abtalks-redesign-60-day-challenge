// Dashboard-only. Six columns (not the Landing hero's dense 12-column
// heatmap) so each cell is large enough to tap reliably at 390px — this
// grid is a real navigation control, not decoration, so touch target size
// matters here in a way it didn't for the hero.

import Link from "next/link";

const DOT_COLOR = {
  completed: "bg-signal",
  missed: "bg-missed",
  today: "bg-ember",
  upcoming: "bg-line",
};

const CELL_STYLES = {
  completed: `${DOT_COLOR.completed} text-paper`,
  missed: `${DOT_COLOR.missed} text-paper`,
  today: `${DOT_COLOR.today} text-paper`,
  upcoming: `${DOT_COLOR.upcoming} text-ink/50`,
};

const LEGEND = [
  { status: "completed", label: "Done" },
  { status: "missed", label: "Missed" },
  { status: "today", label: "Today" },
  { status: "upcoming", label: "Upcoming" },
];

export default function ProgressGrid({ challengeDays }) {
  return (
    <section>
      <h2 className="font-display text-xl italic">60-day progress</h2>
      <p className="mt-1 text-[13px] text-ink/60">Tap any day to open it.</p>

      <div className="mt-4 grid grid-cols-6 gap-2">
        {challengeDays.map((day) => (
          <Link
            key={day.dayNumber}
            href={`/day/${day.dayNumber}`}
            aria-label={`Day ${day.dayNumber}, ${day.status}`}
            className={`flex aspect-square items-center justify-center rounded-lg font-mono text-[11px] transition-transform active:scale-95 ${CELL_STYLES[day.status]}`}
          >
            {day.dayNumber}
          </Link>
        ))}
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
        {LEGEND.map((item) => (
          <li key={item.status} className="flex items-center gap-1.5 text-[11px] text-ink/60">
            <span className={`h-2 w-2 rounded-full ${DOT_COLOR[item.status]}`} />
            {item.label}
          </li>
        ))}
      </ul>
    </section>
  );
}
