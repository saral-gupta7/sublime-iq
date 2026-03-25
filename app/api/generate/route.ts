import { NextResponse } from "next/server";

import { google } from "@ai-sdk/google";
import { streamText } from "ai";
import { eq } from "drizzle-orm";

import { db } from "@/db";
import { chapters } from "@/db/schema";
import type { ChapterArtifacts } from "@/lib/course-schemas";
import { chapterArtifactsSchema, quizSubmissionSchema } from "@/lib/course-schemas";
import { serializeChapterArtifacts } from "@/lib/course-data";
import { generateStructuredContent } from "@/lib/gemini";
import { redis } from "@/lib/redis";
import { requireSession } from "@/lib/session";
import { searchYoutube } from "@/lib/youtube";

// export const runtime = "edge";
export const dynamic = "force-dynamic";

const buildFallbackArtifacts = (
  chapterTitle: string,
  learningMode: string
): ChapterArtifacts => ({
  quiz: Array.from({ length: 3 }, (_, index) => ({
    id: crypto.randomUUID(),
    question: `Which statement best reflects the key idea from ${chapterTitle}?`,
    options: [
      "A broad summary of the chapter's central concept",
      "An unrelated concept from a different topic",
      "A definition that contradicts the lesson",
      "A purely historical detail with no learning value",
    ],
    correctAnswerIndex: 0,
    explanation: "The best answer is the one that matches the chapter's central idea.",
    concept: `${chapterTitle} core concept ${index + 1}`,
  })),
  projectTask:
    learningMode === "project"
      ? `Apply ${chapterTitle} to the next milestone in your capstone project.`
      : undefined,
  deliverable:
    learningMode === "project"
      ? `A short artifact or implementation showing progress on ${chapterTitle}.`
      : undefined,
});

export async function POST(req: Request) {
  try {
    const session = await requireSession();
    const body = await req.json();
    const { chapterId } = quizSubmissionSchema.pick({ chapterId: true }).parse(body);

    const chapter = await db.query.chapters.findFirst({
      where: eq(chapters.id, chapterId),
      with: { course: true },
    });

    if (!chapter || !chapter.course || chapter.course.userId !== session.user.id) {
      return new NextResponse("Chapter not found", { status: 404 });
    }

    const getYoutubeVideo = async () => {
      try {
        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Timeout")), 5000)
        );
        const searchPromise = searchYoutube(
          chapter.youtubeQuery || `${chapter.course.topic} ${chapter.title}`
        );

        return await Promise.race([searchPromise, timeoutPromise]);
      } catch {
        console.log("YouTube Search timed out or failed, skipping...");
        return null;
      }
    };

    const videoPromise = getYoutubeVideo();

    const result = await streamText({
      model: google("gemini-2.5-flash"),
      prompt: `
        You are an expert teacher.
        Topic: "${chapter.course.topic}"
        Chapter: "${chapter.title}"
        Course goal: "${chapter.course.goal || "Build understanding and practical skill"}"
        Level: "${chapter.course.experienceLevel || chapter.course.level || "beginner"}"
        Preferred learning style: "${chapter.course.preferredStyle || "balanced"}"
        Weekly commitment: "${chapter.course.weeklyCommitment || "steady"}"
        Learning mode: "${chapter.course.learningMode || "standard"}"
        Required outcomes: "${chapter.outcomesJson || "[]"}"

        Write a comprehensive but concise lesson in Markdown.
        Requirements:
        - Use clear section headings, but do not repeat the chapter title as the first heading.
        - Do not invent a different chapter name inside the lesson body.
        - Explain the concept in a way that matches the learner profile.
        - Include one practical exercise.
        - If learning mode is "project", tie the lesson to a practical milestone.
        - Avoid filler and keep the flow instructional.
      `,
      onFinish: async ({ text }) => {
        const videoId = (await videoPromise) as string | null;
        let artifacts: ChapterArtifacts;

        try {
          artifacts = await generateStructuredContent(
            chapterArtifactsSchema,
            `
            You are creating support artifacts for a chapter lesson.
            Topic: "${chapter.course.topic}"
            Chapter: "${chapter.title}"
            Learning mode: "${chapter.course.learningMode || "standard"}"
            Preferred style: "${chapter.course.preferredStyle || "balanced"}"
            Lesson content:
            ${text}

            Return JSON only.
            Requirements:
            - quiz: create 3-4 multiple choice questions with exactly 4 options each, a correctAnswerIndex, explanation, and concept.
            - If learning mode is "project", include a projectTask and deliverable.
            - If learning mode is "standard", projectTask and deliverable may be omitted.
            `
          );
        } catch (error) {
          console.error("ARTIFACT GENERATION FALLBACK:", error);
          artifacts = buildFallbackArtifacts(
            chapter.title,
            chapter.course.learningMode || "standard"
          );
        }

        await db
          .update(chapters)
          .set({
            content: text,
            videoId: videoId,
            ...serializeChapterArtifacts(artifacts),
            status: "completed",
          })
          .where(eq(chapters.id, chapterId));

        await redis.del(`course:${chapter.course.id}`);
      },
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("GENERATION ERROR:", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
