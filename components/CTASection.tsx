"use client";

import Link from "next/link";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const CTASection = () => {
  return (
    <section className="bg-[#070707] px-4 pb-24 pt-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="mx-auto w-full max-w-7xl rounded-[2rem] border border-white/12 bg-[#101010] p-8 sm:p-12"
      >
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.13em] text-white/50 uppercase">
              Start building now
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#f4f4f2] sm:text-4xl">
              Generate your first microcourse in minutes, not days.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/64 sm:text-base">
              Create a topic-driven curriculum, stream chapter content, and
              launch a polished learning path with Proximity AI.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href="/create"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c4ff45] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#d4ff72]"
            >
              Generate course
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-[#f4f4f2] transition hover:border-white/35"
            >
              Compare plans
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
