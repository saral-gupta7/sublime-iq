"use client";

import { Bot, Gauge, Layers3, Route } from "lucide-react";
import { motion } from "motion/react";

const points = [
  {
    icon: Bot,
    title: "AI tuned for education",
    description:
      "Course output is chapter-aware and intentionally structured for real learning journeys.",
  },
  {
    icon: Gauge,
    title: "Fast from prompt to publish",
    description:
      "Generation + chapter rendering keeps momentum high for creators and teams.",
  },
  {
    icon: Route,
    title: "Clear learner progression",
    description:
      "Lesson sequencing is designed to move from fundamentals to practical application.",
  },
  {
    icon: Layers3,
    title: "One platform, less context switching",
    description:
      "Topic intake, generation, and course playback live in one cohesive workspace.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-[#070707] px-4 py-20 sm:px-6">
      <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="rounded-[2rem] border border-white/12 bg-[#c4ff45] p-8 text-black sm:p-10"
        >
          <p className="text-xs font-semibold tracking-[0.13em] text-black/65 uppercase">
            Why Proximity AI
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-4xl">
            Modern SaaS UX, purpose-built for course generation
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-black/75 sm:text-base">
            This is not a generic chatbot wrapper. It is a dedicated product for
            turning ideas into teachable, chaptered, media-backed content.
          </p>
          <div className="mt-8 rounded-2xl border border-black/20 bg-black/5 p-5">
            <p className="text-3xl font-semibold">5x faster</p>
            <p className="mt-1 text-sm text-black/70">
              course drafting compared to manual lesson planning workflows.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2">
          {points.map((point, idx) => (
            <motion.article
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="rounded-3xl border border-white/12 bg-[#101010] p-6"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
                <point.icon className="h-5 w-5 text-[#c4ff45]" />
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#f4f4f2]">
                {point.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/62">
                {point.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
