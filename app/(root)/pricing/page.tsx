"use client";

import { Check, Crown, Sparkles, Zap } from "lucide-react";
import { motion } from "motion/react";

const plans = [
  {
    name: "Free",
    icon: Sparkles,
    price: "$0",
    period: "forever",
    description: "Perfect for casual learners exploring new topics",
    features: [
      "5 courses per month",
      "Basic course generation",
      "YouTube video integration",
      "Standard support",
      "5-6 lessons per course",
      "Community access",
    ],
    notIncluded: [
      "Priority generation",
      "Advanced customization",
      "Export options",
    ],
    cta: "Get Started",
    popular: false,
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    name: "Pro",
    icon: Zap,
    price: "$9",
    period: "per month",
    description: "For serious learners and knowledge seekers",
    features: [
      "Unlimited courses",
      "Priority AI generation",
      "Advanced customization",
      "Export to PDF/Markdown",
      "Custom lesson count",
      "Priority support",
      "Ad-free experience",
      "Early feature access",
    ],
    notIncluded: [],
    cta: "Start Pro Trial",
    popular: true,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    name: "Enterprise",
    icon: Crown,
    price: "Custom",
    period: "contact us",
    description: "For teams and organizations",
    features: [
      "Everything in Pro",
      "Team collaboration",
      "Custom AI training",
      "White-label options",
      "Dedicated support",
      "API access",
      "Analytics dashboard",
      "SSO integration",
    ],
    notIncluded: [],
    cta: "Contact Sales",
    popular: false,
    gradient: "from-orange-500 to-red-500",
  },
];

const Pricing = () => {
  return (
    <div className="relative min-h-screen w-full bg-black">
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(6, 182, 212, 0.25), transparent 70%), #000000",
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
            Simple, Transparent Pricing
          </h1>
          <p className="mx-auto max-w-3xl text-xl text-neutral-400">
            Choose the perfect plan for your learning journey. Upgrade,
            downgrade, or cancel anytime.
          </p>
        </motion.div>

        <div className="mb-16 grid gap-8 md:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative ${plan.popular ? "md:-mt-4" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-1 text-sm font-semibold text-white">
                  Most Popular
                </div>
              )}

              <div
                className={`absolute inset-0 bg-gradient-to-r ${plan.gradient} rounded-2xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-10`}
              />

              <div
                className={`relative flex h-full flex-col rounded-2xl border bg-neutral-900/50 p-8 backdrop-blur-sm transition-all duration-300 ${
                  plan.popular
                    ? "border-purple-500/50 shadow-lg shadow-purple-500/20"
                    : "border-neutral-800 hover:border-cyan-500/50"
                }`}
              >
                <div className="mb-6">
                  <div
                    className={`inline-flex rounded-xl bg-gradient-to-r p-3 ${plan.gradient} mb-4`}
                  >
                    <plan.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mb-2 text-2xl font-bold text-white">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-neutral-400">{plan.description}</p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-white">
                      {plan.price}
                    </span>
                    <span className="text-neutral-400">/{plan.period}</span>
                  </div>
                </div>

                <button
                  className={`mb-8 w-full rounded-lg py-3 font-semibold transition-all duration-300 ${
                    plan.popular
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
                      : "border border-neutral-700 text-white hover:border-neutral-600 hover:bg-neutral-800"
                  }`}
                >
                  {plan.cta}
                </button>

                <div className="flex-1 space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-400" />
                      <span className="text-sm text-neutral-300">
                        {feature}
                      </span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-start gap-3 opacity-40"
                    >
                      <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-neutral-600" />
                      <span className="text-sm text-neutral-500 line-through">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/30 p-12 backdrop-blur-sm">
            <h3 className="mb-4 text-3xl font-bold text-white">
              Not sure which plan is right for you?
            </h3>
            <p className="mx-auto mb-8 max-w-2xl text-neutral-400">
              Start with our free plan and upgrade anytime. All plans include
              our core features and 24/7 support.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a href="/create">
                <button className="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-3 font-semibold text-white transition-all duration-300 hover:from-cyan-600 hover:to-blue-600">
                  Try Free Now
                </button>
              </a>
              <a href="/about">
                <button className="rounded-lg border border-neutral-700 px-8 py-3 font-semibold text-white transition-all duration-300 hover:border-neutral-600">
                  Learn More
                </button>
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 grid gap-8 text-center md:grid-cols-3"
        >
          <div>
            <div className="mb-2 text-3xl font-bold text-cyan-400">30-day</div>
            <div className="text-neutral-400">Money-back guarantee</div>
          </div>
          <div>
            <div className="mb-2 text-3xl font-bold text-cyan-400">24/7</div>
            <div className="text-neutral-400">Customer support</div>
          </div>
          <div>
            <div className="mb-2 text-3xl font-bold text-cyan-400">Cancel</div>
            <div className="text-neutral-400">Anytime, no questions</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Pricing;
