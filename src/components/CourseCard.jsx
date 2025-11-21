import React from "react";

export default function CourseCard({ course }) {
  return (
    <div className="card">
      <div className="image">Image</div>
      <h3>{course.title}</h3>
      <p>{course.author}</p>
      <p>⭐ {course.rating} • {course.price}</p>
    </div>
  );
}
