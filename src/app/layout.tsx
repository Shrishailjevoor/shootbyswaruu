
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shoot by Swaruu | Instant Cinematic Reels",
  description:
    "Professional photography, cinematography and instant reel delivery in Bengaluru. Capture your moments and share them within minutes.",
  applicationName: "Shoot by Swaruu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
