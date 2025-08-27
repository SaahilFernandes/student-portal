import React from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import students from "../data/data.jsx";

export const Students = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const course = searchParams.get("course"); // e.g., "Science", "Arts", "Commerce"

  // Filter students by course if course param exists
  const filteredStudents = course
    ? students.filter((s) => s.course === course)
    : students;

  const handleClick = (id) => {
    navigate(`/dashboard/students/${id}`);
  };

  return (
    <div>
      <h2>Students List</h2>
      <div>
        <button onClick={() => setSearchParams({ course: "Science" })}>Science</button>
        <button onClick={() => setSearchParams({ course: "Arts" })}>Arts</button>
        <button onClick={() => setSearchParams({ course: "Commerce" })}>Commerce</button>
        <button onClick={() => setSearchParams({})}>All</button>
      </div>
      <ul>
        {filteredStudents.map((student) => (
          <li key={student.id} onClick={() => handleClick(student.id)}
           style={{ color: "blue", cursor: "pointer" }}>
            {student.name} - {student.course}
          </li>
        ))}
      </ul>
    </div>
  );
};