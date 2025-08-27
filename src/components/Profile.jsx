import React from "react";
import { useNavigate } from "react-router-dom"; 

export const Profile = ({ user }) => {
  if (!user) return <div>No user logged in</div>;
    const navigate = useNavigate();


  return (
    <div>
      <h2>Welcome {user.username}</h2>
      <p>Course: {user.course}</p>
    </div>

  );
};
