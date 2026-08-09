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
      <main className="min-h-screen bg-[linear-gradient(145deg,#f7e2e5_0%,#fbf2dc_48%,#eee9f7_100%)] px-4 py-10 text-[#34313a]">
        <div className="mx-auto max-w-[390px] rounded-[28px] border border-white/80 bg-white/90 p-6 shadow-[0_16px_40px_rgba(91,76,100,0.08)]">
          <p className="text-sm font-semibold text-[#756d78]">ABTalks</p>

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
    ((currentIndex + 1) / challengeDays.length) * 100
  );

  const validateUrl = (value, type) => {
    if (!value.trim()) {
      return `${type} link is required.`;
    }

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
  };

  const handleSubmit = (event) => {
    event.preventDefault();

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
      <main className="min-h-screen overflow-x-hidden bg-[linear-gradient(145deg,#f7e2e5_0%,#fbf2dc_48%,#eee9f7_100%)] text-[#34313a]">
        <div className="mx-auto min-h-screen w-full max-w-[390px] px-4 pb-28">
          <header className="flex items-center justify-between py-5">
            <Link
              href="/dashboard"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/80 bg-white/70 text-lg text-[#625b65] shadow-sm backdrop-blur-sm transition active:scale-95"
              aria-label="Back to dashboard"
            >
              ←
            </Link>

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
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[linear-gradient(145deg,#f7e2e5_0%,#fbf2dc_48%,#eee9f7_100%)] text-[#34313a]">
      <div className="mx-auto w-full max-w-[390px] px-4 pb-28">
        <header className="flex items-center justify-between py-5">
          <Link
            href="/dashboard"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/80 bg-white/70 text-lg text-[#625b65] shadow-sm backdrop-blur-sm transition active:scale-95"
            aria-label="Back to dashboard"
          >
            ←
          </Link>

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
  );
}