import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import UserRegistrationPage from "./pages/UserRegistrationPage";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import "./pages/Page.css"
import AdminDashboard from "./pages/AdminDashboard";
import AdminRoute from "./pages/AdminRoute";
import ManageProducts from "./pages/ManageProducts";



let App = () => {
  return <>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<UserRegistrationPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/admin-dashboard"  element={ <AdminRoute> <AdminDashboard /></AdminRoute>}/>
        <Route path="/admin/products" element={ <AdminRoute> <ManageProducts/> </AdminRoute> }/>
        

      </Routes>
    </BrowserRouter>
  </>
}

export default App;
