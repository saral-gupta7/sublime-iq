import type { Metadata } from "next";

import { Analytics } from "@vercel/analytics/next";
import ReactLenis from "lenis/react";

import ReactQueryProvider from "@/providers/ReactQueryProvider";

import "./globals.css";

export const metadata: Metadata = {
  title: "Proximity AI",
  description:
    "An AI-powered platform that turns any topic into structured, bite-sized microcourses—instantly.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ReactQueryProvider>
          <ReactLenis root>{children}</ReactLenis>
        </ReactQueryProvider>

        <Analytics />
      </body>
    </html>
  );
}
