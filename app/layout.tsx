import type { Metadata } from "next";

import { ExperienceProvider } from "@/lib/experience-context";

import "./globals.css";

export const metadata: Metadata = {
  title: "BikeX | Interactive Landing Experience",
  description: "Premium cinematic motorcycle experience built with Next.js + Three.js"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="relative min-h-screen bg-black text-slate-100 antialiased">
        <ExperienceProvider>{children}</ExperienceProvider>
      </body>
    </html>
  );
}
