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

  // 🔄 If cached data exists but may be stale (e.g. newly generated lessons),
  // revalidate when any chapter content is missing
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

  // 2️⃣ If cache miss → fetch from DB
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

  if (!course) {
    console.log("Course not found in DB");
    return redirect("/");
  }

  if (course.userId !== session.user.id) {
    console.log("User is not the owner");
    return redirect("/");
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-6 py-4">
        <div className="flex items-center gap-4">
          <Link
            href="/courses"
            className="flex items-center text-sm text-gray-500 transition hover:text-black"
          >
            <ChevronLeft className="mr-1 h-4 w-4" />
            Back
          </Link>
          <h1 className="text-xl font-bold text-gray-900">
            <span className="mr-2 font-normal text-gray-400">Course:</span>
            {course.topic}
          </h1>
        </div>
        <div className="hidden text-sm text-gray-500 sm:block">
          <span className="mr-2 rounded bg-gray-100 px-2 py-1 text-xs font-medium">
            {course.language}
          </span>
          <span className="rounded bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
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
