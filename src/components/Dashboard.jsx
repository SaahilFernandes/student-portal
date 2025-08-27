import React from "react";
import { useNavigate ,Outlet} from "react-router-dom";

export const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome to the Student Management System 🚀</p>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <button onClick={() => navigate("/dashboard/students")}>View All Students</button>
        <button onClick={() => navigate("/dashboard/profile")}>My Profile</button>
        <Outlet /> {/* This renders the nested route components */}
        

      </div>
    </div>
  );
};
