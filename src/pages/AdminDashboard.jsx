import React from "react";
import { removeCurrentUser, getCurrentUser } from "../services/authentications";
import { useNavigate } from "react-router-dom";
import "../pages/Page.css";

 let AdminDashboard=()=> {

  const navigate = useNavigate();
  const admin = getCurrentUser();

  const handleLogout = () => {
    removeCurrentUser();
    navigate("/login");
  };

  return (
    <div className="page-container">
      <div className="page-card" style={{ maxWidth: "700px", width: "100%" }}>
        <h2>Admin Dashboard</h2>
        <p>Welcome, <b>{admin?.fullName}</b></p>

        <div style={{ marginTop: "20px" }}>
          <button 
             className="primary-btn"
             onClick={() => navigate("/admin/products")}>
             Manage Products
            </button>

          <button 
            className="secondary-btn"
            onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
export default AdminDashboard;