import type { Metadata } from "next";

import { Analytics } from "@vercel/analytics/next";
import ReactLenis from "lenis/react";

import Footer from "@/components/Footer";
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
      <body className="min-h-screen bg-[#070707] text-[#f4f4f2] antialiased">
        <ReactQueryProvider>
          <ReactLenis root>
            <div className="flex min-h-screen flex-col">
              <div className="flex-1">{children}</div>
              <Footer />
            </div>
          </ReactLenis>
        </ReactQueryProvider>

        <Analytics />
      </body>
    </html>
  );
}
