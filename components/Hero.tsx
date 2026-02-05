"use client";

import { useRef } from "react";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);
const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const blockRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom 10%",
        scrub: true,
        pin: true,
      },
    });

    tl.to(blockRef.current, {
      top: "0",
      left: "0",
      right: "0",
      bottom: "0",
      borderRadius: "0",
      duration: 1,
    });
  });

  return (
    <section
      className="relative min-h-screen w-screen overflow-hidden"
      ref={sectionRef}
    >
      <div
        className={cn(
          "absolute top-30 right-5 bottom-5 left-5 bg-[#dadada]",
          "rounded-4xl"
        )}
        ref={blockRef}
      ></div>

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-10 bottom-10 h-96 w-96 rounded-full bg-[#0A0A0A]/15 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-20">
        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="flex flex-col gap-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-xs font-semibold tracking-widest text-black/70 uppercase backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[#0A0A0A]" />
              Built for modern teams
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-balance text-[#0A0A0A] sm:text-5xl lg:text-6xl">
              The sleek AI workspace to
              <span className="block text-[#0A0A0A]/70">
                design, build, and scale courses
              </span>
            </h1>

            <p className="max-w-xl text-base text-pretty text-black/70 sm:text-lg">
              Proximity AI unifies content, video, and workflows into one fast,
              elegant platform. Ship learning experiences in days, not weeks.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button className="rounded-full bg-[#0A0A0A] px-6 py-3 text-sm font-semibold tracking-wider text-[#dadada] uppercase shadow-[0_20px_60px_-20px_rgba(0,0,0,0.45)]">
                Start free trial
              </button>
              <button className="rounded-full border border-black/20 bg-white/70 px-6 py-3 text-sm font-semibold tracking-wider text-[#0A0A0A] uppercase backdrop-blur">
                Watch demo
              </button>
            </div>

            <div className="grid max-w-xl grid-cols-3 gap-4 pt-4 text-sm text-black/70">
              <div className="flex flex-col gap-1">
                <span className="text-xl font-bold text-[#0A0A0A]">2.4x</span>
                <span>Faster course launches</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xl font-bold text-[#0A0A0A]">98%</span>
                <span>Creator satisfaction</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xl font-bold text-[#0A0A0A]">120+</span>
                <span>Templates ready</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-4xl border border-black/10 bg-white/50 shadow-[0_40px_120px_-60px_rgba(0,0,0,0.6)] backdrop-blur" />
            <div className="relative rounded-3xl border border-black/10 bg-white/80 p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)] backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-widest text-black/60 uppercase">
                    Live preview
                  </p>
                  <h3 className="text-lg font-bold text-[#0A0A0A]">
                    Course Builder
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-xs font-medium text-black/60">
                    Syncing
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-black/10 bg-[#0A0A0A]/5 p-4">
                  <p className="text-sm font-semibold text-[#0A0A0A]">
                    AI Lesson Outline
                  </p>
                  <p className="text-xs text-black/60">
                    Drafted in 18 seconds · 6 modules
                  </p>
                </div>
                <div className="rounded-2xl border border-black/10 bg-white p-4">
                  <p className="text-sm font-semibold text-[#0A0A0A]">
                    Video Script
                  </p>
                  <p className="text-xs text-black/60">
                    Narration + on-screen prompts
                  </p>
                </div>
                <div className="rounded-2xl border border-black/10 bg-white p-4">
                  <p className="text-sm font-semibold text-[#0A0A0A]">
                    Publishing
                  </p>
                  <div className="mt-3 h-2 w-full rounded-full bg-black/10">
                    <div className="h-2 w-2/3 rounded-full bg-[#0A0A0A]" />
                  </div>
                  <p className="mt-2 text-xs text-black/60">
                    Estimated completion: 3 min
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
