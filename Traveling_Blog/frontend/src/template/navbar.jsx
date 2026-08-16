import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../CSS/Navbar.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutSuccess } from "../redux/authSlice";
import { toast } from "react-toastify";

const Navbar = () => {
  const { isLoggedIn, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => (location.pathname === path ? "active" : "");

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    } catch (err) {
      // clear local state even if backend call fails
    }
    dispatch(logoutSuccess());
    toast.success("Logged out successfully.");
    navigate("/");
  };

  const getFirstName = () => {
    if (!user?.name) return "Traveler";
    return user.name.split(" ")[0];
  };

  const getInitial = () => {
    if (!user?.name) return "T";
    return user.name.charAt(0).toUpperCase();
  };

  return (
    <nav className="navbar navbar-expand-lg brand-navbar sticky-top">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <div className="brand-logo-icon">🌍</div>
          <span className="brand-text">Wanderlog</span>
        </Link>
        <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/")}`} to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/blogs")}`} to="/blogs">Blogs</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/contact")}`} to="/contact">Contact</Link>
            </li>

            {isLoggedIn ? (
              <>
                <li className="nav-item ms-lg-3 my-2 my-lg-0">
                  <div className="user-profile-pill">
                    <div className="user-avatar-circle">{getInitial()}</div>
                    <span className="user-name-text">Hi, {getFirstName()}</span>
                  </div>
                </li>
                <li className="nav-item ms-lg-2">
                  <button className="btn btn-logout" onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right me-1"></i> Log Out
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item ms-lg-2">
                  <Link className={`nav-link ${isActive("/login")}`} to="/login">Login</Link>
                </li>
                <li className="nav-item ms-lg-2">
                  <Link className="btn btn-signup-nav" to="/signup">
                    Get Started <i className="bi bi-arrow-right ms-1"></i>
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
