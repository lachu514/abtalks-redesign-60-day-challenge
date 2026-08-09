// Dashboard-only. All three numbers are derived here from `challengeDays`
// at render time — nothing is stored, so nothing can drift out of sync
// with the day list itself (see data/challengeDays.js comments).

import { Flame } from "lucide-react";
import EmptyState from "./EmptyState";

function getCurrentStreak(days, currentDay) {
  let streak = 0;
  for (let n = currentDay - 1; n >= 1; n--) {
    const day = days.find((d) => d.dayNumber === n);
    if (day?.status === "completed") {
      streak += 1;
    } else {
      break;
    }
  }
  return streak;
}

function getLongestStreak(days) {
  let longest = 0;
  let run = 0;
  for (const day of days) {
    if (day.status === "completed") {
      run += 1;
      longest = Math.max(longest, run);
    } else {
      run = 0;
    }
  }
  return longest;
}

export default function StreakCard({ challengeDays, currentDay }) {
  const currentStreak = getCurrentStreak(challengeDays, currentDay);
  const longestStreak = getLongestStreak(challengeDays);
  const totalCompleted = challengeDays.filter((d) => d.status === "completed").length;

  return (
    <section className="rounded-2xl bg-ink px-5 py-6 text-paper">
      {currentStreak > 0 ? (
        <div className="flex items-center gap-3">
          <Flame size={28} className="shrink-0 text-ember" strokeWidth={2.25} />
          <div>
            <p className="font-mono text-3xl leading-none">{currentStreak}</p>
            <p className="mt-1 text-[12px] text-paper/60">day streak</p>
          </div>
        </div>
      ) : (
        // Edge case: first day / no streak yet. Zero doesn't read as
        // failure — it reads as an invitation to start.
        <EmptyState
          compact
          tone="onDark"
          icon={Flame}
          title="Start your streak today"
          message="Complete today's challenge to light your first streak."
        />
      )}

      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-paper/15 pt-4">
        <div>
          <p className="font-mono text-lg">{longestStreak}</p>
          <p className="text-[11px] text-paper/60">longest streak</p>
        </div>
        <div>
          <p className="font-mono text-lg">{totalCompleted}</p>
          <p className="text-[11px] text-paper/60">days completed</p>
        </div>
      </div>
    </section>
  );
}
