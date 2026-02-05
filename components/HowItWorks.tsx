"use client";

import { BookOpen, Check, Sparkles, Video } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    icon: Sparkles,
    title: "Enter Your Topic",
    description:
      "Simply type in what you want to learn - from quantum physics to cooking techniques.",
    color: "rgba(139, 92, 246, 0.2)",
  },
  {
    icon: BookOpen,
    title: "AI Generates Content",
    description:
      "Our Gemini-powered engine creates a structured 5-6 lesson curriculum in seconds.",
    color: "rgba(249, 115, 22, 0.2)",
  },
  {
    icon: Video,
    title: "Curated Videos",
    description:
      "Each lesson includes relevant YouTube videos to enhance your learning experience.",
    color: "rgba(244, 114, 182, 0.2)",
  },
  {
    icon: Check,
    title: "Learn & Master",
    description:
      "Navigate through progressive lessons and track your learning journey.",
    color: "rgba(6, 182, 212, 0.2)",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-black px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
            How It Works
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-neutral-400">
            Transform your curiosity into knowledge in four simple steps
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div
                className="absolute inset-0 rounded-lg opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: step.color }}
              />
              <div className="relative rounded-lg border border-neutral-800 bg-neutral-900/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-neutral-700">
                <div className="mb-4 flex justify-center">
                  <div className="rounded-full bg-neutral-800 p-3">
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <div className="text-center">
                  <div className="mb-2 text-sm text-neutral-500">
                    Step {index + 1}
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-400">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
