import React, { useEffect } from "react";
import Login from "./template/login.jsx";
import Home from "./template/home.jsx";
import Signup from "./template/signup.jsx";
import Contact from "./template/contact.jsx";
import Blogs from "./template/blogs.jsx";
import BlogDetail from "./template/blogDetail.jsx";
import CreateBlog from "./template/createBlog.jsx";
import ProtectedRoute from "./template/ProtectedRoute.jsx";
import { Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess, logoutSuccess } from "./redux/authSlice";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  const dispatch = useDispatch();

  // On load, verify the httpOnly cookie is still valid and sync redux with the server
  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch("/api/auth/me", { credentials: "include" });
        const data = await res.json();
        if (res.ok && data.success) {
          dispatch(loginSuccess(data.user));
        } else {
          dispatch(logoutSuccess());
        }
      } catch (err) {
        // backend unreachable - leave persisted state as-is
      }
    };
    checkSession();
  }, [dispatch]);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/create" element={<ProtectedRoute><CreateBlog /></ProtectedRoute>} />
        <Route path="/blogs/:id" element={<BlogDetail />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={2500} />
    </>
  );
};

export default App;
