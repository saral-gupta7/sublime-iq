import { BookCheck, Compass, ServerCog } from "lucide-react";
import { Github, Instagram, Linkedin, Twitter } from "lucide-react";

export const navItems = [
  { key: "about", label: "About", path: "/about" },
  // { key: "features", label: "Features", path: "/features" },
  // { key: "pricing", label: "Pricing", path: "/pricing" },
];

export const languages = [
  { label: "English (Default)", code: "" },
  { label: "Hindi", code: "Hindi" },
  { label: "Spanish", code: "Spanish" },
  { label: "French", code: "French" },
  { label: "German", code: "German" },
  { label: "Chinese", code: "Chinese" },
  { label: "Japanese", code: "Japanese" },
];

export const pillars = [
  {
    icon: Compass,
    title: "Topic-first product design",
    description:
      "Proximity AI starts with a user topic, then builds a focused curriculum around real learning intent.",
  },
  {
    icon: BookCheck,
    title: "Educational structure by default",
    description:
      "Chapters are generated with clear summaries and progression so learners can follow a coherent path.",
  },
  {
    icon: ServerCog,
    title: "Modern technical foundation",
    description:
      "Built on Next.js, TypeScript, Drizzle, PostgreSQL, and Gemini for speed and reliability.",
  },
];

export const FooterSocials = [
  { icon: Github, label: "GitHub", href: "https://github.com" },
  { icon: Twitter, label: "X", href: "https://x.com" },
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://instagram.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com",
  },
];

export const FooterItems = [
  { label: "Homepage", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/login" },
];
