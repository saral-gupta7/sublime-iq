"use client";

import { CheckCircle2, Clock3, Layers3, Target } from "lucide-react";

import type { CourseViewModel } from "@/lib/course-data";

interface Props {
  course: CourseViewModel;
  activeChapterId: string;
  isLoading: boolean;
  onSelectChapter: (chapterId: string) => void;
}

export default function CourseSidebar({
  course,
  activeChapterId,
  isLoading,
  onSelectChapter,
}: Props) {
  return (
    <aside className="self-start xl:sticky xl:top-28 xl:h-[calc(100vh-9rem)] xl:overflow-hidden">
      <div className="app-panel-soft flex h-full min-h-0 flex-col overflow-hidden">
        <div className="border-b border-white/10 px-5 py-5">
          <p className="app-eyebrow">Course Workspace</p>
          <h2 className="text-foreground mt-2 text-lg leading-tight font-semibold">
            {course.topic}
          </h2>
          <p className="app-copy mt-3 line-clamp-3 text-sm leading-6">
            {course.profile.goal ||
              "Work through the chapters in order and generate each lesson as you go."}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
            <div className="app-panel-inset flex items-center gap-2 px-3 py-2">
              <Layers3 className="h-4 w-4 text-[rgb(var(--app-accent))]" />
              <span className="app-copy-muted">
                {course.chapters.length} chapters
              </span>
            </div>
            <div className="app-panel-inset flex items-center gap-2 px-3 py-2">
              <Target className="h-4 w-4 text-[rgb(var(--app-accent))]" />
              <span className="app-copy-muted capitalize">
                {course.profile.experienceLevel}
              </span>
            </div>
            <div className="app-panel-inset col-span-2 flex items-center gap-2 px-3 py-2">
              <Clock3 className="h-4 w-4 text-[rgb(var(--app-accent))]" />
              <span className="app-copy-muted capitalize">
                {course.profile.preferredStyle} · {course.profile.learningMode}
              </span>
            </div>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col">
          <div className="shrink-0 border-b border-white/10 px-5 py-4">
            <h2 className="text-foreground text-sm font-semibold sm:text-base">
              Course Modules
            </h2>
            <p className="app-copy-muted mt-1 text-xs">
              Select a chapter to open it in the main workspace.
            </p>
          </div>

          <div className="min-h-0 flex-1 space-y-1.5 overflow-y-auto p-3">
            {course.chapters.map((chapter, index) => {
              const isActive = activeChapterId === chapter.id;
              const isCompleted = chapter.status === "completed";

              return (
                <button
                  key={chapter.id}
                  onClick={() => onSelectChapter(chapter.id)}
                  disabled={isLoading && isActive}
                  className={`flex w-full items-start gap-3 rounded-2xl border px-3.5 py-3 text-left transition-all ${
                    isActive
                      ? "border-[rgb(var(--app-accent)/0.42)] bg-[rgb(var(--app-accent-soft)/0.1)]"
                      : "app-copy border-transparent hover:bg-white/5"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isCompleted ? (
                      <CheckCircle2 className="h-5 w-5 text-[rgb(var(--app-accent))]" />
                    ) : (
                      <div className="flex h-5 w-5 items-center justify-center rounded-full border border-white/25 text-xs font-medium text-white/50">
                        {index + 1}
                      </div>
                    )}
                  </div>
                  <div>
                    <h3
                      className={`text-sm leading-6 font-medium ${
                        isActive ? "text-foreground" : "text-white/78"
                      }`}
                    >
                      {chapter.title}
                    </h3>
                    <p className="app-copy-muted mt-1 text-xs">
                      {chapter.status === "completed"
                        ? "Lesson generated"
                        : "Ready to generate"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
}
