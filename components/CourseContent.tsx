"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";

interface CoursesListProps {
  userId: string;
}
const CourseContent = ({ userId }: CoursesListProps) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["courses", userId],
    queryFn: async () => {
      const response = await axios.get("/api/get-all-courses");
      return response.data;
    },
  });
  return (
    <div className="flex flex-col items-center justify-center gap-5">
      {isLoading && <p>Fetching all courses</p>}
      {error && <p className="text-red-400">{error.message}</p>}
      <h1 className="text-3xl font-bold text-white">
        Total Courses: {data?.courseCount}
      </h1>

      {data?.userCourses?.map((course: any) => (
        <div key={course.id} className="text-white">
          <h2 className="text-lg font-bold">{course.title}</h2>
          <h2>{course.description}</h2>
        </div>
      ))}
    </div>
  );
};

export default CourseContent;
