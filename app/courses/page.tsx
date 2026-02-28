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
    <div className="min-h-screen bg-[#070707] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h1 className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-[#f4f4f2] sm:text-3xl">
            <LayoutDashboard className="h-7 w-7 text-[#c4ff45]" />
            My Courses
          </h1>

          <div className="flex items-center gap-3">
            <Link
              href="/create"
              className="rounded-full bg-[#c4ff45] px-5 py-2 text-sm font-semibold text-black transition hover:bg-[#d4ff72]"
            >
              + Create New
            </Link>
            <SignOutButton />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {userCourses.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.id}`}
              className="group block"
            >
              <div className="rounded-2xl border border-white/12 bg-[#101010] p-6 transition-all hover:border-[#c4ff45]/55 hover:shadow-[0_26px_80px_-56px_rgba(196,255,69,0.5)]">
                <div className="mb-4 flex items-start justify-between">
                  <div className="rounded-lg bg-white/10 p-3 text-[#c4ff45] transition-colors group-hover:bg-[#c4ff45] group-hover:text-black">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-white/70">
                    {course.level}
                  </span>
                </div>

                <h3 className="mb-2 line-clamp-2 text-base font-semibold text-[#f4f4f2] transition-colors group-hover:text-[#c4ff45] sm:text-lg">
                  {course.topic}
                </h3>

                <div className="mt-4 flex items-center justify-between text-xs text-white/50 sm:text-sm">
                  <span>{course.language}</span>
                  <span>{new Date(course.createdAt!).toLocaleDateString()}</span>
                </div>
              </div>
            </Link>
          ))}

          {userCourses.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-white/20 bg-[#101010] py-20 text-center">
              <BookOpen className="mx-auto mb-4 h-12 w-12 text-white/25" />
              <h3 className="text-base font-medium text-[#f4f4f2] sm:text-lg">
                No courses yet
              </h3>
              <p className="mb-6 text-white/50">
                Create your first AI-generated course to get started.
              </p>
              <Link
                href="/create"
                className="font-semibold text-[#c4ff45] hover:underline"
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
