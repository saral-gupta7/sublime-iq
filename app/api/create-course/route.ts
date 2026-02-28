import { NextRequest, NextResponse } from "next/server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { and, eq, gt, sql } from "drizzle-orm";
import { z } from "zod";

import { db } from "@/db";
import { chapters, courses } from "@/db/schema";
import { requireSession } from "@/lib/session";
import { validateTopic } from "@/lib/validator";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY!);

const createCourseSchema = z.object({
  topic: z.string().min(3).max(100),
});
const curriculumSchema = z.array(
  z.object({
    title: z.string(),
    summary: z.string(),
  })
);

export async function POST(request: NextRequest) {
  try {
    const session = await requireSession();

    const body = await request.json();

    const parseResult = createCourseSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json("Invalid body", { status: 400 });
    }

    const { topic } = parseResult.data;

    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const [courseCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(courses)
      .where(
        and(
          eq(courses.userId, session.user.id!),
          gt(courses.createdAt, oneDayAgo)
        )
      );

    if (Number(courseCount.count) >= 5) {
      return new NextResponse(
        "Daily limit reached. Please try again tomorrow.",
        { status: 429 }
      );
    }

    const { isValid, refinedTopic, language } = await validateTopic(topic);
    if (!isValid) {
      return new NextResponse("Invalid topic. Please try something specific.", {
        status: 400,
      });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const structurePrompt = `
      You are a strict curriculum designer.
      Topic: "${refinedTopic}"
      Language: "${language || "English"}"
      
      Create a 5-chapter course outline.
      Return JSON ONLY array of objects with 'title' and 'summary'.
      Do not generate full content yet.
      
      Example:
      [
        {"title": "Chapter 1: Intro...", "summary": "Basics of..."},
        {"title": "Chapter 2: Setup...", "summary": "Installing..."}
      ]
    `;

    const result = await model.generateContent(structurePrompt);
    const responseText = result.response
      .text()
      .replace(/```json|```/g, "")
      .trim();
    const curriculum = curriculumSchema.parse(JSON.parse(responseText));

    const [newCourse] = await db
      .insert(courses)
      .values({
        userId: session.user.id!,
        topic: refinedTopic || topic,
        language: language || "English",
        isPublished: false,
      })
      .returning();

    const chaptersData = curriculum.map((chapter, index: number) => ({
      courseId: newCourse.id,
      title: chapter.title,
      summary: chapter.summary,
      order: index + 1,
      status: "pending",
      youtubeQuery: `${refinedTopic} ${chapter.title} tutorial`,
    }));
    await db.insert(chapters).values(chaptersData);
    return NextResponse.json({
      courseId: newCourse.id,
      topic: refinedTopic,
    });
  } catch (error) {
    console.error("CREATE COURSE ERROR:", error);

    // Safety check if requireSession threw a response
    if (error instanceof Response) return error;

    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
