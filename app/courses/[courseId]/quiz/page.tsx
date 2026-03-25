import Link from "next/link";
import { redirect } from "next/navigation";

import { ChevronLeft } from "lucide-react";

import CourseQuizView from "@/components/course/CourseQuizView";
import { parseCourseRecord } from "@/lib/course-data";
import { getCourseWithChapters } from "@/lib/course-server";
import { requireSession } from "@/lib/session";

interface Props {
  params: Promise<{
    courseId: string;
  }>;
  searchParams: Promise<{
    chapterId?: string;
  }>;
}

export default async function CourseQuizPage({ params, searchParams }: Props) {
  const session = await requireSession();
  const { courseId } = await params;
  const { chapterId } = await searchParams;

  const course = await getCourseWithChapters(courseId);

  if (!course) return redirect("/");
  if (course.userId !== session.user.id) return redirect("/");

  const courseView = parseCourseRecord(course);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="app-header-bar sticky top-0 z-10 flex items-center justify-between px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href={`/courses/${courseId}`}
            className="app-copy flex items-center text-sm transition hover:text-foreground"
          >
            <ChevronLeft className="mr-1 h-4 w-4" />
            Lesson
          </Link>
          <h1 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            <span className="app-copy-muted mr-2 font-normal">Quiz:</span>
            {course.topic}
          </h1>
        </div>
        <div className="hidden text-sm sm:block">
          <span className="app-chip mr-2 px-2 py-1 font-medium">
            {courseView.language}
          </span>
          <span className="app-chip mr-2 px-2 py-1 font-medium">
            {courseView.profile.learningMode}
          </span>
          <span className="app-chip-accent px-2 py-1 font-medium">
            {courseView.profile.experienceLevel}
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-10 sm:px-6">
        <CourseQuizView course={courseView} initialChapterId={chapterId} />
      </main>
    </div>
  );
}
