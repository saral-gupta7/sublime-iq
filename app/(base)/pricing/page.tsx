"use client";

import Link from "next/link";

import { ArrowRight, Check } from "lucide-react";
import { motion } from "motion/react";

const plans = [
  {
    name: "Explorer",
    price: "$0",
    period: "forever",
    description: "Best for testing topic ideas and creating your first microcourses.",
    cta: "Start free",
    href: "/login",
    highlight: false,
    items: [
      "Up to 5 generated courses / month",
      "Standard chapter generation",
      "Chapter video suggestions",
      "Basic support",
    ],
  },
  {
    name: "Creator",
    price: "$15",
    period: "per month",
    description: "For regular creators shipping high-volume lessons weekly.",
    cta: "Go Creator",
    href: "/login",
    highlight: true,
    items: [
      "Unlimited course generation",
      "Priority content generation",
      "Advanced course customization",
      "Faster support response",
      "Future premium features",
    ],
  },
  {
    name: "Team",
    price: "Custom",
    period: "annual",
    description: "For organizations managing collaborative learning programs.",
    cta: "Talk to us",
    href: "/about",
    highlight: false,
    items: [
      "Everything in Creator",
      "Team onboarding support",
      "Priority roadmap requests",
      "Dedicated account partnership",
    ],
  },
];

const Pricing = () => {
  return (
    <main className="min-h-screen bg-[#070707] px-4 py-14 sm:px-6 sm:py-20">
      <section className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="grid gap-8 lg:grid-cols-[1fr_1fr]"
        >
          <h1 className="text-3xl font-semibold tracking-tight text-[#f4f4f2] sm:text-5xl">
            Clear plans for course creation at any scale
          </h1>
          <div className="max-w-xl text-base leading-relaxed text-white/64 sm:ml-auto sm:text-lg">
            Pick a plan based on how often you generate microcourses. Upgrade
            when you need faster throughput and team-level support.
          </div>
        </motion.div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {plans.map((plan, idx) => (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className={`rounded-[2rem] border p-7 sm:p-8 ${
                plan.highlight
                  ? "border-[#c4ff45]/60 bg-[#111111] text-[#f4f4f2]"
                  : "border-white/12 bg-[#101010] text-[#f4f4f2]"
              }`}
            >
              {plan.highlight && (
                <span className="inline-flex rounded-full border border-[#c4ff45]/50 px-3 py-1 text-xs font-semibold tracking-[0.1em] uppercase text-[#c4ff45]">
                  Most popular
                </span>
              )}

              <h2 className="mt-4 text-3xl font-semibold tracking-tight">
                {plan.name}
              </h2>
              <p className="mt-2 text-sm text-white/66">{plan.description}</p>

              <div className="mt-7 border-y border-white/10 py-6">
                <p className="text-3xl font-semibold tracking-tight">{plan.price}</p>
                <p className="text-sm text-white/50">/ {plan.period}</p>
              </div>

              <ul className="mt-6 space-y-3">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-white/82">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#c4ff45]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                  plan.highlight
                    ? "bg-[#c4ff45] text-black hover:bg-[#d4ff72]"
                    : "border border-white/20 text-[#f4f4f2] hover:border-white/35"
                }`}
              >
                {plan.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Pricing;
