import React from "react";

import { courses } from "../data";
import CourseCard from "./CourseCard";

export default function CourseList() {
  return (
    <>
      <h2>Popular Courses</h2>
      <div className="course-grid">
        {courses.map(c => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
    </>
  );
}
