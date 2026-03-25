import type { Metadata } from "next";

import { Analytics } from "@vercel/analytics/next";

import Footer from "@/components/layout/Footer";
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
      <body className="min-h-screen antialiased">
        <ReactQueryProvider>
          <div className="flex min-h-screen flex-col">
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </ReactQueryProvider>

        <Analytics />
      </body>
    </html>
  );
}
