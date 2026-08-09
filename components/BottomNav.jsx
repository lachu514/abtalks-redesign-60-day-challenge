// Shared shell — lives in app/layout.jsx so it's present on every screen.
// Only a client component because it needs the current path to highlight
// the active tab; everything else in this project is a server component.

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, User } from "lucide-react";

export default function BottomNav() {
  const pathname = usePathname();

  const homeActive = pathname === "/";
  const dashboardActive =
    pathname === "/dashboard" || pathname.startsWith("/day/");
  const profileActive = pathname === "/profile";

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-[9999] border-t border-zinc-200 bg-white">
      <div className="mx-auto flex h-[72px] w-full max-w-[390px] items-center justify-around px-2">
        
        <Link
          href="/"
          className={`flex h-14 flex-1 flex-col items-center justify-center gap-1 rounded-xl ${
            homeActive
              ? "bg-violet-50 text-violet-700"
              : "text-zinc-400"
          }`}
        >
          <Home size={21} strokeWidth={homeActive ? 2.5 : 2} />
          <span className="text-[11px] font-semibold">
            Home
          </span>
        </Link>

        <Link
          href="/dashboard"
          className={`flex h-14 flex-1 flex-col items-center justify-center gap-1 rounded-xl ${
            dashboardActive
              ? "bg-violet-50 text-violet-700"
              : "text-zinc-400"
          }`}
        >
          <LayoutGrid
            size={21}
            strokeWidth={dashboardActive ? 2.5 : 2}
          />
          <span className="text-[11px] font-semibold">
            Dashboard
          </span>
        </Link>

        <Link
          href="/profile"
          className={`flex h-14 flex-1 flex-col items-center justify-center gap-1 rounded-xl ${
            profileActive
              ? "bg-violet-50 text-violet-700"
              : "text-zinc-400"
          }`}
        >
          <div
            className={`flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-bold text-white ${
              profileActive
                ? "bg-gradient-to-br from-violet-500 to-orange-400"
                : "bg-zinc-400"
            }`}
          >
            AM
          </div>

          <span className="text-[11px] font-semibold">
            Profile
          </span>
        </Link>

      </div>

      <div
        style={{
          height: "env(safe-area-inset-bottom)",
        }}
      />
    </nav>
  );
}