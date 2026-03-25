import { create } from "zustand";

import type {
  ExperienceLevel,
  LearningMode,
  PreferredStyle,
  WeeklyCommitment,
} from "@/lib/course-schemas";

type CreateCourseState = {
  topic: string;
  goal: string;
  experienceLevel: ExperienceLevel;
  preferredStyle: PreferredStyle;
  weeklyCommitment: WeeklyCommitment;
  learningMode: LearningMode;
  isSubmitting: boolean;
  setField: <K extends keyof Omit<CreateCourseState, "setField" | "reset">>(
    key: K,
    value: CreateCourseState[K]
  ) => void;
  reset: () => void;
};

const initialState = {
  topic: "",
  goal: "",
  experienceLevel: "beginner" as ExperienceLevel,
  preferredStyle: "balanced" as PreferredStyle,
  weeklyCommitment: "steady" as WeeklyCommitment,
  learningMode: "standard" as LearningMode,
  isSubmitting: false,
};

export const useCreateCourseStore = create<CreateCourseState>((set) => ({
  ...initialState,
  setField: (key, value) => set({ [key]: value } as Partial<CreateCourseState>),
  reset: () => set(initialState),
}));
