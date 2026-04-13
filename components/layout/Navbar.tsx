import Link from "next/link";

import { ChevronRight, Menu, Sparkles } from "lucide-react";

import { navItems } from "@/constants/constant";

const Navbar = () => {
  return (
    <header className="fixed top-5 left-1/2 z-50 mx-auto w-full -translate-x-1/2 px-5 lg:max-w-7xl">
      <div className="flex items-center justify-between gap-3 rounded-full bg-black/50 px-3 py-2 shadow-sm shadow-neutral-700 backdrop-blur-lg">
        <Link href="/" className="group flex items-center gap-3">
          <span className="app-icon-badge-soft h-10 w-10 rounded-full transition-transform duration-200 group-hover:scale-[1.04]">
            <Sparkles className="h-5 w-5" />
          </span>
          <div className="">
            <div className="text-foreground truncate text-[15px] font-light tracking-tight">
              Proximity AI
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 md:flex">
          {navItems.map(({ key, label, path }) => (
            <Link key={key} href={path} className="">
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login" className="app-button-primary px-5 py-2.5">
            Try Proximity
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
