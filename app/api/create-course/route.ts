import { NextRequest, NextResponse } from "next/server";

import { db } from "@/db";
import { courses } from "@/db/schema";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { title, description, userId } = body;

    if (!title || !userId) {
      return NextResponse.json(
        {
          error: "Title and User ID is required!",
        },
        { status: 400 }
      );
    }

    const newCourse = await db
      .insert(courses)
      .values({
        title: title,
        description: description,
        userId: userId,
      })
      .returning();

    return NextResponse.json(
      {
        message: "Course created sucessfully!",
        course: newCourse,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to create course", error);

    return NextResponse.json(
      {
        error: "Failed to create course",
      },
      { status: 500 }
    );
  }
}
