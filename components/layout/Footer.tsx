import Link from "next/link";

import { Sparkles } from "lucide-react";

import { FooterItems, FooterSocials } from "@/constants/constant";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[rgb(var(--app-bg-soft))]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl space-y-5">
            <Link
              href="/"
              className="text-foreground inline-flex items-center gap-3 text-2xl font-semibold tracking-tight"
            >
              <span className="app-icon-badge-soft h-10 w-10 rounded-2xl">
                <Sparkles className="h-5 w-5" />
              </span>
              Proximity AI
            </Link>

            <p className="app-copy max-w-2xl text-lg leading-8">
              We help learners turn any topic into a clear, structured
              microcourse with guided lessons, chapter-level quizzes, and a
              smoother path from curiosity to competence.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/create" className="app-button-secondary px-5 py-3">
              Build a course
            </Link>
            <Link href="/login" className="app-button-primary px-5 py-3">
              Get started
            </Link>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-x-8 gap-y-4 border-b border-white/10 pb-8 text-base font-semibold text-white/90">
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white">Resources</h3>
            <ul className="space-y-2">
              {FooterItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 transition hover:text-[rgb(var(--app-accent))]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="app-copy-muted text-sm">
            Copyright {new Date().getFullYear()} © Proximity AI. All Rights
            Reserved.
          </p>

          <div className="flex items-center gap-3">
            {FooterSocials.map(({ icon: Icon, label, href }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="app-button-ghost h-11 w-11 rounded-full p-0"
              >
                <Icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
