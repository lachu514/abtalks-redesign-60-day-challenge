/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design tokens — see AI_USAGE_LOG.md / proposal for rationale.
        paper: "#EFF2ED",   // page background — cool sage-white, not cream
        ink: "#16211B",     // primary text — near-black with a green undertone
        signal: "#2E7D4F",  // "completed" / brand green, mirrors a commit graph
        signalDark: "#20603A",
        ember: "#C2551A",   // CTA / streak accent — rust, not salmon-terracotta
        line: "#CBD3C6",    // hairlines, dividers, muted/upcoming cells
        missed: "#B23A2E",  // missed-day status only, used sparingly
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.2em",
      },
    },
  },
  plugins: [],
};
