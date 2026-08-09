// Mock student profile. No auth, no database — this stands in for
// "the logged-in user" everywhere in the app.
//
// avatarUrl is deliberately null: it exercises the empty-profile
// fallback (initials avatar) instead of a broken <img>.

export const student = {
  name: "Ananya Menon",
  role: "B.Tech Computer Science Student",
  college: "NIT Trichy",
  year: "3rd Year",
  githubHandle: "github.com/ananyamenon",
  linkedinUrl: "https://linkedin.com/in/ananya-menon-65b4192a7?",
  Track: "Full Stack Development",

  CurrentDay: 12,
  TotalDays: 60,
  CompletedDays: 10,
  MissedDays: 1,

  CurrentStreak: 6,
  LongestStreak: 8,
  ProofsPublished: 20,
};