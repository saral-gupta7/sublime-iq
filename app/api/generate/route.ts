import { NextResponse } from "next/server";

import { google } from "@ai-sdk/google";
import { streamText } from "ai";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { db } from "@/db";
import { chapters, courses } from "@/db/schema";
import { requireSession } from "@/lib/session";
import { searchYoutube } from "@/lib/youtube";

const generateSchema = z.object({
  chapterId: z.string(),
});

export async function POST(req: Request) {
  try {
    const session = await requireSession();

    const body = await req.json();
    const { chapterId } = generateSchema.parse(body);

    const chapter = await db.query.chapters.findFirst({
      where: eq(chapters.id, chapterId),
      with: {
        course: true,
      },
    });

    if (!chapter || !chapter.course) {
      return new NextResponse("Chapter not found", { status: 404 });
    }

    const videoPromise = searchYoutube(
      chapter.youtubeQuery || `${chapter.course.topic} ${chapter.title}`
    );

    const prompt = `
      You are an expert teacher.
      Course Topic: "${chapter.course.topic}"
      Chapter Title: "${chapter.title}"
      Level: "${chapter.course.level || "Beginner"}"
      
      Write a comprehensive educational article for this chapter.
      - Use clear, engaging language.
      - Use Markdown formatting (## Headings, **Bold**, lists).
      - Include a code example if relevant to the topic.
      - Keep it between 500-800 words.
      - Do NOT include the title at the top (we already have it).
    `;

    const result = await streamText({
      model: google("gemini-1.5-flash"),
      prompt: prompt,
      onFinish: async ({ text }) => {
        // 6. DB UPDATE (Runs in background after stream finishes)
        const videoId = await videoPromise;

        await db
          .update(chapters)
          .set({
            content: text, // Save the full AI text
            videoId: videoId, // Save the Youtube ID
            status: "completed",
          })
          .where(eq(chapters.id, chapterId));
      },
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("GENERATION ERROR:", error);
    return new NextResponse("Error generating content", { status: 500 });
  }
}
