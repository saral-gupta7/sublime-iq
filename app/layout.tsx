import type { Metadata } from "next";
import { Manrope } from "next/font/google";

import { Analytics } from "@vercel/analytics/next";
import ReactLenis from "lenis/react";

import ReactQueryProvider from "@/providers/ReactQueryProvider";

import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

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
      <body className={`${manrope.variable} antialiased`}>
        <ReactQueryProvider>
          <ReactLenis root>{children}</ReactLenis>
        </ReactQueryProvider>

        <Analytics />
      </body>
    </html>
  );
}
