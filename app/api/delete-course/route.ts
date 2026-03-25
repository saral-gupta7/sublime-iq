import { NextRequest, NextResponse } from "next/server";

import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { db } from "@/db";
import { courses } from "@/db/schema";
import { redis } from "@/lib/redis";
import { requireSession } from "@/lib/session";

const deleteCourseSchema = z.object({
  courseId: z.string().min(1),
});

export async function DELETE(request: NextRequest) {
  try {
    const session = await requireSession();
    const body = await request.json();
    const { courseId } = deleteCourseSchema.parse(body);

    const [deletedCourse] = await db
      .delete(courses)
      .where(
        and(eq(courses.id, courseId), eq(courses.userId, session.user.id!))
      )
      .returning({ id: courses.id });

    if (!deletedCourse) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    await redis.del(`userCourses:${session.user.id}`);
    await redis.del(`course:${courseId}`);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    if (error instanceof Response) return error;

    console.error("DELETE COURSE ERROR:", error);
    return NextResponse.json(
      { error: "Failed to delete course" },
      { status: 500 }
    );
  }
}
