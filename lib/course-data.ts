import type { chapters, courses } from "@/db/schema";
import type {
  ChapterArtifacts,
  CurriculumChapter,
  ExperienceLevel,
  LearningMode,
  PreferredStyle,
  QuizQuestion,
  WeeklyCommitment,
} from "@/lib/course-schemas";

type CourseRecord = typeof courses.$inferSelect;
type ChapterRecord = typeof chapters.$inferSelect;

const safeJsonParse = <T>(value: string | null | undefined, fallback: T): T => {
  if (!value) return fallback;

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
};

export type CourseProfile = {
  goal: string;
  experienceLevel: ExperienceLevel;
  preferredStyle: PreferredStyle;
  weeklyCommitment: WeeklyCommitment;
  learningMode: LearningMode;
  finalProject: string | null;
};

export type CourseChapterView = Omit<
  ChapterRecord,
  "outcomesJson" | "citationsJson" | "quizJson"
> & {
  outcomes: string[];
  quiz: QuizQuestion[];
};

export type CourseViewModel = Omit<CourseRecord, never> & {
  profile: CourseProfile;
  chapters: CourseChapterView[];
};

export const serializeChapterBlueprint = (chapter: CurriculumChapter) => ({
  title: chapter.title,
  summary: chapter.summary,
  outcomesJson: JSON.stringify(chapter.outcomes),
  projectTask: chapter.projectMilestone ?? null,
});

export const serializeChapterArtifacts = (artifacts: ChapterArtifacts) => ({
  quizJson: JSON.stringify(
    artifacts.quiz.map((question) => ({
      ...question,
      id: question.id ?? crypto.randomUUID(),
    }))
  ),
  projectTask: artifacts.projectTask ?? null,
  deliverable: artifacts.deliverable ?? null,
});

export const parseChapterRecord = (chapter: ChapterRecord): CourseChapterView => ({
  ...chapter,
  outcomes: safeJsonParse<string[]>(chapter.outcomesJson, []),
  quiz: safeJsonParse<QuizQuestion[]>(chapter.quizJson, []),
});

export const parseCourseRecord = (
  course: CourseRecord & { chapters: ChapterRecord[] }
): CourseViewModel => ({
  ...course,
  profile: {
    goal: course.goal ?? "",
    experienceLevel: (course.experienceLevel ?? "beginner") as ExperienceLevel,
    preferredStyle: (course.preferredStyle ?? "balanced") as PreferredStyle,
    weeklyCommitment: (course.weeklyCommitment ?? "steady") as WeeklyCommitment,
    learningMode: (course.learningMode ?? "standard") as LearningMode,
    finalProject: course.finalProject ?? null,
  },
  chapters: course.chapters.map(parseChapterRecord),
});
