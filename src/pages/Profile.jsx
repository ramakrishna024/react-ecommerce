import React, { useEffect, useState } from "react";
import { getCurrentUser, updateUser } from "../services/authentications";
import "../pages/Page.css";

const Profile = () => {
  const [user, setUser] = useState({ fullName: "", email: "", password: "" });

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) setUser(currentUser);
  }, []);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUser(user);
    alert("Profile updated successfully!");
  };

  return (
    <div className="page-container">
      <div className="page-card">
        <h2>My Profile</h2>
        <form onSubmit={handleSubmit} className="page-form">
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={user.fullName}
            onChange={handleChange}
            required
          />
          <label>Email (cannot be changed)</label>
          <input
            type="email"
            name="email"
            value={user.email}
            disabled
          />
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={user.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Update Profile</button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
