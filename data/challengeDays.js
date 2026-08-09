// All 60 days of the challenge, hand-mocked (no DB, no date math).
//
// - `status` is set by hand: "completed" | "missed" | "today" | "upcoming".
//   Day 5 is deliberately "missed" and Day 12 is "today" (see student.js)
//   so the missed-day and current-day edge cases are always present in
//   the sample data, regardless of when this project is actually opened.
// - `submission` lives on the day itself (not a separate file keyed by
//   day number) — one source of truth, nothing to join at render time.
// - Streak counts are NOT stored here. They're derived where needed with
//   a plain .filter()/.reduce() over this array, so they can never drift
//   out of sync with the day list itself.

const handle = "aditisharma";

function proof(dayNumber, slug, date) {
  return {
    githubUrl: `https://github.com/${handle}/day${dayNumber}-${slug}`,
    linkedinUrl: `https://linkedin.com/posts/${handle}_day${dayNumber}-${slug}`,
    submittedAt: date,
  };
}

export const challengeDays = [
  { dayNumber: 1, title: "Build a to-do list CLI", theme: "Fundamentals", difficulty: "Beginner", status: "completed", submission: proof(1, "todo-cli", "2026-06-01") },
  { dayNumber: 2, title: "Recreate a pricing page with CSS Grid", theme: "Frontend", difficulty: "Beginner", status: "completed", submission: proof(2, "pricing-grid", "2026-06-02") },
  { dayNumber: 3, title: "URL shortener with click analytics", theme: "Backend", difficulty: "Intermediate", status: "completed", submission: proof(3, "url-shortener", "2026-06-03") },
  { dayNumber: 4, title: "Dockerize a Node.js app", theme: "DevOps", difficulty: "Intermediate", status: "completed", submission: proof(4, "dockerize-node", "2026-06-04") },
  { dayNumber: 5, title: "Implement a binary search tree", theme: "Data Structures", difficulty: "Intermediate", status: "missed", submission: null },
  { dayNumber: 6, title: "Design a normalized bookstore schema", theme: "Databases", difficulty: "Intermediate", status: "completed", submission: proof(6, "bookstore-schema", "2026-06-06") },
  { dayNumber: 7, title: "REST API for a notes app", theme: "APIs", difficulty: "Intermediate", status: "completed", submission: proof(7, "notes-api", "2026-06-07") },
  { dayNumber: 8, title: "Unit test a calculator module", theme: "Testing", difficulty: "Beginner", status: "completed", submission: proof(8, "calculator-tests", "2026-06-08") },
  { dayNumber: 9, title: "Dijkstra's algorithm on a city graph", theme: "Algorithms", difficulty: "Advanced", status: "completed", submission: proof(9, "dijkstra-graph", "2026-06-09") },
  { dayNumber: 10, title: "Fix a good-first-issue on a public repo", theme: "Open Source", difficulty: "Beginner", status: "completed", submission: proof(10, "first-oss-issue", "2026-06-10") },
  { dayNumber: 11, title: "Habit tracker in React Native", theme: "Mobile", difficulty: "Intermediate", status: "completed", submission: proof(11, "habit-tracker-rn", "2026-06-11") },
  { dayNumber: 12, title: "Containerize and deploy a mini API with Docker", theme: "DevOps", difficulty: "Intermediate", status: "today", submission: null },
  { dayNumber: 13, title: "Build a Kanban board with drag-and-drop", theme: "Frontend", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 14, title: "Add pagination and filtering to a product API", theme: "Backend", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 15, title: "Hash and salt passwords correctly", theme: "Security", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 16, title: "Command-line expense tracker", theme: "Fundamentals", difficulty: "Beginner", status: "upcoming", submission: null },
  { dayNumber: 17, title: "Infinite-scroll image gallery", theme: "Frontend", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 18, title: "JWT-based auth middleware", theme: "Backend", difficulty: "Advanced", status: "upcoming", submission: null },
  { dayNumber: 19, title: "GitHub Actions CI pipeline for tests", theme: "DevOps", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 20, title: "Build an LRU cache from scratch", theme: "Data Structures", difficulty: "Advanced", status: "upcoming", submission: null },
  { dayNumber: 21, title: "Ten SQL queries with joins and subqueries", theme: "Databases", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 22, title: "Paginated GitHub repo search wrapper", theme: "APIs", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 23, title: "Integration tests for a login flow", theme: "Testing", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 24, title: "Visualize merge sort in the terminal", theme: "Algorithms", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 25, title: "Add a missing test to an OSS project", theme: "Open Source", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 26, title: "Offline-first notes app", theme: "Mobile", difficulty: "Advanced", status: "upcoming", submission: null },
  { dayNumber: 27, title: "Rate-limit login attempts", theme: "Security", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 28, title: "Deploy a static site with a CI pipeline", theme: "Cloud", difficulty: "Beginner", status: "upcoming", submission: null },
  { dayNumber: 29, title: "Build a command palette (Cmd+K) widget", theme: "Frontend", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 30, title: "Background job queue with retries", theme: "Backend", difficulty: "Advanced", status: "upcoming", submission: null },
  { dayNumber: 31, title: "File organizer script for Downloads", theme: "Fundamentals", difficulty: "Beginner", status: "upcoming", submission: null },
  { dayNumber: 32, title: "Dark mode toggle with persisted preference", theme: "Frontend", difficulty: "Beginner", status: "upcoming", submission: null },
  { dayNumber: 33, title: "Rate limiter using token bucket", theme: "Backend", difficulty: "Advanced", status: "upcoming", submission: null },
  { dayNumber: 34, title: "Bash script to automate deploys", theme: "DevOps", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 35, title: "Build a trie for autocomplete search", theme: "Data Structures", difficulty: "Advanced", status: "upcoming", submission: null },
  { dayNumber: 36, title: "Add indexes and measure query speedup", theme: "Databases", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 37, title: "Webhook receiver with signature verification", theme: "APIs", difficulty: "Advanced", status: "upcoming", submission: null },
  { dayNumber: 38, title: "Snapshot test a React component", theme: "Testing", difficulty: "Beginner", status: "upcoming", submission: null },
  { dayNumber: 39, title: "Coin change with dynamic programming", theme: "Algorithms", difficulty: "Advanced", status: "upcoming", submission: null },
  { dayNumber: 40, title: "Write docs for an under-documented library", theme: "Open Source", difficulty: "Beginner", status: "upcoming", submission: null },
  { dayNumber: 41, title: "Push notification demo app", theme: "Mobile", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 42, title: "Add input sanitization to a form API", theme: "Security", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 43, title: "Provision a VM and serve a static site", theme: "Cloud", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 44, title: "Build an accessible modal from scratch", theme: "Frontend", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 45, title: "Implement soft deletes and audit logs", theme: "Backend", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 46, title: "Markdown-to-HTML mini converter", theme: "Fundamentals", difficulty: "Beginner", status: "upcoming", submission: null },
  { dayNumber: 47, title: "Animated skill bars for a portfolio", theme: "Frontend", difficulty: "Beginner", status: "upcoming", submission: null },
  { dayNumber: 48, title: "File upload service with size limits", theme: "Backend", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 49, title: "Set up an Nginx reverse proxy locally", theme: "DevOps", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 50, title: "Min-heap based priority queue", theme: "Data Structures", difficulty: "Advanced", status: "upcoming", submission: null },
  { dayNumber: 51, title: "Build a tiny ORM wrapper", theme: "Databases", difficulty: "Advanced", status: "upcoming", submission: null },
  { dayNumber: 52, title: "GraphQL API for a bookshelf app", theme: "APIs", difficulty: "Advanced", status: "upcoming", submission: null },
  { dayNumber: 53, title: "Load-test an API endpoint", theme: "Testing", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 54, title: "Two-pointer technique on sorted arrays", theme: "Algorithms", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 55, title: "Publish your first npm package", theme: "Open Source", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 56, title: "Camera-based QR code scanner", theme: "Mobile", difficulty: "Intermediate", status: "upcoming", submission: null },
  { dayNumber: 57, title: "Implement basic role-based access control", theme: "Security", difficulty: "Advanced", status: "upcoming", submission: null },
  { dayNumber: 58, title: "Set up a CDN in front of a static site", theme: "Cloud", difficulty: "Beginner", status: "upcoming", submission: null },
  { dayNumber: 59, title: "Build a toast notification system", theme: "Frontend", difficulty: "Beginner", status: "upcoming", submission: null },
  { dayNumber: 60, title: "Ship a changelog page from git history", theme: "Backend", difficulty: "Intermediate", status: "upcoming", submission: null },
];
