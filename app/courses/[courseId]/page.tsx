import Link from "next/link";
import { redirect } from "next/navigation";

import { ChevronLeft, Sparkles } from "lucide-react";

import CourseView from "@/components/course/CourseView";
import { parseCourseRecord } from "@/lib/course-data";
import { getCourseWithChapters } from "@/lib/course-server";
import { requireSession } from "@/lib/session";

interface Props {
  params: Promise<{
    courseId: string;
  }>;
}

export default async function CoursePage({ params }: Props) {
  const session = await requireSession();

  const { courseId } = await params;
  const course = await getCourseWithChapters(courseId);

  if (!course) return redirect("/");
  if (course.userId !== session.user.id) return redirect("/");

  const courseView = parseCourseRecord(course);

  return (
    <div className="page-shell-compact">
      <div className="page-container-narrow">
        <section className="app-panel">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              <Link
                href="/courses"
                className="app-copy flex items-center text-sm transition hover:text-foreground"
              >
                <ChevronLeft className="mr-1 h-4 w-4" />
                Back
              </Link>
              <div className="min-w-0">
                <div className="app-eyebrow flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-[rgb(var(--app-accent))]" />
                  Course workspace
                </div>
                <h1 className="mt-1 truncate text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                  {course.topic}
                </h1>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="app-chip px-2.5 py-1 font-medium">
                {courseView.language}
              </span>
              <span className="app-chip px-2.5 py-1 font-medium">
                {courseView.profile.learningMode}
              </span>
              <span className="app-chip-accent px-2.5 py-1 font-medium">
                {courseView.profile.experienceLevel}
              </span>
            </div>
          </header>

          <main className="px-4 py-4 sm:px-5 sm:py-5">
            <CourseView course={courseView} />
          </main>
        </section>
      </div>
    </div>
  );
}
