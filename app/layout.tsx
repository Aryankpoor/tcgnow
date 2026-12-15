
import type { Metadata } from "next";
import "./globals.css";
import "./quiet-theme.css";

export const metadata: Metadata = {
  title: "TCGNow — The Collector’s Sports Archive",
  description:
    "Explore trading card collections, checklists, players, teams, and collector tools.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
