"use client";

import {
  BookOpen,
  CheckCircle,
  Clock,
  Globe,
  Infinity,
  Layout,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Video,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const mainFeatures = [
  {
    icon: Sparkles,
    title: "AI-Powered Course Generation",
    description:
      "Harness the power of Google Gemini to generate comprehensive microcourses on any topic in seconds. Our advanced AI understands context and creates structured, educational content.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Video,
    title: "Curated Video Content",
    description:
      "Each lesson automatically includes relevant YouTube videos, carefully selected to complement the written material and provide diverse learning perspectives.",
    color: "from-red-500 to-orange-500",
  },
  {
    icon: BookOpen,
    title: "Structured Lessons",
    description:
      "Every course is divided into 5-6 focused lessons that build upon each other, creating a logical learning progression from basics to advanced concepts.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Target,
    title: "Focused Learning",
    description:
      "No information overload. Each lesson delivers exactly what you need to know, eliminating fluff and keeping you engaged with high-quality, relevant content.",
    color: "from-green-500 to-emerald-500",
  },
];

const additionalFeatures = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Generate courses in under 30 seconds",
  },
  {
    icon: Infinity,
    title: "Unlimited Topics",
    description: "Learn about anything imaginable",
  },
  {
    icon: Layout,
    title: "Beautiful UI",
    description: "Sleek, modern, and intuitive design",
  },
  {
    icon: Clock,
    title: "On-Demand Learning",
    description: "Access your courses anytime, anywhere",
  },
  {
    icon: Globe,
    title: "Multi-Language Support",
    description: "Learn in your preferred language",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your learning data is protected",
  },
  {
    icon: TrendingUp,
    title: "Progressive Structure",
    description: "Build knowledge step-by-step",
  },
  {
    icon: CheckCircle,
    title: "Quality Content",
    description: "AI-verified educational material",
  },
];

const Features = () => {
  return (
    <div className="relative min-h-screen w-full bg-black">
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(244, 114, 182, 0.25), transparent 70%), #000000",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h1 className="mb-6 text-5xl font-bold text-white md:text-7xl">
            Powerful Features
          </h1>
          <p className="mx-auto max-w-3xl text-xl text-neutral-400">
            Everything you need to transform curiosity into mastery
          </p>
        </motion.div>

        <div className="mb-20 grid gap-8 md:grid-cols-2">
          {mainFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-2xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-10`}
              />
              <div className="relative rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 backdrop-blur-sm transition-all duration-300 hover:border-pink-500/50">
                <div className="flex items-start gap-6">
                  <div
                    className={`rounded-xl bg-gradient-to-r p-4 ${feature.color} opacity-90`}
                  >
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-4 text-2xl font-bold text-white">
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

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2 className="mb-12 text-center text-4xl font-bold text-white">
            And Much More
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.8 + index * 0.05 }}
                className="group rounded-xl border border-neutral-800 bg-neutral-900/30 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-pink-400/50"
              >
                <div className="mb-4 flex justify-center">
                  <div className="rounded-lg bg-pink-500/10 p-3 transition-colors duration-300 group-hover:bg-pink-500/20">
                    <feature.icon className="h-6 w-6 text-pink-400" />
                  </div>
                </div>
                <h4 className="mb-2 text-lg font-semibold text-white">
                  {feature.title}
                </h4>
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
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-20 text-center"
        >
          <div className="rounded-2xl border border-pink-500/20 bg-gradient-to-r from-pink-500/10 to-purple-500/10 p-12 backdrop-blur-sm">
            <h3 className="mb-4 text-3xl font-bold text-white">
              Ready to Experience the Future of Learning?
            </h3>
            <p className="mx-auto mb-8 max-w-2xl text-neutral-400">
              Join thousands of learners who are already using Sublime IQ to
              master new skills and topics.
            </p>
            <a href="/create">
              <button className="transform rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:from-pink-600 hover:to-purple-700">
                Start Learning Now
              </button>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Features;
