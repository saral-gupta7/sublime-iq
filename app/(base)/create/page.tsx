"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import axios from "axios";
import { BookOpen, Loader2, Sparkles } from "lucide-react";

export default function CreatePage() {
  const router = useRouter();
  const [topic, setTopic] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleCreateCourse = async () => {
    if (!topic.trim()) return;

    try {
      setIsLoading(true);

      // 1. Call our API
      const response = await axios.post("/api/create-course", {
        topic: topic,
      });

      // 2. Redirect to the new Course Page
      // The API returns { courseId: "..." }
      router.push(`/courses/${response.data.courseId}`);
    } catch (error) {
      console.error("Failed to create course", error);
      alert("Something went wrong. You might have hit the rate limit.");
      setIsLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-[#070707] px-4 py-14 sm:px-6 sm:py-18">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-120px] top-[-150px] h-[330px] w-[330px] rounded-full bg-[radial-gradient(circle,_rgba(71,143,235,0.3),_transparent_70%)]" />
        <div className="absolute bottom-[-180px] right-[-130px] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,_rgba(196,255,69,0.22),_transparent_70%)]" />
      </div>

      <section className="relative w-full max-w-2xl rounded-[2rem] border border-white/12 bg-[#101010] p-8 text-center sm:p-12">
        <div className="space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#c4ff45] shadow-lg shadow-[#c4ff45]/15">
            <BookOpen className="h-7 w-7 text-black" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#f4f4f2] sm:text-4xl">
            What do you want to learn?
          </h1>
          <p className="mx-auto max-w-xl text-sm leading-7 text-white/62 sm:text-base">
            Enter a topic and Proximity AI will build a structured microcourse
            with chaptered lessons for you.
          </p>
        </div>

        <div className="mt-9 space-y-5 rounded-2xl border border-white/10 bg-black/30 p-5 sm:p-6">
          <input
            type="text"
            placeholder="e.g. Advanced React Patterns, Roman History, Quantum Physics..."
            className="w-full rounded-xl border border-white/12 bg-[#141414] px-5 py-4 text-base text-[#f4f4f2] placeholder:text-white/35 transition-all focus:border-[#c4ff45]/60 focus:outline-none"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={isLoading}
            onKeyDown={(e) => e.key === "Enter" && handleCreateCourse()}
          />

          <button
            onClick={handleCreateCourse}
            disabled={isLoading || !topic.trim()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#c4ff45] py-4 text-base font-semibold text-black transition-all hover:bg-[#d4ff72] disabled:cursor-not-allowed disabled:bg-white/25 disabled:text-black/45"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Generating Curriculum...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5 fill-black" />
                Generate Course
              </>
            )}
          </button>
        </div>

        <div className="mt-7 text-sm text-white/50">
          <span className="mr-2">Try:</span>
          {["Next.js 14", "Personal Finance", "Italian Cooking"].map(
            (suggestion) => (
              <button
                key={suggestion}
                onClick={() => setTopic(suggestion)}
                className="mr-3 underline decoration-dotted underline-offset-4 transition hover:text-[#c4ff45]"
              >
                {suggestion}
              </button>
            )
          )}
        </div>
      </section>
    </main>
  );
}
