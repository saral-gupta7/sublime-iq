"use client";

import Link from "next/link";

import {
  ArrowRight,
  Bot,
  FileStack,
  SearchCode,
  Timer,
  Video,
  Workflow,
} from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: SearchCode,
    title: "Topic validation",
    description:
      "User input is validated and refined before generation to improve output quality.",
  },
  {
    icon: Workflow,
    title: "Chaptered course architecture",
    description:
      "Courses are generated with a consistent chapter order so learning progression stays clear.",
  },
  {
    icon: FileStack,
    title: "Per-chapter generation",
    description:
      "Generate and stream each chapter separately, allowing iterative editing and control.",
  },
  {
    icon: Video,
    title: "Contextual video discovery",
    description:
      "Every chapter can surface relevant YouTube resources tied to its learning objective.",
  },
  {
    icon: Bot,
    title: "Gemini-powered content",
    description:
      "Lessons are produced with AI tuned for concise educational formatting and readability.",
  },
  {
    icon: Timer,
    title: "Fast learner experience",
    description:
      "From login to first generated lesson, the platform is optimized for minimal friction.",
  },
];

const Features = () => {
  return (
    <main className="min-h-screen bg-[#070707] px-4 py-14 sm:px-6 sm:py-20">
      <section className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-4xl"
        >
          <p className="text-xs font-semibold tracking-[0.13em] text-white/50 uppercase">
            Feature breakdown
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#f4f4f2] sm:text-5xl">
            What Proximity AI actually does under the hood
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
            These features map directly to the live product experience: topic to
            chapter generation, chapter to lesson content, lesson to curated
            media.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="rounded-3xl border border-white/12 bg-[#101010] p-6"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#c4ff45] text-black">
                <feature.icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-semibold tracking-tight text-[#f4f4f2]">
                {feature.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/62">
                {feature.description}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="mt-10 rounded-[2rem] border border-white/12 bg-black p-8 sm:p-10"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-white/50 uppercase">
                Ready to generate
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#f4f4f2]">
                Build a course from your next topic prompt
              </h3>
            </div>
            <Link
              href="/create"
              className="inline-flex items-center gap-2 rounded-full bg-[#c4ff45] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#d4ff72]"
            >
              Open course creator
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default Features;
