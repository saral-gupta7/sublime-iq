"use client";

import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

import { ArrowRight, FileText, Loader2, Play } from "lucide-react";

import type { CourseChapterView } from "@/lib/course-data";

import CourseVideoPlayer from "@/components/course/CourseVideoPlayer";

interface Props {
  courseId: string;
  activeChapter: CourseChapterView;
  completion: string;
  displayedContent: string;
  isLoading: boolean;
  hasMoreContent: boolean;
  onGenerate: () => void;
  onLoadMore: () => void;
}

const stripLeadingMarkdownHeading = (content: string) =>
  content
    .trimStart()
    .replace(/^# .+\n+/m, "")
    .replace(/^## .+\n+/m, "")
    .trimStart();

const markdownComponents = {
  code({
    inline,
    className,
    children,
    ...props
  }: ComponentPropsWithoutRef<"code"> & { inline?: boolean }) {
    const match = /language-(\w+)/.exec(className || "");
    const code = String(children).replace(/\n$/, "");

    if (inline || !match) {
      return (
        <code
          className="rounded-md bg-white/8 px-1.5 py-0.5 text-[0.92em] text-[rgb(var(--app-accent-soft))]"
          {...props}
        >
          {children}
        </code>
      );
    }

    return (
      <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[rgb(var(--app-surface-soft))]">
        <div className="border-b border-white/8 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-white/45">
          {match[1]}
        </div>
        <SyntaxHighlighter
          {...props}
          PreTag="div"
          language={match[1]}
          style={oneDark}
          customStyle={{
            margin: 0,
            padding: "1rem 1.1rem",
            background: "transparent",
            fontSize: "0.92rem",
            lineHeight: 1.65,
            overflowX: "auto",
          }}
          codeTagProps={{
            style: {
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
            },
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    );
  },
};

export default function CourseLessonPanel({
  courseId,
  activeChapter,
  completion,
  displayedContent,
  isLoading,
  hasMoreContent,
  onGenerate,
  onLoadMore,
}: Props) {
  const normalizedContent = stripLeadingMarkdownHeading(displayedContent);

  return (
    <main className="min-w-0 xl:col-start-2 xl:row-start-1">
      <section className="app-panel-soft overflow-hidden">
        <div className="border-b border-white/10 px-5 py-5 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <p className="app-eyebrow">Active Chapter</p>
              <h1 className="mt-2 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {activeChapter.title}
              </h1>
              <p className="app-copy mt-3 max-w-3xl text-sm leading-7">
                {activeChapter.summary}
              </p>
            </div>

            <Link
              href={`/courses/${courseId}/quiz?chapterId=${activeChapter.id}`}
              className="app-button-ghost shrink-0"
            >
              Open quiz workspace
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {activeChapter.outcomes.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {activeChapter.outcomes.map((outcome) => (
                <span key={outcome} className="app-chip">
                  {outcome}
                </span>
              ))}
            </div>
          )}

          <div className="mt-5">
            <CourseVideoPlayer
              videoId={activeChapter.videoId}
              title={activeChapter.title}
            />
          </div>
        </div>

        <div className="px-5 py-5 sm:px-6">
          {!completion && !isLoading && !activeChapter.content && (
            <div className="flex flex-col items-center justify-center space-y-4 rounded-2xl border border-dashed border-white/15 bg-black/15 py-12 text-center">
              <div className="app-icon-badge-soft h-auto w-auto rounded-full p-4">
                <FileText className="h-8 w-8" />
              </div>
              <div className="max-w-sm">
                <h3 className="text-lg font-semibold text-foreground">
                  Generate this chapter
                </h3>
                <p className="app-copy mt-1 text-sm">
                  We&apos;ll write the lesson and attach the chapter quiz to the
                  dedicated quiz workspace.
                </p>
              </div>
              <button
                onClick={onGenerate}
                className="app-button-primary rounded-lg px-6 py-2.5 font-medium hover:-translate-y-0.5"
              >
                <Play className="h-4 w-4 fill-black" />
                Generate lesson
              </button>
            </div>
          )}

          {(completion || isLoading || activeChapter.content) && (
            <div className="prose prose-invert prose-base max-w-none">
              {isLoading && (
                <div className="mb-4 flex items-center gap-2 rounded-lg border border-white/15 bg-white/6 p-3 text-sm text-white/80">
                  <Loader2 className="h-4 w-4 animate-spin text-[rgb(var(--app-accent))]" />
                  <span>AI is writing your lesson...</span>
                </div>
              )}

              <ReactMarkdown components={markdownComponents}>
                {normalizedContent}
              </ReactMarkdown>
            </div>
          )}

          {hasMoreContent && (
            <div className="mt-6 flex justify-start">
              <button onClick={onLoadMore} className="app-button-ghost">
                Load more
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
