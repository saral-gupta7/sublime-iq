"use client";

import { useTransition } from "react";

import { useRouter } from "next/navigation";

import { Loader2, Trash2 } from "lucide-react";

interface Props {
  courseId: string;
  topic: string;
}

export default function DeleteCourseButton({ courseId, topic }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Delete "${topic}"? This will remove the course and all of its chapters.`
    );

    if (!confirmed) return;

    try {
      const response = await fetch("/api/delete-course", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ courseId }),
      });

      if (!response.ok) {
        throw new Error("Failed to delete course");
      }

      startTransition(() => {
        router.refresh();
      });
    } catch (error) {
      console.error("Failed to delete course", error);
      window.alert("We could not delete this course right now.");
    }
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isPending}
      className="app-button-ghost h-10 w-10 rounded-xl p-0 text-white/72 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
      aria-label={`Delete ${topic}`}
      title="Delete course"
    >
      {isPending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Trash2 className="h-4 w-4" />
      )}
    </button>
  );
}
