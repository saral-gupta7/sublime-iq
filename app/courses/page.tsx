import Link from "next/link";

import { desc, eq } from "drizzle-orm";
import { BookOpen, LayoutDashboard, Plus } from "lucide-react";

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
    <section className="min-h-screen">
      <section className="overflow-hidden rounded-3xl">
        <div className="grid xl:grid-cols-[18rem_minmax(0,1fr)]">
          <aside className="flex min-h-screen flex-col border-b border-white/10 bg-[#0B0D0F] px-5 py-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl">
                <LayoutDashboard className="h-5 w-5" />
              </span>
              <div>
                <h1 className="text-foreground text-lg font-semibold">
                  My Courses
                </h1>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <Link
                href="/create"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[rgb(var(--app-accent))] px-5 py-3 text-sm font-semibold text-[rgb(var(--app-accent-ink))] transition hover:bg-[rgb(var(--app-accent-strong))] sm:hidden"
              >
                <Plus className="h-4 w-4" />
                Create new course
              </Link>
            </div>

            <div className="mt-8 xl:mt-auto">
              <SignOutButton />
            </div>
          </aside>

          <div className="min-w-0">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
              <h2 className="text-foreground text-xl font-semibold">
                Dashboard
              </h2>

              <Link
                href="/create"
                className="hidden items-center justify-center gap-2 rounded-md bg-[rgb(var(--app-accent))] px-5 py-3 text-sm font-semibold text-[rgb(var(--app-accent-ink))] transition hover:bg-[rgb(var(--app-accent-strong))] sm:flex"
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
                <p className="mt-2 mb-6 max-w-md text-[rgb(var(--app-text-muted)/0.95)]">
                  Create your first AI-generated course to start building your
                  learning dashboard.
                </p>
                <Link
                  href="/create"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[rgb(var(--app-accent))] px-5 py-3 text-sm font-semibold text-[rgb(var(--app-accent-ink))] transition hover:bg-[rgb(var(--app-accent-strong))]"
                >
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
                        <span
                          className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                          style={{
                            background:
                              "linear-gradient(135deg, rgb(var(--app-accent-soft) / 0.18), rgb(var(--app-orb-indigo) / 0.12))",
                            color: "rgb(var(--app-accent))",
                          }}
                        >
                          <BookOpen className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-foreground truncate text-sm font-semibold transition group-hover:text-[rgb(var(--app-accent))] sm:text-base">
                            {course.topic}
                          </h3>
                          {course.goal && (
                            <p className="mt-1 line-clamp-2 text-sm leading-6 text-[rgb(var(--app-text-soft)/0.92)] capitalize">
                              {course.goal}
                            </p>
                          )}
                        </div>
                      </div>
                    </Link>

                    <div className="flex flex-col gap-5">
                      <div className="text-xs text-[rgb(var(--app-text-muted)/0.95)] sm:text-right sm:text-sm">
                        {new Date(course.createdAt!).toLocaleDateString()}
                      </div>
                      <div className="flex flex-wrap gap-2 capitalize sm:justify-end">
                        <span className="rounded-full border border-[rgb(var(--app-border)/0.16)] bg-white/6 px-2.5 py-1 text-xs font-medium text-[rgb(var(--app-text-soft)/0.92)]">
                          {course.learningMode ?? "standard"}
                        </span>
                        <span className="rounded-full border border-[rgb(var(--app-border)/0.16)] bg-white/6 px-2.5 py-1 text-xs font-medium text-[rgb(var(--app-text-soft)/0.92)]">
                          {course.experienceLevel ?? course.level}
                        </span>
                        <span className="rounded-full border border-[rgb(var(--app-border)/0.16)] bg-white/6 px-2.5 py-1 text-xs font-medium text-[rgb(var(--app-text-soft)/0.92)]">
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
