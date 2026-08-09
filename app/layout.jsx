import { Fraunces, IBM_Plex_Mono, Inter } from "next/font/google";
import BottomNav from "@/components/BottomNav";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "ABTalks — 60-Day Build Challenge",
  description:
    "Show up. Build daily. Prove it. A 60-day coding challenge for Indian college students — one commit, one post, every day.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plexMono.variable} ${inter.variable}`}
    >
      <body className="pb-20">
        {children}
        <BottomNav />
      </body>
    </html>
  );
}