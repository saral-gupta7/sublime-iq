"use client";

import { startTransition, useEffect, useMemo, useRef } from "react";

import { useRouter } from "next/navigation";

import { useCompletion } from "@ai-sdk/react";

import CourseLessonPanel from "@/components/course/CourseLessonPanel";
import CourseSidebar from "@/components/course/CourseSidebar";
import type { CourseViewModel } from "@/lib/course-data";
import { useCoursePlayerStore } from "@/store/course-player-store";

interface Props {
  course: CourseViewModel;
}

const INITIAL_SEGMENT_COUNT = 6;

const splitContentIntoSegments = (content: string) =>
  content
    .trim()
    .split(/\n(?=#{1,6}\s)|\n{2,}/)
    .map((segment) => segment.trim())
    .filter(Boolean);

export default function CourseView({ course }: Props) {
  const router = useRouter();
  const generatingChapterIdRef = useRef<string | null>(null);

  const initialize = useCoursePlayerStore((state) => state.initialize);
  const currentCourse = useCoursePlayerStore((state) => state.course) ?? course;
  const activeChapterId = useCoursePlayerStore(
    (state) => state.activeChapterId
  );
  const visibleSegmentsByChapter = useCoursePlayerStore(
    (state) => state.visibleSegmentsByChapter
  );
  const setActiveChapter = useCoursePlayerStore(
    (state) => state.setActiveChapter
  );
  const applyGeneratedChapter = useCoursePlayerStore(
    (state) => state.applyGeneratedChapter
  );
  const loadMoreContent = useCoursePlayerStore(
    (state) => state.loadMoreContent
  );

  useEffect(() => {
    initialize(course);
  }, [course, initialize]);

  const activeChapter =
    currentCourse.chapters.find((chapter) => chapter.id === activeChapterId) ??
    currentCourse.chapters[0];

  const { complete, completion, isLoading, setCompletion } = useCompletion({
    api: "/api/generate",
    onFinish: (_prompt, result) => {
      const chapterId = generatingChapterIdRef.current;
      if (!chapterId) return;

      applyGeneratedChapter(chapterId, result);
      if (activeChapter?.id === chapterId) {
        setCompletion(result);
      }

      generatingChapterIdRef.current = null;
      startTransition(() => {
        router.refresh();
      });
    },
    onError: (error) => {
      generatingChapterIdRef.current = null;
      console.error("Generation failed", error);
      alert("Something went wrong while generating this chapter.");
    },
  });

  const resolvedContent = completion || String(activeChapter?.content || "");
  const contentSegments = useMemo(
    () => splitContentIntoSegments(resolvedContent),
    [resolvedContent]
  );
  const visibleSegmentCount = activeChapter
    ? (visibleSegmentsByChapter[activeChapter.id] ?? INITIAL_SEGMENT_COUNT)
    : INITIAL_SEGMENT_COUNT;
  const displayedContent = isLoading
    ? resolvedContent
    : contentSegments.slice(0, visibleSegmentCount).join("\n\n");
  const hasMoreContent =
    !isLoading &&
    Boolean(activeChapter) &&
    contentSegments.length > 0 &&
    visibleSegmentCount < contentSegments.length;
  useEffect(() => {
    if (!activeChapter) return;
    setCompletion(activeChapter.content ?? "");
  }, [activeChapter, setCompletion]);

  if (!activeChapter) {
    return (
      <div className="flex h-96 items-center justify-center text-white/55">
        Select a chapter to begin.
      </div>
    );
  }

  const handleGenerate = async () => {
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

  return (
    <div className="grid gap-4 xl:grid-cols-[18.5rem_minmax(0,1fr)] xl:items-start">
      <CourseSidebar
        course={currentCourse}
        activeChapterId={activeChapter.id}
        isLoading={isLoading}
        onSelectChapter={setActiveChapter}
      />

      <CourseLessonPanel
        courseId={currentCourse.id}
        activeChapter={activeChapter}
        completion={completion}
        displayedContent={displayedContent}
        isLoading={isLoading}
        hasMoreContent={hasMoreContent}
        onGenerate={handleGenerate}
        onLoadMore={() => loadMoreContent(activeChapter.id)}
      />
    </div>
  );
}
