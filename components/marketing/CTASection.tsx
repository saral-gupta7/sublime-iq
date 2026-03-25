"use client";

import Link from "next/link";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const CTASection = () => {
  return (
    <section className="px-4 pb-24 pt-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="app-panel mx-auto w-full max-w-7xl rounded-[2rem] p-8 sm:p-12"
      >
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="app-eyebrow tracking-[0.13em]">
              Start building now
            </p>
            <h2 className="app-heading-lg mt-3">
              Generate your first microcourse in minutes, not days.
            </h2>
            <p className="app-copy mt-4 max-w-2xl text-sm leading-relaxed sm:text-base">
              Create a topic-driven curriculum, stream chapter content, and
              launch a polished learning path with Proximity AI.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/create" className="app-button-primary px-6 py-3">
              Generate course
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/pricing" className="app-button-secondary px-6 py-3">
              Compare plans
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
