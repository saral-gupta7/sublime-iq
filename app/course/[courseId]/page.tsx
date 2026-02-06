import Link from "next/link";
// Your auth helper
import { redirect } from "next/navigation";

import { asc, eq } from "drizzle-orm";
import { CheckCircle, ChevronLeft, CircleDashed, FileText } from "lucide-react";

import { db } from "@/db";
import { chapters, courses } from "@/db/schema";
import { requireSession } from "@/lib/session";

interface Props {
  params: {
    courseId: string;
  };
}

export default async function CoursePage({ params }: Props) {
  const session = await requireSession();

  // 1. Fetch Course & Chapters (One Query)
  // We use "findFirst" with "with: { chapters: ... }"
  const course = await db.query.courses.findFirst({
    where: eq(courses.id, params.courseId),
    with: {
      chapters: {
        orderBy: (chapters, { asc }) => [asc(chapters.order)],
      },
    },
  });

  // 2. Security Check
  if (!course) {
    return redirect("/gallery"); // Or 404
  }
  if (course.userId !== session.user.id) {
    return redirect("/"); // Unauthorized
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      {/* HEADER */}
      <header className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-6 py-4">
        <div className="flex items-center gap-4">
          <Link
            href="/gallery"
            className="flex items-center text-sm text-gray-500 transition hover:text-black"
          >
            <ChevronLeft className="mr-1 h-4 w-4" />
            Back
          </Link>
          <h1 className="text-xl font-bold text-gray-900">{course.topic}</h1>
        </div>
        <div className="text-sm text-gray-500">
          {course.language} • {course.level}
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="mx-auto w-full max-w-5xl flex-1 p-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* LEFT: Sidebar / Table of Contents */}
          <div className="space-y-4 md:col-span-1">
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <h2 className="mb-4 font-semibold text-gray-700">
                Course Modules
              </h2>
              <div className="space-y-2">
                {course.chapters.map((chapter) => (
                  <div
                    key={chapter.id}
                    className="flex items-start gap-3 rounded-lg border border-transparent p-3 transition hover:border-gray-100 hover:bg-gray-50"
                  >
                    <div className="mt-1">
                      {chapter.status === "completed" ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : (
                        <CircleDashed className="h-5 w-5 animate-pulse text-blue-500" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">
                        {chapter.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-gray-500">
                        {chapter.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Content Area */}
          <div className="md:col-span-2">
            <div className="flex min-h-[500px] flex-col items-center justify-center rounded-xl border bg-white p-8 text-center shadow-sm">
              {/* This is where we will inject the Streaming Component later */}
              <div className="max-w-md space-y-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 p-4 text-blue-700">
                  <FileText className="h-8 w-8" />
                </div>
                <h2 className="text-2xl font-bold">Course Generated!</h2>
                <p className="text-gray-500">
                  We have created the skeleton for "
                  <strong>{course.topic}</strong>".
                  <br />
                  Click on a chapter to start generating its content.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
