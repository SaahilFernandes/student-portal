import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import { Landing } from "./components/Landing";
import { Login } from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { Profile } from "./components/Profile";
import { Students } from "./components/Students";
import { StudentDetails } from "./components/StudentDetails";

export const AllPages = () => {
  const [user, setUser] = React.useState(null);

  // ProtectedRoute component
  function ProtectedRoute({ user, children }) {
    if (!user) {
      return <Navigate to="/login" replace />;
    }
    return children;
  }

  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<Landing />} />

      {/* Login Page */}
      <Route path="/login" element={<Login setUser={setUser} />} />

      {/* Dashboard + Nested Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute user={user}>
            <Dashboard user={user} setUser={setUser} />
          </ProtectedRoute>
        }
      >
        <Route path="profile" element={<Profile user={user} />} />
        <Route path="students" element={<Students />} 
          
        
        />

        <Route path="students/:id" element={<StudentDetails />} />
      </Route>
    </Routes>
  );
};
