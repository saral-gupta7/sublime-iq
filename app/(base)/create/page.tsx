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
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-xl space-y-8 text-center">
        {/* LOGO / HEADER */}
        <div className="space-y-2">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-600/20">
            <BookOpen className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            What do you want to learn?
          </h1>
          <p className="text-lg text-gray-500">
            Enter a topic, and our AI will generate a structured course for you.
          </p>
        </div>

        {/* INPUT AREA */}
        <div className="space-y-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="relative">
            <input
              type="text"
              placeholder="e.g. Advanced React Patterns, Roman History, Quantum Physics..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-5 py-4 text-lg transition-all focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              disabled={isLoading}
              onKeyDown={(e) => e.key === "Enter" && handleCreateCourse()}
            />
          </div>

          <button
            onClick={handleCreateCourse}
            disabled={isLoading || !topic.trim()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-black py-4 text-lg font-semibold text-white shadow-lg shadow-black/10 transition-all hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Generating Curriculum...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5 fill-white" />
                Generate Course
              </>
            )}
          </button>
        </div>

        {/* SUGGESTIONS */}
        <div className="text-sm text-gray-400">
          <span className="mr-2">Try:</span>
          {["Next.js 14", "Personal Finance", "Italian Cooking"].map(
            (suggestion) => (
              <button
                key={suggestion}
                onClick={() => setTopic(suggestion)}
                className="mr-3 underline decoration-dotted underline-offset-4 transition hover:text-blue-600"
              >
                {suggestion}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
