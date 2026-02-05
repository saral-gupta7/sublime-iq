"use client";

import Link from "next/link";

import { HelpCircle, LibraryBig, Plus, Settings } from "lucide-react";
import { motion } from "motion/react";

interface QuickAction {
  label: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  color: string;
}

export function QuickActions() {
  const actions: QuickAction[] = [
    {
      label: "Create Course",
      description: "Build a new AI-powered course",
      icon: <Plus className="h-6 w-6" />,
      href: "/create",
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "View Courses",
      description: "Manage your existing courses",
      icon: <LibraryBig className="h-6 w-6" />,
      href: "/courses",
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Settings",
      description: "Customize your preferences",
      icon: <Settings className="h-6 w-6" />,
      href: "#",
      color: "from-amber-500 to-orange-500",
    },
    {
      label: "Help & Support",
      description: "Get assistance anytime",
      icon: <HelpCircle className="h-6 w-6" />,
      href: "#",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <div className="mt-12">
      <h2 className="mb-6 text-2xl font-bold text-white">Quick Actions</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {actions.map((action, index) => (
          <motion.div
            key={action.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Link href={action.href}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`group relative h-full bg-gradient-to-br ${action.color} cursor-pointer overflow-hidden rounded-xl p-0.5 transition-all`}
              >
                {/* Inner dark background */}
                <div className="flex h-full flex-col items-start justify-between rounded-[10px] bg-black p-5">
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 rounded-[10px] bg-gradient-to-br from-white/0 to-white/10 opacity-0 transition-opacity group-hover:from-white/10 group-hover:to-white/20 group-hover:opacity-100" />

                  <div className="relative z-10">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      className="mb-3 text-white"
                    >
                      {action.icon}
                    </motion.div>

                    <h3 className="text-sm font-semibold text-white">
                      {action.label}
                    </h3>
                    <p className="mt-1 text-xs text-gray-400">
                      {action.description}
                    </p>
                  </div>

                  {/* Arrow indicator */}
                  <div className="relative z-10 mt-4 text-gray-400 transition-colors group-hover:text-white">
                    →
                  </div>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
