import { NextResponse } from "next/server";

import { google } from "@ai-sdk/google";
import { streamText } from "ai";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { db } from "@/db";
import { chapters } from "@/db/schema";
import { searchYoutube } from "@/lib/youtube";

// export const runtime = "edge";
export const dynamic = "force-dynamic";

const generateSchema = z.object({
  chapterId: z.string(),
});

export async function POST(req: Request) {
  try {
    // await requireSession();
    const body = await req.json();
    const { chapterId } = generateSchema.parse(body);

    const chapter = await db.query.chapters.findFirst({
      where: eq(chapters.id, chapterId),
      with: { course: true },
    });

    if (!chapter || !chapter.course) {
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
        Level: "${chapter.course.level || "Beginner"}"
        
        Write a comprehensive lesson. 
        - Use Markdown (## Headings, **Bold**).
        - Keep it engaging and clear.
      `,
      onFinish: async ({ text }) => {
        const videoId = (await videoPromise) as string | null;

        await db
          .update(chapters)
          .set({
            content: text,
            videoId: videoId,
            status: "completed",
          })
          .where(eq(chapters.id, chapterId));
      },
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("GENERATION ERROR:", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
