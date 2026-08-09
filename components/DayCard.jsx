// Highlighted "today's challenge" card on the Dashboard. Tapping it is the
// dashboard's one primary action, per the approved design direction.

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Badge from "./Badge";

const DIFFICULTY_TONE = {
  Beginner: "beginner",
  Intermediate: "intermediate",
  Advanced: "advanced",
};

export default function DayCard({ day }) {
  return (
    <Link
      href={`/day/${day.dayNumber}`}
      className="block rounded-2xl border border-line bg-ink/5 px-5 py-5 transition-transform active:scale-[0.98]"
    >
      <p className="font-mono text-[11px] uppercase tracking-widest2 text-signalDark">
        Today · Day {day.dayNumber}
      </p>
      <h3 className="mt-2 text-lg font-medium leading-snug">{day.title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        <Badge tone="muted">{day.theme}</Badge>
        <Badge tone={DIFFICULTY_TONE[day.difficulty] ?? "muted"}>{day.difficulty}</Badge>
      </div>
      <span className="mt-4 inline-flex items-center gap-2 font-medium text-ember">
        Start today&apos;s challenge
        <ArrowRight size={16} strokeWidth={2.25} />
      </span>
    </Link>
  );
}
