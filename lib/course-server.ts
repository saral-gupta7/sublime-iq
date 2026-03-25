import { eq } from "drizzle-orm";

import { db } from "@/db";
import { chapters, courses } from "@/db/schema";
import { redis } from "@/lib/redis";

export type CourseWithChapters = typeof courses.$inferSelect & {
  chapters: Array<typeof chapters.$inferSelect>;
};

export const getCourseWithChapters = async (courseId: string) => {
  const cacheKey = `course:${courseId}`;

  let course = (await redis.get<CourseWithChapters>(cacheKey)) ?? null;

  if (course && course.chapters?.some((chapter) => !chapter.content)) {
    const freshCourse = await db.query.courses.findFirst({
      where: eq(courses.id, courseId),
      with: {
        chapters: {
          orderBy: (chapterRecords, { asc }) => [asc(chapterRecords.order)],
        },
      },
    });

    if (freshCourse) {
      course = freshCourse;
      await redis.set(cacheKey, course, { ex: 60 * 60 });
    }
  }

  if (!course) {
    course =
      (await db.query.courses.findFirst({
        where: eq(courses.id, courseId),
        with: {
          chapters: {
            orderBy: (chapterRecords, { asc }) => [asc(chapterRecords.order)],
          },
        },
      })) ?? null;

    if (course) {
      await redis.set(cacheKey, course, { ex: 60 * 60 });
    }
  }

  return course;
};
