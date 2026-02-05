import { NextResponse } from "next/server";

import { eq } from "drizzle-orm";

import { db } from "@/db";
import { courses } from "@/db/schema";
import { requireSession } from "@/lib/session";

export async function GET() {
  try {
    const session = await requireSession();

    const userCourses = await db
      .select()
      .from(courses)
      .where(eq(courses.userId, session.user.id!));

    const count = userCourses.length;

    return NextResponse.json(
      {
        message: "Fetched all coureses!",
        userCourses: userCourses,
        courseCount: count,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to fetch courses", error);
    return NextResponse.json(
      {
        error: "Failed to fetch courses!",
      },
      { status: 500 }
    );
  }
}
