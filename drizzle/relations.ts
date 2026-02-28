import { relations } from "drizzle-orm/relations";
import { users, session, courses, chapters, account } from "./schema";

export const sessionRelations = relations(session, ({one}) => ({
	user: one(users, {
		fields: [session.userId],
		references: [users.id]
	}),
}));

export const usersRelations = relations(users, ({many}) => ({
	sessions: many(session),
	courses: many(courses),
	accounts: many(account),
}));

export const coursesRelations = relations(courses, ({one, many}) => ({
	user: one(users, {
		fields: [courses.userId],
		references: [users.id]
	}),
	chapters: many(chapters),
}));

export const chaptersRelations = relations(chapters, ({one}) => ({
	course: one(courses, {
		fields: [chapters.courseId],
		references: [courses.id]
	}),
}));

export const accountRelations = relations(account, ({one}) => ({
	user: one(users, {
		fields: [account.userId],
		references: [users.id]
	}),
}));