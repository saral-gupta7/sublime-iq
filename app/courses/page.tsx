import Link from "next/link";

import { desc, eq } from "drizzle-orm";
import { BookOpen, LayoutDashboard, Plus, Sparkles } from "lucide-react";

import { SignOutButton } from "@/components/auth/SignOutButton";
import DeleteCourseButton from "@/components/course/DeleteCourseButton";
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
    <section className="page-shell-compact">
      <section className="app-panel overflow-hidden">
        <div className="grid min-h-[70vh] xl:grid-cols-[18rem_minmax(0,1fr)]">
          <aside className="flex flex-col border-b border-white/10 px-5 py-5 xl:min-h-[70vh] xl:border-r xl:border-b-0">
            <div className="flex items-center gap-3">
              <span className="app-icon-badge-soft h-10 w-10 rounded-2xl">
                <LayoutDashboard className="h-5 w-5" />
              </span>
              <div>
                <p className="app-eyebrow">Dashboard</p>
                <h1 className="text-foreground text-lg font-semibold">
                  My Courses
                </h1>
              </div>
            </div>

            <p className="app-copy mt-5 text-sm leading-7">
              Open a course, continue a chapter, or create a new microcourse
              from your next topic.
            </p>

            <div className="mt-6 space-y-3">
              <Link
                href="/create"
                className="app-button-primary flex w-full justify-center sm:hidden"
              >
                <Plus className="h-4 w-4" />
                Create new course
              </Link>

              <div className="flex items-center justify-between rounded-md border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="app-copy-muted text-xs">Course count</p>
                  <p className="text-foreground mt-1 text-xl font-semibold">
                    {userCourses.length}
                  </p>
                </div>
                <Sparkles className="h-5 w-5 text-[rgb(var(--app-accent))]" />
              </div>
            </div>

            <div className="mt-8 xl:mt-auto">
              <p className="app-eyebrow mb-3">Session</p>
              <SignOutButton />
            </div>
          </aside>

          <div className="min-w-0">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
              <div>
                <p className="app-eyebrow">Workspace</p>
                <h2 className="text-foreground mt-1 text-lg font-semibold">
                  All learning tracks
                </h2>
              </div>

              <Link
                href="/create"
                className="app-button-primary hidden justify-center sm:flex"
              >
                <Plus className="h-4 w-4" />
                Create new course
              </Link>
            </div>

            {userCourses.length === 0 ? (
              <div className="flex min-h-[24rem] flex-col items-center justify-center px-6 text-center">
                <BookOpen className="mb-4 h-12 w-12 text-white/25" />
                <h3 className="text-foreground text-base font-medium sm:text-lg">
                  No courses yet
                </h3>
                <p className="app-copy-muted mt-2 mb-6 max-w-md">
                  Create your first AI-generated course to start building your
                  learning dashboard.
                </p>
                <Link href="/create" className="app-button-primary">
                  Create course
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-white/8">
                {userCourses.map((course) => (
                  <div
                    key={course.id}
                    className="grid gap-4 px-5 py-4 transition hover:bg-white/[0.035] sm:grid-cols-[minmax(0,1.7fr)_auto_auto_auto] sm:items-center sm:px-6"
                  >
                    <Link
                      href={`/courses/${course.id}`}
                      className="group min-w-0"
                    >
                      <div className="flex items-start gap-3">
                        <span className="app-icon-badge-soft mt-0.5 h-10 w-10 shrink-0 rounded-xl">
                          <BookOpen className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-foreground truncate text-sm font-semibold transition group-hover:text-[rgb(var(--app-accent))] sm:text-base">
                            {course.topic}
                          </h3>
                          {course.goal && (
                            <p className="app-copy mt-1 line-clamp-2 text-sm leading-6 capitalize">
                              {course.goal}
                            </p>
                          )}
                        </div>
                      </div>
                    </Link>

                    <div className="flex flex-col gap-5">
                      <div className="app-copy-muted text-xs sm:text-right sm:text-sm">
                        {new Date(course.createdAt!).toLocaleDateString()}
                      </div>
                      <div className="flex flex-wrap gap-2 capitalize sm:justify-end">
                        <span className="app-chip px-2.5 py-1 font-medium">
                          {course.learningMode ?? "standard"}
                        </span>
                        <span className="app-chip px-2.5 py-1 font-medium">
                          {course.experienceLevel ?? course.level}
                        </span>
                        <span className="app-chip px-2.5 py-1 font-medium">
                          {course.language}
                        </span>
                      </div>
                    </div>

                    <div className="sm:justify-self-end">
                      <DeleteCourseButton
                        courseId={course.id}
                        topic={course.topic}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </section>
  );
}
