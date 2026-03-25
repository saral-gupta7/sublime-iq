import Link from "next/link";

import { ChevronRight, Menu, Sparkles } from "lucide-react";

import { navItems } from "@/constants/constant";

const Navbar = () => {
  return (
    <header className="app-header-bar sticky top-0 z-50">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex min-w-0 items-center gap-3">
          <span className="app-icon-badge-soft h-10 w-10 rounded-2xl transition-transform duration-200 group-hover:scale-[1.04]">
            <Sparkles className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <div className="text-foreground truncate text-[15px] font-semibold tracking-tight">
              Proximity AI
            </div>
            <div className="app-copy-muted hidden text-xs tracking-[0.14em] uppercase sm:block">
              AI Microcourse Engine
            </div>
          </div>
        </Link>

        <nav className="app-nav-shell ml-auto hidden items-center gap-1 md:flex">
          {navItems.map(({ key, label, path }) => (
            <Link key={key} href={path} className="app-nav-link">
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {/* <Link href="/courses" className="app-button-ghost px-4 py-2.5">
            Dashboard
          </Link> */}
          <Link href="/login" className="app-button-primary px-5 py-2.5">
            Get started
          </Link>
        </div>

        <details className="relative ml-auto md:hidden">
          <summary className="app-button-ghost flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-2xl p-0 [&::-webkit-details-marker]:hidden">
            <Menu className="h-5 w-5" />
          </summary>

          <div className="app-mobile-nav absolute right-0 mt-3 w-72 rounded-3xl p-3">
            <div className="mb-2 px-2 pt-1">
              <p className="app-eyebrow">Navigate</p>
            </div>

            <div className="space-y-1">
              {navItems.map(({ key, label, path }) => (
                <Link key={key} href={path} className="app-mobile-nav-link">
                  <span>{label}</span>
                  <ChevronRight className="h-4 w-4 text-white/40" />
                </Link>
              ))}
            </div>

            <div className="mt-3 grid gap-2 border-t border-white/10 pt-3">
              <Link href="/courses" className="app-button-ghost justify-center">
                Dashboard
              </Link>
              <Link href="/login" className="app-button-primary justify-center">
                Get started
              </Link>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
};

export default Navbar;
