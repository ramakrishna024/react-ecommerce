import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../pages/Page.css";
import { getUsers, setCurrentUser } from "../services/authentications";

export default function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload

    const users = getUsers();
    const user = users.find(
      u => u.email === formData.email && u.password === formData.password
    );

    if (user) {
      setCurrentUser(user);

      if (user.role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/"); // normal user goes to home
      }
    } else {
      alert("Invalid Credentials ❌");
    }
  };

  return (
    <div className="page-container">
      <div className="page-card">
        <h2>Sign In</h2>
        <form onSubmit={handleSubmit} className="page-form">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            required
          />
          <button type="submit">Sign In</button>
        </form>
        <p>
          Don't have an account? <Link to="/register">Sign Up</Link>
        </p>
        <div>
          <Link to="/">⬅ Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
