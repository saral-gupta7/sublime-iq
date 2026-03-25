import { NextRequest, NextResponse } from "next/server";

import { and, eq, gt, sql } from "drizzle-orm";

import { db } from "@/db";
import { chapters, courses } from "@/db/schema";
import {
  type CurriculumChapter,
  courseBlueprintSchema,
  createCourseInputSchema,
} from "@/lib/course-schemas";
import { serializeChapterBlueprint } from "@/lib/course-data";
import { generateStructuredContent } from "@/lib/gemini";
import { redis } from "@/lib/redis";
import { requireSession } from "@/lib/session";
import { validateTopic } from "@/lib/validator";

const normalizeBlueprint = (
  blueprint: {
    finalProject?: string;
    chapters: CurriculumChapter[];
  },
  refinedTopic: string,
  learningMode: string
) => {
  const chapters = [...blueprint.chapters];

  while (chapters.length < 5) {
    const index = chapters.length + 1;
    chapters.push({
      title: `Chapter ${index}: ${refinedTopic}`,
      summary: `Core concepts and practice for ${refinedTopic}.`,
      outcomes: [
        `Understand the main idea behind ${refinedTopic}`,
        `Apply ${refinedTopic} in a practical context`,
      ],
      projectMilestone:
        learningMode === "project"
          ? `Extend your project with chapter ${index} work`
          : undefined,
    });
  }

  return {
    finalProject:
      blueprint.finalProject ??
      `Complete a practical outcome that demonstrates applied understanding of ${refinedTopic}.`,
    chapters: chapters.slice(0, 5),
  };
};

export async function POST(request: NextRequest) {
  try {
    const session = await requireSession();

    const body = await request.json();
    const parseResult = createCourseInputSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json("Invalid body", { status: 400 });
    }

    const {
      topic,
      goal,
      experienceLevel,
      preferredStyle,
      weeklyCommitment,
      learningMode,
    } = parseResult.data;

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

    let blueprint: {
      finalProject: string;
      chapters: CurriculumChapter[];
    };

    try {
      const rawBlueprint = await generateStructuredContent(
        courseBlueprintSchema,
        `
        You are designing a personalized microcourse.
        Topic: "${refinedTopic}"
        Goal: "${goal}"
        Experience level: "${experienceLevel}"
        Preferred learning style: "${preferredStyle}"
        Weekly commitment: "${weeklyCommitment}"
        Learning mode: "${learningMode}"
        Language: "${language || "English"}"

        Return JSON only.

        Requirements:
        - Create exactly 5 chapters.
        - Each chapter must include a concise summary and 2-4 learning outcomes.
        - If learning mode is "project", each chapter should move toward a practical deliverable.
        - Add a finalProject string describing the capstone outcome for the learner.
        - Keep chapter titles concrete and progression-based.
        `
      );

      blueprint = normalizeBlueprint(rawBlueprint, refinedTopic || topic, learningMode);
    } catch (error) {
      console.error("BLUEPRINT GENERATION FALLBACK:", error);
      blueprint = normalizeBlueprint(
        {
          chapters: Array.from({ length: 5 }, (_, index) => ({
            title: `Chapter ${index + 1}: ${refinedTopic || topic}`,
            summary: `A focused lesson on ${refinedTopic || topic} tailored to the learner goal.`,
            outcomes: [
              `Understand an essential concept in ${refinedTopic || topic}`,
              `Apply ${refinedTopic || topic} to a realistic use case`,
            ],
            projectMilestone:
              learningMode === "project"
                ? `Build the next milestone for ${refinedTopic || topic}`
                : undefined,
          })),
        },
        refinedTopic || topic,
        learningMode
      );
    }

    const [newCourse] = await db
      .insert(courses)
      .values({
        userId: session.user.id!,
        topic: refinedTopic || topic,
        language: language || "English",
        goal,
        experienceLevel,
        preferredStyle,
        weeklyCommitment,
        learningMode,
        finalProject: blueprint.finalProject,
        isPublished: false,
      })
      .returning();

    const chaptersData = blueprint.chapters.map((chapter, index: number) => ({
      courseId: newCourse.id,
      ...serializeChapterBlueprint(chapter),
      order: index + 1,
      status: "pending",
      youtubeQuery: `${refinedTopic} ${chapter.title} tutorial`,
    }));
    await db.insert(chapters).values(chaptersData);
    await redis.del(`userCourses:${session.user.id}`);
    await redis.del(`course:${newCourse.id}`);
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
