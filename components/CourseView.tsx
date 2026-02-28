"use client";

import React, { memo, useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

import { useCompletion } from "@ai-sdk/react";
import {
  CheckCircle,
  FileText,
  LayoutDashboard,
  Loader2,
  Play,
} from "lucide-react";

type Chapter = {
  id: string;
  title: string;
  summary: string | null;
  content: string | null;
  videoId: string | null;
  status: string | null;
  youtubeQuery: string | null;
};

type Course = {
  id: string;
  topic: string;
  level: string | null;
  language: string | null;
  chapters: Chapter[];
};

interface Props {
  course: Course;
}

const MemoizedVideoPlayer = memo(
  ({ videoId, title }: { videoId: string | null; title: string }) => {
    if (!videoId) return null;

    const videoSrc = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;

    return (
      <div className="relative w-full overflow-hidden rounded-xl bg-black shadow-lg">
        <div className="relative w-full pt-[56.25%]">
          <iframe
            key={videoSrc}
            src={videoSrc}
            title={title}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
      </div>
    );
  }
);
MemoizedVideoPlayer.displayName = "MemoizedVideoPlayer";

export default function CourseView({ course }: Props) {
  const [activeChapterId, setActiveChapterId] = useState<string>(
    course.chapters[0]?.id || ""
  );

  const activeChapter = course.chapters.find((c) => c.id === activeChapterId);

  const { complete, completion, isLoading, setCompletion } = useCompletion({
    api: "/api/generate",
    onFinish: (_prompt, result) => {
      const chapter = course.chapters.find((c) => c.id === activeChapterId);
      if (chapter) {
        chapter.status = "completed";
        chapter.content = result;
      }
    },
    onError: (err) => {
      console.error("Error generating chapter:", err);
      alert(
        "Something went wrong generating the chapter. Check your API keys."
      );
    },
  });

  useEffect(() => {
    const chapter = course.chapters.find((c) => c.id === activeChapterId);
    if (!chapter) return;

    if (chapter.content) {
      setCompletion(String(chapter.content));
    } else {
      setCompletion("");
    }
  }, [activeChapterId, course.chapters, setCompletion]);

  const handleGenerate = async () => {
    if (!activeChapter) return;

    try {
      await complete(activeChapter.title, {
        body: { chapterId: activeChapter.id },
      });
    } catch (error) {
      console.error("Failed to start generation", error);
    }
  };

  if (!activeChapter) {
    return (
      <div className="flex h-96 items-center justify-center text-gray-500">
        Select a chapter to begin.
      </div>
    );
  }

  return (
    <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-start">
      {/* --- SIDEBAR --- */}
      <aside className="w-full shrink-0 space-y-4 lg:sticky lg:top-6 lg:max-h-[calc(100vh-120px)] lg:w-80 lg:self-start lg:overflow-y-auto">
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 bg-gray-50 p-4">
            <h2 className="flex items-center gap-2 font-semibold text-gray-700">
              <LayoutDashboard className="h-4 w-4 text-blue-500" />
              Course Modules
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {course.chapters.length} Chapters
            </p>
          </div>

          <div className="space-y-1 p-2">
            {course.chapters.map((chapter, index) => {
              const isActive = activeChapterId === chapter.id;
              const isCompleted = chapter.status === "completed";

              return (
                <button
                  key={chapter.id}
                  onClick={() => setActiveChapterId(chapter.id)}
                  disabled={isLoading && isActive}
                  className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition-all ${
                    isActive
                      ? "z-10 border-blue-200 bg-blue-50 shadow-sm"
                      : "border-transparent text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isCompleted ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <div className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-gray-300 text-xs font-medium text-gray-400">
                        {index + 1}
                      </div>
                    )}
                  </div>
                  <div>
                    <h3
                      className={`text-sm font-medium ${
                        isActive ? "text-blue-900" : "text-gray-900"
                      }`}
                    >
                      {chapter.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <div className="min-h-125 rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-8 border-b pb-6">
            <h1 className="mb-2 text-2xl font-bold text-gray-900">
              {activeChapter.title}
            </h1>
            <p className="mb-6 text-gray-500">{activeChapter.summary}</p>

            <MemoizedVideoPlayer
              videoId={activeChapter.videoId}
              title={activeChapter.title}
            />
          </div>

          {!completion && !isLoading && !activeChapter.content && (
            <div className="flex flex-col items-center justify-center space-y-4 rounded-xl border border-dashed border-gray-300 bg-gray-50 py-12 text-center">
              <div className="rounded-full bg-blue-100 p-4 text-blue-700">
                <FileText className="h-8 w-8" />
              </div>
              <div className="max-w-sm">
                <h3 className="text-lg font-semibold text-gray-900">
                  Ready to Learn?
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Generate a custom lesson plan and find relevant videos
                  instantly.
                </p>
              </div>
              <button
                onClick={handleGenerate}
                className="flex items-center gap-2 rounded-lg bg-black px-6 py-2.5 font-medium text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-gray-800"
              >
                <Play className="h-4 w-4 fill-white" />
                Generate Lesson
              </button>
            </div>
          )}

          {(completion || isLoading || activeChapter.content) && (
            <div className="prose prose-blue prose-lg max-w-none">
              {isLoading && (
                <div className="mb-4 flex items-center gap-2 rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>AI is writing your lesson...</span>
                </div>
              )}

              <ReactMarkdown>
                {completion || String(activeChapter.content || "")}
              </ReactMarkdown>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
