import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../services/authentications";


let AdminRoute=({ children })=> {
  const user = getCurrentUser();
  
  if (!user || user.role !== "admin") {
    alert("Access Denied! Admin only.");
    return <Navigate to="/login" />;
  }

  return children;
}
export default AdminRoute;