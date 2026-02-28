import Link from "next/link";

import { desc, eq } from "drizzle-orm";
import { BookOpen, LayoutDashboard } from "lucide-react";

import { SignOutButton } from "@/components/sign-out";
import { db } from "@/db";
import { courses } from "@/db/schema";
import { redis } from "@/lib/redis";
import { requireSession } from "@/lib/session";

export default async function GalleryPage() {
  const session = await requireSession();

  const cacheKey = `userCourses:${session.user.id}`;

  let userCourses = await redis.get<(typeof courses.$inferSelect)[]>(cacheKey);

  // If cache is missing OR cached empty (stale state), refetch from DB
  if (!userCourses || userCourses.length === 0) {
    const freshCourses = await db
      .select()
      .from(courses)
      .where(eq(courses.userId, session.user.id!))
      .orderBy(desc(courses.createdAt));

    userCourses = freshCourses;

    await redis.set(cacheKey, freshCourses, {
      ex: 60 * 30,
    });
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="flex items-center gap-2 text-3xl font-bold text-gray-900">
            <LayoutDashboard className="h-8 w-8 text-blue-600" />
            My Courses
          </h1>
          <Link href="/create" className="z-30 flex items-center gap-5">
            <span className="rounded-lg bg-black px-6 py-2 text-white transition hover:bg-gray-800">
              + Create New
            </span>
          </Link>
          <SignOutButton />
        </div>

        {/* COURSE GRID */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {userCourses.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.id}`}
              className="group block"
            >
              <div className="rounded-xl border border-gray-200 bg-white p-6 transition-all hover:border-blue-200 hover:shadow-lg">
                <div className="mb-4 flex items-start justify-between">
                  <div className="rounded-lg bg-blue-50 p-3 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <span className="rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600">
                    {course.level}
                  </span>
                </div>

                <h3 className="mb-2 line-clamp-2 text-lg font-bold text-gray-900 transition-colors group-hover:text-blue-600">
                  {course.topic}
                </h3>

                <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                  <span>{course.language}</span>
                  <span>
                    {new Date(course.createdAt!).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </Link>
          ))}

          {/* EMPTY STATE */}
          {userCourses.length === 0 && (
            <div className="col-span-full rounded-xl border border-dashed border-gray-300 bg-white py-20 text-center">
              <BookOpen className="mx-auto mb-4 h-12 w-12 text-gray-300" />
              <h3 className="text-lg font-medium text-gray-900">
                No courses yet
              </h3>
              <p className="mb-6 text-gray-500">
                Create your first AI-generated course to get started.
              </p>
              <Link
                href="/create"
                className="font-semibold text-blue-600 hover:underline"
              >
                Create Course &rarr;
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
