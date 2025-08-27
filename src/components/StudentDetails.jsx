import React from "react";
import { useParams } from "react-router-dom";
import students from "../data/data.jsx";

export const StudentDetails = () => {
  const { id } = useParams();
  const student = students.find((s) => s.id.toString() === id);

  if (!student) return <div>Student not found</div>;

  return (
    <div>
      <h2>Name: {student.name}</h2>
      <p>Course: {student.course}</p>
    </div>
  );
};
