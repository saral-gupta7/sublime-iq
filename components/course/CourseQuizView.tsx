"use client";

import { startTransition, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import axios from "axios";
import { ClipboardCheck, Loader2, Target } from "lucide-react";

import type { CourseViewModel } from "@/lib/course-data";
import { useCoursePlayerStore } from "@/store/course-player-store";

interface Props {
  course: CourseViewModel;
  initialChapterId?: string;
}

export default function CourseQuizView({ course, initialChapterId }: Props) {
  const router = useRouter();

  const initialize = useCoursePlayerStore((state) => state.initialize);
  const currentCourse = useCoursePlayerStore((state) => state.course) ?? course;
  const activeChapterId = useCoursePlayerStore((state) => state.activeChapterId);
  const answersByChapter = useCoursePlayerStore((state) => state.answersByChapter);
  const isSubmittingQuiz = useCoursePlayerStore((state) => state.isSubmittingQuiz);
  const setActiveChapter = useCoursePlayerStore((state) => state.setActiveChapter);
  const setAnswer = useCoursePlayerStore((state) => state.setAnswer);
  const setQuizPending = useCoursePlayerStore((state) => state.setQuizPending);
  const applyQuizResult = useCoursePlayerStore((state) => state.applyQuizResult);

  useEffect(() => {
    initialize(course);
  }, [course, initialize]);

  useEffect(() => {
    if (!initialChapterId) return;
    if (!course.chapters.some((chapter) => chapter.id === initialChapterId)) return;
    setActiveChapter(initialChapterId);
  }, [course.chapters, initialChapterId, setActiveChapter]);

  const fallbackChapter =
    currentCourse.chapters.find((chapter) => chapter.quiz.length > 0) ??
    currentCourse.chapters[0];

  const activeChapter =
    currentCourse.chapters.find((chapter) => chapter.id === activeChapterId) ??
    fallbackChapter;

  if (!activeChapter) {
    return <div className="app-panel mt-8 p-8 app-copy">We could not find a chapter for this course.</div>;
  }

  const selectedAnswers = answersByChapter[activeChapter.id] ?? [];
  const hasQuiz = activeChapter.quiz.length > 0;
  const hasFullQuizAnswers =
    hasQuiz &&
    activeChapter.quiz.every((_, index) => selectedAnswers[index] !== undefined);

  const handleQuizSubmit = async () => {
    if (!hasFullQuizAnswers) return;

    try {
      setQuizPending(true);
      const response = await axios.post("/api/quiz", {
        chapterId: activeChapter.id,
        answers: selectedAnswers,
      });

      applyQuizResult(activeChapter.id, response.data);
      startTransition(() => {
        router.refresh();
      });
    } catch (error) {
      setQuizPending(false);
      console.error("Quiz submission failed", error);
      alert("We could not submit your quiz right now.");
    }
  };

  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start">
      <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-2">
        <div className="app-panel overflow-hidden">
          <div className="border-b border-white/10 bg-black/20 p-5">
            <p className="app-eyebrow tracking-[0.16em]">Mastery checks</p>
            <h2 className="app-heading-md mt-2">{currentCourse.topic}</h2>
            <p className="app-copy mt-2 text-sm leading-6">
              Pick a chapter and complete its quiz without leaving the learning flow.
            </p>
          </div>

          <div className="space-y-2 p-3">
            {currentCourse.chapters.map((chapter, index) => {
              const isActive = chapter.id === activeChapter.id;
              const isReady = chapter.quiz.length > 0;

              return (
                <button
                  key={chapter.id}
                  onClick={() => setActiveChapter(chapter.id)}
                  className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                    isActive
                      ? "border-[rgb(var(--app-accent)/0.45)] bg-[rgb(var(--app-accent-soft)/0.12)]"
                      : "border-white/10 bg-black/20 hover:border-white/20 hover:bg-white/5"
                  }`}
                >
                  <p className="app-eyebrow tracking-[0.16em]">Chapter {index + 1}</p>
                  <p className="mt-2 text-sm font-medium leading-6 text-foreground">
                    {chapter.title}
                  </p>
                  <p className="app-copy-muted mt-2 text-xs">
                    {isReady ? "Quiz ready" : "Generate lesson first"}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      <main className="min-w-0 space-y-6">
        <section className="app-panel p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
            <div className="max-w-3xl">
              <p className="app-eyebrow tracking-[0.16em]">Quiz focus</p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                {activeChapter.title}
              </h1>
              <p className="app-copy mt-3 text-sm leading-7">
                {activeChapter.summary}
              </p>
            </div>

            <Link href={`/courses/${course.id}`} className="app-button-ghost">
              Back to lesson
            </Link>
          </div>

          {!hasQuiz ? (
            <div className="mt-6 rounded-2xl border border-dashed border-white/15 bg-black/25 p-8 text-center">
              <p className="text-lg font-medium text-foreground">Quiz not ready yet</p>
              <p className="app-copy mt-2 text-sm leading-6">
                Generate the lesson for this chapter first, then come back for the
                mastery check.
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              {activeChapter.quiz.map((question, questionIndex) => (
                <div
                  key={question.id ?? `${activeChapter.id}-${questionIndex}`}
                  className="app-panel-inset p-5"
                >
                  <div className="app-eyebrow flex items-center gap-2 tracking-[0.14em]">
                    <ClipboardCheck className="h-4 w-4 text-[rgb(var(--app-accent))]" />
                    Question {questionIndex + 1}
                  </div>
                  <p className="mt-3 text-base font-medium leading-7 text-foreground">
                    {question.question}
                  </p>
                  <div className="mt-4 space-y-2">
                    {question.options.map((option, optionIndex) => {
                      const isSelected = selectedAnswers[questionIndex] === optionIndex;

                      return (
                        <button
                          key={`${question.id ?? questionIndex}-${option}`}
                          onClick={() =>
                            setAnswer(activeChapter.id, questionIndex, optionIndex)
                          }
                          className={`w-full rounded-2xl border px-4 py-3 text-left text-sm transition ${
                            isSelected
                              ? "border-[rgb(var(--app-accent)/0.45)] bg-[rgb(var(--app-accent-soft)/0.12)] text-foreground"
                              : "border-white/10 bg-[rgb(var(--app-surface-soft))] text-white/70 hover:border-white/20"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <button
                onClick={handleQuizSubmit}
                disabled={!hasFullQuizAnswers || isSubmittingQuiz}
                className="app-button-primary flex w-full rounded-2xl px-5 py-3 disabled:cursor-not-allowed disabled:bg-white/20 disabled:text-black/45"
              >
                {isSubmittingQuiz ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Checking your understanding...
                  </>
                ) : (
                  <>
                    <Target className="h-4 w-4" />
                    Submit mastery check
                  </>
                )}
              </button>
            </div>
          )}
        </section>

        {activeChapter.masteryScore !== null && (
          <section className="app-panel p-6 md:p-8">
            <p className="app-eyebrow tracking-[0.16em]">Results</p>
            <h2 className="mt-2 text-xl font-semibold text-foreground">
              Mastery score: {activeChapter.masteryScore}%
            </h2>
            {activeChapter.remediation && (
              <div className="app-copy mt-4 whitespace-pre-line text-sm leading-7">
                {activeChapter.remediation}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
