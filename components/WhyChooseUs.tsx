"use client";

import { Brain, Infinity, Target, Zap } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Generate complete microcourses in seconds, not hours. Start learning immediately.",
  },
  {
    icon: Brain,
    title: "AI-Powered",
    description:
      "Leveraging Google Gemini for high-quality, structured educational content.",
  },
  {
    icon: Target,
    title: "Focused Learning",
    description:
      "5-6 concise lessons that get straight to the point. No fluff, just knowledge.",
  },
  {
    icon: Infinity,
    title: "Unlimited Topics",
    description:
      "Any subject, any skill, any interest - generate courses on literally anything.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-gradient-to-b from-black to-neutral-950 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
            Why Choose Sublime IQ?
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-neutral-400">
            The smartest way to learn anything, anywhere, anytime
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative h-full rounded-xl border border-neutral-800 bg-neutral-900/30 p-8 backdrop-blur-sm transition-all duration-300 hover:border-violet-500/50">
                <div className="flex items-start gap-6">
                  <div className="rounded-lg bg-violet-500/10 p-3 transition-colors duration-300 group-hover:bg-violet-500/20">
                    <feature.icon className="h-7 w-7 text-violet-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-3 text-2xl font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="leading-relaxed text-neutral-400">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
