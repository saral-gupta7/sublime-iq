CREATE TABLE "chapters" (
	"id" text PRIMARY KEY NOT NULL,
	"courseId" text NOT NULL,
	"title" text NOT NULL,
	"order" integer NOT NULL,
	"content" jsonb NOT NULL,
	"summary" text,
	"youtubeQuery" text,
	"videoId" text,
	"status" text DEFAULT 'pending'
);
--> statement-breakpoint
ALTER TABLE "courses" ADD COLUMN "topic" text NOT NULL;--> statement-breakpoint
ALTER TABLE "courses" ADD COLUMN "level" text DEFAULT 'Beginner';--> statement-breakpoint
ALTER TABLE "courses" ADD COLUMN "language" text DEFAULT 'English';--> statement-breakpoint
ALTER TABLE "courses" ADD COLUMN "isPublished" boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE "courses" ADD COLUMN "createdAt" timestamp DEFAULT now();--> statement-breakpoint
ALTER TABLE "courses" ADD COLUMN "updatedAt" timestamp;--> statement-breakpoint
ALTER TABLE "chapters" ADD CONSTRAINT "chapters_courseId_courses_id_fk" FOREIGN KEY ("courseId") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "courses" DROP COLUMN "title";--> statement-breakpoint
ALTER TABLE "courses" DROP COLUMN "description";