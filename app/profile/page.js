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
  (student.currentDay / student.totalDays) * 100
);

export default function ProfilePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[linear-gradient(145deg,#fbfaff_0%,#f5f3ff_35%,#f2f8ff_70%,#ffffff_100%)] text-slate-900">
      <div className="mx-auto w-full max-w-[390px] px-4 pb-28 pt-5">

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
  );
}


/* =========================================================
   ACHIEVEMENT CARD
========================================================= */

function AchievementCard({ icon, value, label, detail }) {
  return (
    <div className="rounded-[22px] border border-white/90 bg-white/90 p-4 shadow-[0_10px_30px_rgba(91,82,140,0.05)]">
      <div className="flex items-center justify-between">
        <span className="text-[18px]">{icon}</span>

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
  );
}


/* =========================================================
   TIMELINE ITEM
========================================================= */

function TimelineItem({
  number,
  title,
  text,
  completed = false,
  current = false,
}) {
  return (
    <div className="flex gap-3">
      <div className="flex w-8 shrink-0 flex-col items-center">
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-full text-[9px] font-extrabold ${
            current
              ? "bg-violet-500 text-white shadow-sm"
              : completed
              ? "bg-violet-100 text-violet-600"
              : "bg-slate-100 text-slate-400"
          }`}
        >
          {number}
        </div>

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
  );
}