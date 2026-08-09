// One reusable "nothing here yet" block, used wherever the app needs an
// honest, non-punitive empty state instead of a blank space or a bare "0".
//
// - `compact`: inline layout (icon beside text) for use inside a smaller
//   card, e.g. a zero-streak state inside StreakCard.
// - `tone="onDark"`: for use inside a dark card (StreakCard's background).
// - `cta`: optional { label, href } — only the missed-day case (Day page,
//   built next) is expected to need this.
//
// Kept deliberately generic (icon/title/message/cta props) so the same
// component serves the zero-streak case here and the missed-day case later,
// rather than building a bespoke block for each.

import Link from "next/link";

export default function EmptyState({
  icon: Icon,
  title,
  message,
  cta,
  compact = false,
  tone = "light",
}) {
  const palette =
    tone === "onDark"
      ? { icon: "text-paper/50", title: "text-paper", message: "text-paper/60" }
      : { icon: "text-ink/30", title: "text-ink", message: "text-ink/60" };

  return (
    <div className={compact ? "flex items-center gap-3" : "flex flex-col items-center py-8 text-center"}>
      {Icon && (
        <Icon
          size={compact ? 26 : 32}
          className={`shrink-0 ${palette.icon}`}
          strokeWidth={2}
        />
      )}
      <div className={compact ? "" : "mt-3"}>
        <p className={`font-medium ${palette.title}`}>{title}</p>
        {message && (
          <p className={`mt-1 text-[13px] leading-relaxed ${palette.message}`}>{message}</p>
        )}
        {cta && (
          <Link
            href={cta.href}
            className="mt-3 inline-flex items-center gap-1 font-mono text-[12px] text-ember underline underline-offset-2"
          >
            {cta.label}
          </Link>
        )}
      </div>
    </div>
  );
}
