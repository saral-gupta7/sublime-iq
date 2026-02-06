"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

import { useParams } from "next/navigation";

import axios from "axios";
import { motion } from "motion/react";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";

import CourseBar from "@/components/CourseBar";

type Lesson = {
  id: string;
  title: string;
  summary: string;
  youtubeUrl: string;
  articleContent: string;
};

const CoursePage = () => {
  const { id } = useParams();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selectedLessonKey, setSelectedLessonKey] = useState("lesson-0");
  const [courseTitle, setCourseTitle] = useState("");

  useEffect(() => {
    const fetchCourse = async () => {
      const res = await axios.get(`/api/getCourseById?id=${id}`);
      const course = res.data;

      const formattedLessons = course.lessons.map((lesson: Lesson) => ({
        ...lesson,
      }));

      setLessons(formattedLessons);
      setCourseTitle(course.topic);
    };

    fetchCourse();
  }, [id]);

  const selectedIndex = Number(selectedLessonKey?.split("-")[1]);

  return (
    <div className="flex min-h-screen bg-black text-white">
      <CourseBar
        lessons={lessons}
        selectedKey={selectedLessonKey}
        onSelect={setSelectedLessonKey}
        courseTitle={courseTitle}
      />

      <motion.div
        className="w-full"
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          ease: "easeOut",
          delay: 1,
        }}
      >
        <div className="mx-auto flex max-w-3xl flex-col bg-neutral-800 px-10">
          {/* {courseTitle} */}
        </div>
        {lessons[selectedIndex] && (
          <div className="mx-auto flex max-w-3xl flex-col gap-5 overflow-y-auto px-10 py-20">
            <h1 className="mb-4 flex flex-wrap text-lg font-bold md:text-3xl">
              {lessons[selectedIndex].title}
            </h1>
            <p className="md:text-md text-justify text-sm">
              {lessons[selectedIndex].summary}
            </p>
            {lessons[selectedIndex].youtubeUrl && (
              <iframe
                width="100%"
                height="315"
                src={lessons[selectedIndex].youtubeUrl.replace(
                  "watch?v=",
                  "embed/"
                )}
                className="mb-6 rounded-lg"
              />
            )}
            <div className="prose prose-sm md:prose-base prose-invert max-w-none text-justify">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw]}
              >
                {lessons[selectedIndex].articleContent}
              </ReactMarkdown>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default CoursePage;
