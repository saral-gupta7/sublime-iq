"use client";

import React from "react";

import { Code, Database, Sparkles, Zap } from "lucide-react";
import { motion } from "motion/react";

const techStack = [
  { name: "Next.js 15", icon: "⚡", color: "text-blue-400" },
  { name: "React 19", icon: "⚛️", color: "text-cyan-400" },
  { name: "TypeScript", icon: "📘", color: "text-blue-500" },
  { name: "Tailwind CSS", icon: "🎨", color: "text-teal-400" },
  { name: "Prisma", icon: "🔷", color: "text-indigo-400" },
  { name: "PostgreSQL", icon: "🐘", color: "text-blue-600" },
  { name: "Gemini API", icon: "🤖", color: "text-purple-400" },
  { name: "YouTube API", icon: "📺", color: "text-red-500" },
];

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Generation",
    description:
      "Leveraging Google Gemini to create intelligent, structured learning content",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Generate complete microcourses in seconds with modern optimization",
  },
  {
    icon: Database,
    title: "Robust Backend",
    description: "Built on Prisma and PostgreSQL for reliable data management",
  },
  {
    icon: Code,
    title: "Modern Stack",
    description: "Cutting-edge technologies for the best user experience",
  },
];

const About = () => {
  return (
    <div className="flex-center relative min-h-screen w-full bg-black">
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(249, 115, 22, 0.25), transparent 70%), #000000",
        }}
      />

      <div className="relative z-10 w-full max-w-6xl px-6 py-20 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h1 className="mb-6 text-5xl font-bold text-white md:text-7xl">
            About Sublime IQ
          </h1>
          <p className="mx-auto max-w-3xl text-xl text-neutral-400">
            Revolutionizing education through AI-powered personalized learning
          </p>
        </motion.div>

        <div className="mb-16 grid gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-semibold text-white">Our Mission</h2>
            <p className="text-lg leading-relaxed text-neutral-300">
              Sublime IQ is your personalized microcourse generator, built to
              simplify your learning journey. Just enter a topic, and let AI
              craft a concise, focused course with curated lessons, handpicked
              videos, and crisp reading material — all tailored to your
              interests.
            </p>
            <p className="text-lg leading-relaxed text-neutral-300">
              We believe learning should be accessible, efficient, and engaging.
              That&apos;s why we&apos;ve combined cutting-edge AI technology with an
              intuitive interface to make knowledge acquisition faster than
              ever.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-semibold text-white">
              The Technology
            </h2>
            <p className="text-lg leading-relaxed text-neutral-300">
              Built with modern technologies like Next.js, Prisma, TailwindCSS,
              PostgreSQL, and the Gemini API, Sublime IQ blends speed,
              simplicity, and intelligence into a seamless user experience.
            </p>
            <p className="text-lg leading-relaxed text-neutral-300">
              Our platform leverages the power of Google&apos;s Gemini AI to
              understand your learning needs and generate comprehensive,
              structured courses that make complex topics accessible and
              engaging.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-16"
        >
          <h2 className="mb-8 text-center text-3xl font-semibold text-white">
            What Makes Us Different
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-orange-500/50"
              >
                <div className="mb-4">
                  <feature.icon className="h-10 w-10 text-orange-400" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="text-sm text-neutral-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <h2 className="mb-8 text-center text-3xl font-semibold text-white">
            Tech Stack
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {techStack.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 1.2 + index * 0.05 }}
                className="rounded-lg border border-neutral-800 bg-neutral-900/30 p-4 text-center backdrop-blur-sm transition-all duration-300 hover:border-neutral-700"
              >
                <div className="mb-2 text-3xl">{tech.icon}</div>
                <div className={`text-sm font-semibold ${tech.color}`}>
                  {tech.name}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
