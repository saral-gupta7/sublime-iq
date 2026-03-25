import { create } from "zustand";

import type { CourseViewModel } from "@/lib/course-data";

type CoursePlayerState = {
  course: CourseViewModel | null;
  activeChapterId: string;
  answersByChapter: Record<string, number[]>;
  visibleSegmentsByChapter: Record<string, number>;
  isSubmittingQuiz: boolean;
  initialize: (course: CourseViewModel) => void;
  setActiveChapter: (chapterId: string) => void;
  applyGeneratedChapter: (chapterId: string, content: string) => void;
  loadMoreContent: (chapterId: string) => void;
  setAnswer: (chapterId: string, questionIndex: number, answerIndex: number) => void;
  setQuizPending: (value: boolean) => void;
  applyQuizResult: (
    chapterId: string,
    payload: { masteryScore: number; remediation: string }
  ) => void;
};

export const useCoursePlayerStore = create<CoursePlayerState>((set, get) => ({
  course: null,
  activeChapterId: "",
  answersByChapter: {},
  visibleSegmentsByChapter: {},
  isSubmittingQuiz: false,
  initialize: (course) => {
    const existing = get();

    set({
      course,
      activeChapterId:
        existing.course?.id === course.id
          ? existing.activeChapterId
          : course.chapters[0]?.id ?? "",
      answersByChapter:
        existing.course?.id === course.id ? existing.answersByChapter : {},
      visibleSegmentsByChapter:
        existing.course?.id === course.id ? existing.visibleSegmentsByChapter : {},
      isSubmittingQuiz: false,
    });
  },
  setActiveChapter: (chapterId) => set({ activeChapterId: chapterId }),
  applyGeneratedChapter: (chapterId, content) =>
    set((state) => ({
      course: state.course
        ? {
            ...state.course,
            chapters: state.course.chapters.map((chapter) =>
              chapter.id === chapterId
                ? { ...chapter, content, status: "completed" }
                : chapter
            ),
          }
        : null,
      visibleSegmentsByChapter: {
        ...state.visibleSegmentsByChapter,
        [chapterId]: 6,
      },
    })),
  loadMoreContent: (chapterId) =>
    set((state) => ({
      visibleSegmentsByChapter: {
        ...state.visibleSegmentsByChapter,
        [chapterId]: (state.visibleSegmentsByChapter[chapterId] ?? 6) + 6,
      },
    })),
  setAnswer: (chapterId, questionIndex, answerIndex) =>
    set((state) => {
      const currentAnswers = [...(state.answersByChapter[chapterId] ?? [])];
      currentAnswers[questionIndex] = answerIndex;

      return {
        answersByChapter: {
          ...state.answersByChapter,
          [chapterId]: currentAnswers,
        },
      };
    }),
  setQuizPending: (value) => set({ isSubmittingQuiz: value }),
  applyQuizResult: (chapterId, payload) =>
    set((state) => ({
      course: state.course
        ? {
            ...state.course,
            chapters: state.course.chapters.map((chapter) =>
              chapter.id === chapterId
                ? {
                    ...chapter,
                    masteryScore: payload.masteryScore,
                    remediation: payload.remediation,
                  }
                : chapter
            ),
          }
        : null,
      isSubmittingQuiz: false,
    })),
}));
