"use client";

import React, { memo, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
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
      <div className="relative w-full overflow-hidden rounded-2xl border border-white/12 bg-black shadow-lg">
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
  const router = useRouter();
  const [chapters, setChapters] = useState<Chapter[]>(course.chapters);
  const [activeChapterId, setActiveChapterId] = useState<string>(
    course.chapters[0]?.id || ""
  );
  const generatingChapterIdRef = useRef<string | null>(null);

  const activeChapter = chapters.find((c) => c.id === activeChapterId);

  const { complete, completion, isLoading, setCompletion } = useCompletion({
    api: "/api/generate",
    onFinish: (_prompt, result) => {
      const chapterId = generatingChapterIdRef.current;
      if (!chapterId) return;

      setChapters((prev) =>
        prev.map((chapter) =>
          chapter.id === chapterId
            ? { ...chapter, status: "completed", content: result }
            : chapter
        )
      );

      if (activeChapterId === chapterId) {
        setCompletion(result);
      }

      generatingChapterIdRef.current = null;
      router.refresh();
    },
    onError: (err) => {
      generatingChapterIdRef.current = null;
      console.error("Error generating chapter:", err);
      alert("Something went wrong generating the chapter. Check your API keys.");
    },
  });

  useEffect(() => {
    const chapter = chapters.find((c) => c.id === activeChapterId);
    if (!chapter) return;

    if (chapter.content) {
      setCompletion(String(chapter.content));
    } else {
      setCompletion("");
    }
  }, [activeChapterId, chapters, setCompletion]);

  const handleGenerate = async () => {
    if (!activeChapter) return;

    generatingChapterIdRef.current = activeChapter.id;

    try {
      await complete(activeChapter.title, {
        body: { chapterId: activeChapter.id },
      });
    } catch (error) {
      generatingChapterIdRef.current = null;
      console.error("Failed to start generation", error);
    }
  };

  if (!activeChapter) {
    return (
      <div className="flex h-96 items-center justify-center text-white/55">
        Select a chapter to begin.
      </div>
    );
  }

  return (
    <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-start">
      <aside className="w-full shrink-0 space-y-4 lg:sticky lg:top-6 lg:max-h-[calc(100vh-120px)] lg:w-80 lg:self-start lg:overflow-y-auto">
        <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#101010] shadow-sm">
          <div className="border-b border-white/10 bg-black/40 p-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-[#f4f4f2] sm:text-base">
              <LayoutDashboard className="h-4 w-4 text-[#c4ff45]" />
              Course Modules
            </h2>
            <p className="mt-1 text-xs text-white/55">{chapters.length} Chapters</p>
          </div>

          <div className="space-y-1.5 p-2">
            {chapters.map((chapter, index) => {
              const isActive = activeChapterId === chapter.id;
              const isCompleted = chapter.status === "completed";

              return (
                <button
                  key={chapter.id}
                  onClick={() => setActiveChapterId(chapter.id)}
                  disabled={isLoading && isActive}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-all ${
                    isActive
                      ? "z-10 border-[#c4ff45]/45 bg-[#c4ff45]/12"
                      : "border-transparent text-white/70 hover:bg-white/5"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isCompleted ? (
                      <CheckCircle className="h-5 w-5 text-[#c4ff45]" />
                    ) : (
                      <div className="flex h-5 w-5 items-center justify-center rounded-full border border-white/25 text-xs font-medium text-white/50">
                        {index + 1}
                      </div>
                    )}
                  </div>
                  <div>
                    <h3
                      className={`text-sm font-medium ${
                        isActive ? "text-[#f4f4f2]" : "text-white/78"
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
        <div className="min-h-[34rem] rounded-2xl border border-white/12 bg-[#101010] p-6 shadow-sm md:p-8">
          <div className="mb-8 border-b border-white/10 pb-6">
            <h1 className="mb-2 text-xl font-semibold tracking-tight text-[#f4f4f2] sm:text-2xl">
              {activeChapter.title}
            </h1>
            <p className="mb-6 text-white/58">{activeChapter.summary}</p>

            <MemoizedVideoPlayer
              videoId={activeChapter.videoId}
              title={activeChapter.title}
            />
          </div>

          {!completion && !isLoading && !activeChapter.content && (
            <div className="flex flex-col items-center justify-center space-y-4 rounded-xl border border-dashed border-white/20 bg-black/30 py-12 text-center">
              <div className="rounded-full bg-white/10 p-4 text-[#c4ff45]">
                <FileText className="h-8 w-8" />
              </div>
              <div className="max-w-sm">
                <h3 className="text-lg font-semibold text-[#f4f4f2]">
                  Ready to Learn?
                </h3>
                <p className="mt-1 text-sm text-white/56">
                  Generate a custom lesson plan and load relevant content
                  instantly.
                </p>
              </div>
              <button
                onClick={handleGenerate}
                className="flex items-center gap-2 rounded-lg bg-[#c4ff45] px-6 py-2.5 font-medium text-black shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#d4ff72]"
              >
                <Play className="h-4 w-4 fill-black" />
                Generate Lesson
              </button>
            </div>
          )}

          {(completion || isLoading || activeChapter.content) && (
            <div className="prose prose-invert prose-lg max-w-none">
              {isLoading && (
                <div className="mb-4 flex items-center gap-2 rounded-lg border border-white/15 bg-white/6 p-3 text-sm text-white/80">
                  <Loader2 className="h-4 w-4 animate-spin text-[#c4ff45]" />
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
