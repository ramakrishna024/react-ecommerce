import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser, removeCurrentUser } from "../services/authentications";
import "../components/Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const handleLogout = () => {
    removeCurrentUser();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">MS TECH HIVE</h2>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        
        {currentUser && currentUser.role === "user" && (
          <>
            <li><Link to="/profile">Profile</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </>
        )}

        {!currentUser && (
          <>
            <li><Link to="/login">Sign In</Link></li>
            <li><Link to="/register">Sign Up</Link></li>
          </>
        )}

        {currentUser && currentUser.role === "admin" && (
          <>
            <li><Link to="/admin">Admin Dashboard</Link></li>
            <li>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </>
        )}

        <li><Link to="/about">About</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
