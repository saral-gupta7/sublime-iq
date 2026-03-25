import { z } from "zod";

export const learningModeSchema = z.enum(["standard", "project"]);
export const experienceLevelSchema = z.enum([
  "beginner",
  "intermediate",
  "advanced",
]);
export const preferredStyleSchema = z.enum([
  "balanced",
  "visual",
  "reading",
  "hands-on",
]);
export const weeklyCommitmentSchema = z.enum(["light", "steady", "intensive"]);

export const createCourseInputSchema = z.object({
  topic: z.string().min(3).max(100),
  goal: z.string().min(10).max(240),
  experienceLevel: experienceLevelSchema,
  preferredStyle: preferredStyleSchema,
  weeklyCommitment: weeklyCommitmentSchema,
  learningMode: learningModeSchema,
});

export const curriculumChapterSchema = z.object({
  title: z.string(),
  summary: z.string(),
  outcomes: z.array(z.string()).min(2).max(4),
  projectMilestone: z.string().optional(),
});

export const courseBlueprintSchema = z.object({
  finalProject: z.string().optional(),
  chapters: z.array(curriculumChapterSchema).length(5),
});

export const quizQuestionSchema = z.object({
  id: z.string().optional(),
  question: z.string(),
  options: z.array(z.string()).length(4),
  correctAnswerIndex: z.number().int().min(0).max(3),
  explanation: z.string(),
  concept: z.string(),
});

export const chapterArtifactsSchema = z.object({
  quiz: z.array(quizQuestionSchema).min(3).max(4),
  projectTask: z.string().optional(),
  deliverable: z.string().optional(),
});

export const quizSubmissionSchema = z.object({
  chapterId: z.string(),
  answers: z.array(z.number().int().min(0).max(3)).min(1),
});

export type LearningMode = z.infer<typeof learningModeSchema>;
export type ExperienceLevel = z.infer<typeof experienceLevelSchema>;
export type PreferredStyle = z.infer<typeof preferredStyleSchema>;
export type WeeklyCommitment = z.infer<typeof weeklyCommitmentSchema>;
export type CreateCourseInput = z.infer<typeof createCourseInputSchema>;
export type CurriculumChapter = z.infer<typeof curriculumChapterSchema>;
export type CourseBlueprint = z.infer<typeof courseBlueprintSchema>;
export type QuizQuestion = z.infer<typeof quizQuestionSchema>;
export type ChapterArtifacts = z.infer<typeof chapterArtifactsSchema>;
