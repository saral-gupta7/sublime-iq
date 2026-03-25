"use client";

import Link from "next/link";

import { ArrowRight, Command, Play, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const stats = [
  { value: "5", label: "AI-generated chapters" },
  { value: "< 40s", label: "Typical generation time" },
  { value: "1", label: "Unified course workspace" },
];

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden px-4 pb-24 pt-18 sm:px-6 sm:pb-28 sm:pt-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="app-orb-indigo absolute left-[-160px] top-[-220px] h-[480px] w-[480px] rounded-full" />
        <div className="app-orb-cyan absolute bottom-[-220px] right-[-120px] h-[500px] w-[500px] rounded-full" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:px-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="app-chip inline-flex items-center gap-2 px-4 py-2 font-semibold tracking-[0.14em] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Proximity AI microcourse engine
          </span>

          <h1 className="mt-6 text-3xl font-semibold leading-[1.06] tracking-tight text-foreground sm:text-4xl lg:text-6xl">
            Turn any topic into
            <span className="block text-white/55">a complete microcourse,</span>
            <span className="block">ready to learn instantly.</span>
          </h1>

          <p className="app-copy mt-7 max-w-2xl text-base leading-8 sm:text-lg">
            Enter a topic. Proximity AI generates a 5-chapter course outline,
            rich lesson content, and matching YouTube resources in one clean
            workflow.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/create" className="app-button-primary px-6 py-3 hover:translate-y-[-1px]">
              Create your first course
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/features" className="app-button-secondary px-6 py-3">
              <Play className="h-4 w-4" />
              See platform flow
            </Link>
          </div>

          <div className="mt-10 grid max-w-2xl gap-6 sm:grid-cols-3">
            {stats.map((item) => (
              <div key={item.label}>
                <p className="text-2xl font-semibold tracking-tight text-foreground">
                  {item.value}
                </p>
                <p className="app-copy-muted text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="app-panel rounded-[2rem] p-7 sm:p-8"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="app-eyebrow tracking-[0.13em]">
                Live builder session
              </p>
              <h3 className="text-lg font-semibold text-foreground">
                Topic: Product analytics onboarding
              </h3>
            </div>
            <span className="app-chip-accent">
              Drafting
            </span>
          </div>

          <div className="space-y-4 pt-6">
            {[
              "Chapter map generated",
              "Lesson content streaming",
              "Video suggestions attached",
            ].map((step, idx) => (
              <div
                key={step}
                className="app-panel-inset px-4 py-3"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-white/82">{step}</p>
                  <span className="text-xs text-white/45">0{idx + 1}</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-white/10">
                  <div
                    className={`h-1.5 rounded-full bg-[rgb(var(--app-accent))] ${
                      idx === 0 ? "w-full" : idx === 1 ? "w-2/3" : "w-1/2"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="app-panel-inset mt-5 flex items-center gap-2 p-4 text-foreground">
            <Command className="h-4 w-4 text-[rgb(var(--app-accent))]" />
            <p className="text-sm">Course ready to open in dashboard view</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
