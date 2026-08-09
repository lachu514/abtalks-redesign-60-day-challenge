"use client";

import Link from "next/link";
import { useState } from "react";
import { challengeDays } from "../../data/challengeDays";

const TOTAL_DAYS = 60;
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
  const progress = Math.round((TODAY / TOTAL_DAYS) * 100);

  function selectDay(dayNumber) {
    if (selectedDayNumber === dayNumber) {
      setSelectedDayNumber(null);
      setShowSubmission(false);
      return;
    }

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
  }

  function showTodayDetails() {
    setSelectedDayNumber(TODAY);
    setShowSubmission(false);

    window.setTimeout(() => {
      document
        .getElementById("journey-grid")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 50);
  }

  const selectedStatus = selectedDay
    ? getStatus(selectedDay)
    : null;

  const selectedSubmission = selectedDay
    ? getSubmission(selectedDay)
    : null;

  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-br from-[#f4eff8] via-[#f8f4ee] to-[#eef4f8] text-[#303437]">
      <div className="mx-auto w-full max-w-[960px] px-4 pb-32 sm:px-6 lg:px-8">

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
  );
}