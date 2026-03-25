"use client";

import Link from "next/link";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

import { pillars } from "@/constants/constant";

const About = () => {
  return (
    <main className="min-h-screen px-4 py-14 sm:px-6 sm:py-20">
      <section className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]"
        >
          <div>
            <p className="app-eyebrow tracking-[0.13em]">About the product</p>
            <h1 className="app-heading-xl mt-4">
              Build your knowledge roadmap.
            </h1>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-1">
            {pillars.map((pillar, idx) => (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="app-panel-soft p-6"
              >
                <div className="app-icon-badge">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <h2 className="text-foreground mt-4 text-xl font-semibold tracking-tight">
                  {pillar.title}
                </h2>
                <p className="app-copy mt-3 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </motion.article>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.22 }}
          className="app-panel text-foreground mt-10 rounded-[2rem] bg-black/20 p-8 sm:p-10"
        >
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="app-eyebrow tracking-[0.12em]">Mission</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Make high-quality learning creation radically faster.
              </h3>
            </div>
            <div className="app-copy space-y-4 text-sm leading-relaxed sm:text-base">
              <p>
                Instead of scattered docs and tools, Proximity AI keeps the full
                creation loop in one place: topic intake, chapter design, lesson
                generation, and video pairing.
              </p>
              <p>
                We focus on practical educational outcomes: clear pacing,
                concise content, and modern UX that teams can adopt quickly.
              </p>
              <Link
                href="/features"
                className="app-link-accent inline-flex items-center gap-2"
              >
                Explore platform features
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default About;
