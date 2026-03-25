import { NextResponse } from "next/server";

import { eq } from "drizzle-orm";

import { db } from "@/db";
import { chapters } from "@/db/schema";
import { quizSubmissionSchema } from "@/lib/course-schemas";
import { parseChapterRecord } from "@/lib/course-data";
import { generateStructuredContent } from "@/lib/gemini";
import { redis } from "@/lib/redis";
import { requireSession } from "@/lib/session";
import { z } from "zod";

const remediationSchema = z.object({
  summary: z.string().optional(),
  actionItems: z
    .array(
      z.union([
        z.string(),
        z.object({
          text: z.string().optional(),
          title: z.string().optional(),
          label: z.string().optional(),
          description: z.string().optional(),
          action: z.string().optional(),
        }),
      ])
    )
    .optional(),
});

const normalizeActionItem = (item: unknown) => {
  if (typeof item === "string" && item.trim()) return item.trim();
  if (!item || typeof item !== "object") return null;

  const candidate = item as Record<string, unknown>;
  const value =
    candidate.text ??
    candidate.title ??
    candidate.label ??
    candidate.description ??
    candidate.action;

  return typeof value === "string" && value.trim() ? value.trim() : null;
};

export async function POST(req: Request) {
  try {
    const session = await requireSession();
    const body = await req.json();
    const { chapterId, answers } = quizSubmissionSchema.parse(body);

    const chapterRecord = await db.query.chapters.findFirst({
      where: eq(chapters.id, chapterId),
      with: { course: true },
    });

    if (
      !chapterRecord ||
      !chapterRecord.course ||
      chapterRecord.course.userId !== session.user.id
    ) {
      return new NextResponse("Chapter not found", { status: 404 });
    }

    const chapter = parseChapterRecord(chapterRecord);

    if (chapter.quiz.length === 0) {
      return new NextResponse("Quiz not available", { status: 400 });
    }

    const total = chapter.quiz.length;
    const correctCount = chapter.quiz.reduce((count, question, index) => {
      return count + (answers[index] === question.correctAnswerIndex ? 1 : 0);
    }, 0);
    const masteryScore = Math.round((correctCount / total) * 100);

    const missedConcepts = chapter.quiz
      .filter((question, index) => answers[index] !== question.correctAnswerIndex)
      .map((question) => question.concept);

    let remediationText = "Strong work. You are ready to move to the next chapter.";

    if (missedConcepts.length > 0) {
      try {
        const remediation = await generateStructuredContent(
          remediationSchema,
          `
          You are a learning coach.
          Chapter: "${chapter.title}"
          Learner goal: "${chapterRecord.course.goal || "Build mastery"}"
          Preferred style: "${chapterRecord.course.preferredStyle || "balanced"}"
          Missed concepts: ${JSON.stringify(missedConcepts)}

          Return JSON only with:
          - summary: a short remediation summary.
          - actionItems: 2-4 actionable next steps.
          `
        );

        const actionItems = (remediation.actionItems ?? [])
          .map(normalizeActionItem)
          .filter((item): item is string => Boolean(item))
          .slice(0, 4);

        remediationText = [
          remediation.summary?.trim() || "Focus on the concepts you missed and revisit the lesson sections tied to them.",
          actionItems.length > 0
            ? actionItems.map((item) => `- ${item}`).join("\n")
            : missedConcepts
                .slice(0, 3)
                .map((concept) => `- Review ${concept} and explain it back in your own words.`)
                .join("\n"),
        ].join("\n\n");
      } catch (error) {
        console.error("QUIZ REMEDIATION FALLBACK:", error);
        remediationText = [
          "You are close. Spend a few minutes revisiting the concepts you missed before moving on.",
          ...missedConcepts
            .slice(0, 3)
            .map((concept) => `- Re-read the section covering ${concept}.`),
        ].join("\n");
      }
    }

    await db
      .update(chapters)
      .set({
        masteryScore,
        remediation: remediationText,
      })
      .where(eq(chapters.id, chapterId));

    await redis.del(`course:${chapterRecord.course.id}`);

    return NextResponse.json({
      masteryScore,
      correctCount,
      total,
      remediation: remediationText,
    });
  } catch (error) {
    console.error("QUIZ SUBMISSION ERROR:", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
