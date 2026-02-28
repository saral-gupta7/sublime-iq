import Link from "next/link";
import { redirect } from "next/navigation";

import { eq } from "drizzle-orm";
import { ChevronLeft } from "lucide-react";

import CourseView from "@/components/CourseView";
import { db } from "@/db";
import { chapters, courses } from "@/db/schema";
import { redis } from "@/lib/redis";
import { requireSession } from "@/lib/session";

type CourseWithChapters = typeof courses.$inferSelect & {
  chapters: Array<typeof chapters.$inferSelect>;
};

interface Props {
  params: Promise<{
    courseId: string;
  }>;
}

export default async function CoursePage({ params }: Props) {
  const session = await requireSession();

  const { courseId } = await params;

  const cacheKey = `course:${courseId}`;

  let course = (await redis.get<CourseWithChapters>(cacheKey)) ?? null;

  if (course && course.chapters?.some((c) => !c.content)) {
    const freshCourse = await db.query.courses.findFirst({
      where: eq(courses.id, courseId),
      with: {
        chapters: {
          orderBy: (chapters, { asc }) => [asc(chapters.order)],
        },
      },
    });

    if (freshCourse) {
      course = freshCourse;
      await redis.set(cacheKey, course, { ex: 60 * 60 });
    }
  }

  if (!course) {
    course =
      (await db.query.courses.findFirst({
        where: eq(courses.id, courseId),
        with: {
          chapters: {
            orderBy: (chapters, { asc }) => [asc(chapters.order)],
          },
        },
      })) ?? null;

    if (course) {
      await redis.set(cacheKey, course, { ex: 60 * 60 });
    }
  }

  if (!course) return redirect("/");
  if (course.userId !== session.user.id) return redirect("/");

  return (
    <div className="flex min-h-screen flex-col bg-[#070707]">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0c0c0c]/95 px-5 py-4 backdrop-blur sm:px-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/courses"
            className="flex items-center text-sm text-white/60 transition hover:text-white"
          >
            <ChevronLeft className="mr-1 h-4 w-4" />
            Back
          </Link>
          <h1 className="text-lg font-semibold tracking-tight text-[#f4f4f2] sm:text-xl">
            <span className="mr-2 font-normal text-white/45">Course:</span>
            {course.topic}
          </h1>
        </div>
        <div className="hidden text-sm text-white/60 sm:block">
          <span className="mr-2 rounded-full border border-white/15 bg-white/5 px-2 py-1 text-xs font-medium">
            {course.language}
          </span>
          <span className="rounded-full bg-[#c4ff45] px-2 py-1 text-xs font-medium text-black">
            {course.level}
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-10 sm:px-6">
        <CourseView course={course} />
      </main>
    </div>
  );
}
