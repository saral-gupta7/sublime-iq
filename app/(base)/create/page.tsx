"use client";

import { useRouter } from "next/navigation";

import axios from "axios";
import { BookOpen, Loader2, Rocket, Sparkles } from "lucide-react";

import { useCreateCourseStore } from "@/store/create-course-store";

export default function CreatePage() {
  const router = useRouter();
  const {
    topic,
    goal,
    experienceLevel,
    preferredStyle,
    weeklyCommitment,
    learningMode,
    isSubmitting,
    setField,
  } = useCreateCourseStore();

  const handleCreateCourse = async () => {
    if (!topic.trim() || !goal.trim()) return;

    try {
      setField("isSubmitting", true);
      const response = await axios.post("/api/create-course", {
        topic,
        goal,
        experienceLevel,
        preferredStyle,
        weeklyCommitment,
        learningMode,
      });
      setField("isSubmitting", false);
      router.push(`/courses/${response.data.courseId}`);
    } catch (error) {
      console.error("Failed to create course", error);
      alert("Something went wrong. You might have hit the rate limit.");
      setField("isSubmitting", false);
    }
  };

  return (
    <main className="page-shell relative flex items-center justify-center sm:py-18">
      <div className="pointer-events-none absolute inset-0">
        <div className="app-orb-indigo absolute left-[-120px] top-[-150px] h-[330px] w-[330px] rounded-full" />
        <div className="app-orb-cyan absolute bottom-[-180px] right-[-130px] h-[360px] w-[360px] rounded-full" />
      </div>

      <section className="app-panel relative w-full max-w-2xl rounded-[2rem] p-8 text-center sm:p-12">
        <div className="space-y-4">
          <div className="app-icon-badge mx-auto h-14 w-14 rounded-2xl shadow-lg shadow-[rgb(var(--app-accent)/0.15)]">
            <BookOpen className="h-7 w-7 text-black" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Build a personalized learning path
          </h1>
          <p className="app-copy mx-auto max-w-xl text-sm leading-7 sm:text-base">
            Tell Proximity AI what you want to achieve, how experienced you are,
            and whether you want a standard or project-based course.
          </p>
        </div>

        <div className="app-panel-inset mt-9 space-y-5 p-5 text-left sm:p-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Topic</label>
            <input
              type="text"
              placeholder="e.g. Advanced React Patterns, Roman History, Quantum Physics..."
              className="app-field"
              value={topic}
              onChange={(e) => setField("topic", e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Learning goal
            </label>
            <textarea
              placeholder="e.g. I want to build production-grade dashboards and understand advanced state management patterns."
              className="app-field min-h-28"
              value={goal}
              onChange={(e) => setField("goal", e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Experience
              </label>
              <select
                className="app-select"
                value={experienceLevel}
                onChange={(e) =>
                  setField("experienceLevel", e.target.value as typeof experienceLevel)
                }
                disabled={isSubmitting}
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Weekly pace
              </label>
              <select
                className="app-select"
                value={weeklyCommitment}
                onChange={(e) =>
                  setField("weeklyCommitment", e.target.value as typeof weeklyCommitment)
                }
                disabled={isSubmitting}
              >
                <option value="light">Light</option>
                <option value="steady">Steady</option>
                <option value="intensive">Intensive</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Preferred style
              </label>
              <select
                className="app-select"
                value={preferredStyle}
                onChange={(e) =>
                  setField("preferredStyle", e.target.value as typeof preferredStyle)
                }
                disabled={isSubmitting}
              >
                <option value="balanced">Balanced</option>
                <option value="visual">Visual</option>
                <option value="reading">Reading</option>
                <option value="hands-on">Hands-on</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Course mode
              </label>
              <select
                className="app-select"
                value={learningMode}
                onChange={(e) =>
                  setField("learningMode", e.target.value as typeof learningMode)
                }
                disabled={isSubmitting}
              >
                <option value="standard">Standard</option>
                <option value="project">Project-based</option>
              </select>
            </div>
          </div>

          <div className="app-panel-soft p-4 text-sm app-copy">
            <div className="mb-2 flex items-center gap-2 text-foreground">
              <Rocket className="h-4 w-4 text-[rgb(var(--app-accent))]" />
              What happens next
            </div>
            We’ll generate a personalized 5-chapter path, create quizzes for each
            chapter, and adapt follow-up recommendations based on your quiz
            results.
          </div>

          <button
            onClick={handleCreateCourse}
            disabled={isSubmitting || !topic.trim() || !goal.trim()}
            className="app-button-primary flex w-full rounded-xl py-4 text-base disabled:cursor-not-allowed disabled:bg-white/25 disabled:text-black/45"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Building Your Path...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5 fill-black" />
                Generate Learning Path
              </>
            )}
          </button>
        </div>

        <div className="app-copy-muted mt-7 text-sm">
          <span className="mr-2">Try:</span>
          {[
            "Advanced React Patterns",
            "Product Analytics for SaaS",
            "Personal Finance for Beginners",
          ].map(
            (suggestion) => (
              <button
                key={suggestion}
                onClick={() => setField("topic", suggestion)}
                className="mr-3 underline decoration-dotted underline-offset-4 transition hover:text-[rgb(var(--app-accent))]"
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
