import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Side Project Launcher — Ship in 48 Hours",
  description: "Templates, deployment scripts, and launch checklists to get side projects live quickly."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ced3587d-511d-4a96-8b13-a40c9703d800"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
