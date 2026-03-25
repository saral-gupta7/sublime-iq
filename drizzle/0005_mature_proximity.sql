ALTER TABLE "courses"
ADD COLUMN "goal" text,
ADD COLUMN "experienceLevel" text DEFAULT 'beginner',
ADD COLUMN "preferredStyle" text DEFAULT 'balanced',
ADD COLUMN "weeklyCommitment" text DEFAULT 'steady',
ADD COLUMN "learningMode" text DEFAULT 'standard',
ADD COLUMN "finalProject" text;

ALTER TABLE "chapters"
ADD COLUMN "outcomesJson" text,
ADD COLUMN "citationsJson" text,
ADD COLUMN "quizJson" text,
ADD COLUMN "remediation" text,
ADD COLUMN "masteryScore" integer,
ADD COLUMN "projectTask" text,
ADD COLUMN "deliverable" text;
