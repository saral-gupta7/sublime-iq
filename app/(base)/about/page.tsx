"use client";

import Link from "next/link";

import { ArrowRight, BookCheck, Compass, ServerCog } from "lucide-react";
import { motion } from "motion/react";

const pillars = [
  {
    icon: Compass,
    title: "Topic-first product design",
    description:
      "Proximity AI starts with a user topic, then builds a focused curriculum around real learning intent.",
  },
  {
    icon: BookCheck,
    title: "Educational structure by default",
    description:
      "Chapters are generated with clear summaries and progression so learners can follow a coherent path.",
  },
  {
    icon: ServerCog,
    title: "Modern technical foundation",
    description:
      "Built on Next.js, TypeScript, Drizzle, PostgreSQL, and Gemini for speed and reliability.",
  },
];

const About = () => {
  return (
    <main className="min-h-screen bg-[#070707] px-4 py-14 sm:px-6 sm:py-20">
      <section className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.13em] text-white/50 uppercase">
              About the product
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#f4f4f2] sm:text-5xl">
              Proximity AI is a microcourse platform, not just a text generator.
            </h1>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-white/66 sm:ml-auto sm:text-lg">
            We built Proximity AI to help learners and teams turn any topic into
            chaptered, media-backed course experiences with less manual work and
            better educational structure.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.map((pillar, idx) => (
            <motion.article
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="rounded-3xl border border-white/12 bg-[#101010] p-6"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#c4ff45] text-black">
                <pillar.icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-semibold tracking-tight text-[#f4f4f2]">
                {pillar.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/62">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.22 }}
          className="mt-10 rounded-[2rem] border border-white/12 bg-black p-8 text-[#f4f4f2] sm:p-10"
        >
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-white/55 uppercase">
                Mission
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Make high-quality learning creation radically faster.
              </h3>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-white/72 sm:text-base">
              <p>
                Instead of scattered docs and tools, Proximity AI keeps the full
                creation loop in one place: topic intake, chapter design,
                lesson generation, and video pairing.
              </p>
              <p>
                We focus on practical educational outcomes: clear pacing,
                concise content, and modern UX that teams can adopt quickly.
              </p>
              <Link
                href="/features"
                className="inline-flex items-center gap-2 font-semibold text-[#c4ff45]"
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
