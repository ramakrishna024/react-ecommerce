import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../pages/page.css"
import { getUsers, saveUsers, setCurrentUser } from "../services/authentications";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    let users = getUsers();

    // Check if email already exists
    if(users.some(u => u.email === formData.email)){
      alert("Email already registered! Please login.");
      return;
    }

    const newUser = { ...formData, role: "user" };
    users.push(newUser);
    saveUsers(users);

    // Automatically log in the user
    setCurrentUser(newUser);

    alert("Registration Successful ✅ You are now logged in!");

    // Redirect to home page
    navigate("/");
  };

  return (
    <div className="page-container">
      <div className="page-card">
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit} className="page-form">
          <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name" required />
          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
          <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Password" required />
          <button type="submit">Sign Up</button>
        </form>
        <p>
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
        <div>
          <Link to="/">⬅ Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
