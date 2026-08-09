// Small colored pill for difficulty/status labels. One component, driven by
// a `tone` prop, reused wherever a short labeled state needs to show up
// (difficulty on a DayCard today; status labels later on the Day page).

const TONES = {
  beginner: "bg-signal/10 text-signalDark",
  intermediate: "bg-ember/10 text-ember",
  advanced: "bg-missed/10 text-missed",
  success: "bg-signal text-paper",
  danger: "bg-missed text-paper",
  highlight: "bg-ember text-paper",
  muted: "bg-line text-ink/60",
};

export default function Badge({ children, tone = "muted" }) {
  const toneClasses = TONES[tone] ?? TONES.muted;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide ${toneClasses}`}
    >
      {children}
    </span>
  );
}
