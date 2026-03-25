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
    <main className="pt-24 sm:pt-28">
      <section className="page-container space-y-14 sm:space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-4xl space-y-6"
        >
          <p className="app-eyebrow tracking-[0.13em]">Feature breakdown</p>
          <h1 className="app-heading-xl">
            What Proximity AI actually does under the hood
          </h1>
          <p className="app-copy max-w-2xl text-base leading-relaxed sm:text-lg">
            These features map directly to the live product experience: topic to
            chapter generation, chapter to lesson content, lesson to curated
            media.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="app-panel-soft flex h-full flex-col rounded-[1.75rem] p-6 sm:p-7"
            >
              <div className="app-icon-badge h-11 w-11 rounded-2xl">
                <feature.icon className="h-5 w-5" />
              </div>
              <h2 className="text-foreground mt-5 text-xl font-semibold tracking-tight">
                {feature.title}
              </h2>
              <p className="app-copy mt-3 text-sm leading-7">
                {feature.description}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="app-panel rounded-[2rem] p-8 sm:p-10"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="app-eyebrow tracking-[0.12em]">Ready to generate</p>
              <h3 className="text-foreground mt-2 text-2xl font-semibold tracking-tight">
                Build a course from your next topic prompt
              </h3>
              <p className="app-copy text-sm leading-7 sm:text-base">
                Open the creator, describe what you want to learn, and let the
                platform generate the first course structure in minutes.
              </p>
            </div>
            <Link
              href="/create"
              className="app-button-primary w-full justify-center px-6 py-3 sm:w-auto"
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
