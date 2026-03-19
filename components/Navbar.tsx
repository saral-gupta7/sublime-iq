import Link from "next/link";

import { Sparkles } from "lucide-react";

import { navItems } from "@/constants/constant";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070707]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-[15px] font-semibold tracking-tight text-[#f4f4f2]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#f4f4f2] text-black">
            <Sparkles className="h-4 w-4" />
          </span>
          Proximity AI
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map(({ key, label, path }) => (
            <Link
              key={key}
              href={path}
              className="text-sm font-medium text-white/65 transition-colors hover:text-white"
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link
          href="/login"
          className="rounded-full bg-[#c4ff45] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-[#d4ff72]"
        >
          Get started
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
