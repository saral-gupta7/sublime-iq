import React from "react";

import Link from "next/link";

import { navItems } from "@/constants/constant";
import { cn } from "@/lib/utils";

const Navbar = () => {
  return (
    <aside className="sticky top-0 z-50 h-16 w-full bg-[#dadada]">
      <div
        className={cn(
          "absolute inset-0",
          "grid grid-cols-3 place-items-center px-8"
        )}
      >
        <h1 className="text-2xl font-extrabold tracking-tighter">
          <Link href={"/"}>Proximity AI</Link>
        </h1>

        <ul className="flex gap-7 uppercase">
          {navItems.map(({ key, label, path }) => (
            <Link href={path} key={key}>
              {label}
            </Link>
          ))}
        </ul>

        <div>
          <Link
            href={"/login"}
            className={cn(
              "bg-[#0A0A0A] text-[#dadada]",
              "rounded-full px-5 py-2 font-medium uppercase"
            )}
          >
            Get Started
          </Link>
        </div>
      </div>
    </aside>
  );
};

export default Navbar;
