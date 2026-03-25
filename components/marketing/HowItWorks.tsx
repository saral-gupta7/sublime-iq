"use client";

import { BookOpenText, SearchCheck, Video, WandSparkles } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    icon: SearchCheck,
    title: "Set your topic",
    description:
      "Provide a topic and Proximity AI validates and refines it before generation starts.",
  },
  {
    icon: WandSparkles,
    title: "Generate the curriculum",
    description:
      "The platform drafts a chapter sequence with concise summaries tailored to the topic.",
  },
  {
    icon: BookOpenText,
    title: "Stream lesson content",
    description:
      "Each chapter can be generated on demand with structured markdown lessons.",
  },
  {
    icon: Video,
    title: "Attach supporting videos",
    description:
      "Relevant YouTube videos are surfaced per chapter to reinforce learning depth.",
  },
];

const HowItWorks = () => {
  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-3xl"
        >
          <p className="app-eyebrow tracking-[0.13em]">
            Core workflow
          </p>
          <h2 className="app-heading-lg mt-3">
            Built around the exact way Proximity AI creates courses
          </h2>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, idx) => (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="app-panel-soft p-6"
            >
              <div className="app-icon-badge">
                <step.icon className="h-5 w-5" />
              </div>
              <p className="app-eyebrow mt-5 tracking-[0.11em]">
                Step {idx + 1}
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="app-copy mt-3 text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
