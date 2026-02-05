"use client";

import Link from "next/link";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const CTASection = () => {
  return (
    <section className="relative overflow-hidden bg-black px-6 py-24">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `radial-gradient(circle 600px at 50% 50%, rgba(139,92,246,0.15), transparent)`,
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <h2 className="mb-6 text-4xl font-bold text-white md:text-6xl">
          Ready to Start Learning?
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-xl text-neutral-400">
          Join thousands of learners who are transforming their curiosity into
          knowledge with AI-powered microcourses.
        </p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link href="/create">
            <button className="group flex transform items-center gap-2 rounded-lg bg-violet-600 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-violet-700">
              Generate Your First Course
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </Link>

          <Link href="/features">
            <button className="rounded-lg border border-neutral-700 px-8 py-4 font-semibold text-white transition-all duration-300 hover:border-neutral-600">
              Explore Features
            </button>
          </Link>
        </motion.div>

        <div className="mt-12 flex flex-wrap justify-center gap-8 text-neutral-400">
          <div className="flex flex-col items-center">
            <div className="mb-1 text-3xl font-bold text-white">5-6</div>
            <div className="text-sm">Lessons per course</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="mb-1 text-3xl font-bold text-white">&lt;30s</div>
            <div className="text-sm">Generation time</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="mb-1 text-3xl font-bold text-white">∞</div>
            <div className="text-sm">Topics available</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
