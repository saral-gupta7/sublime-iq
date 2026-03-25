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
    <main className="page-shell">
      <section className="page-container space-y-12 sm:space-y-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-end"
        >
          <h1 className="app-heading-xl">
            Clear plans for course creation at any scale
          </h1>
          <div className="app-copy max-w-xl text-base leading-relaxed lg:ml-auto sm:text-lg">
            Pick a plan based on how often you generate microcourses. Upgrade
            when you need faster throughput and team-level support.
          </div>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {plans.map((plan, idx) => (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className={`flex h-full flex-col rounded-[2rem] p-7 sm:p-8 ${
                plan.highlight
                  ? "app-panel-accent text-foreground"
                  : "app-panel-soft text-foreground"
              }`}
            >
              {plan.highlight && (
                <span className="app-chip mb-4 w-fit border-[rgb(var(--app-accent)/0.5)] text-[rgb(var(--app-accent))]">
                  Most popular
                </span>
              )}

              <h2 className="text-3xl font-semibold tracking-tight">
                {plan.name}
              </h2>
              <p className="app-copy mt-3 min-h-14 text-sm leading-7">
                {plan.description}
              </p>

              <div className="mt-7 border-y border-white/10 py-6">
                <p className="text-3xl font-semibold tracking-tight">{plan.price}</p>
                <p className="app-copy-muted text-sm">/ {plan.period}</p>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm leading-6 text-white/82"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[rgb(var(--app-accent))]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                  plan.highlight
                    ? "app-button-primary"
                    : "app-button-secondary"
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
