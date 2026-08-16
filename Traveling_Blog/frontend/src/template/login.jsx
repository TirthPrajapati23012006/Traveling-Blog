import React, { useState, useEffect } from "react";
import "../CSS/Login.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./navbar.jsx";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginSuccess } from "../redux/authSlice";
import { toast } from "react-toastify";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoggedIn } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isLoggedIn) {
      navigate("/", { replace: true });
    }
  }, [isLoggedIn, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.message || "Login failed.");
        setLoading(false);
        return;
      }
      dispatch(loginSuccess(data.user));
      toast.success(`Welcome back, ${data.user.name.split(" ")[0]}!`);
      const redirectTo = location.state?.from || "/";
      navigate(redirectTo, { replace: true });
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div>
      <Navbar />

      <section className="login-hero">
        <div className="login-card animate-fade-in">
          <div className="auth-header">
            <div className="auth-header-icon">
              <i className="bi bi-box-arrow-in-right"></i>
            </div>
            <h2 className="auth-title">Welcome Back</h2>
            <p className="auth-subtitle">Sign in to continue your travel journey</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="input-group-custom">
              <input
                type="email"
                className="form-control"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <i className="bi bi-envelope input-icon"></i>
            </div>

            <div className="input-group-custom">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <i className="bi bi-lock input-icon"></i>
            </div>

            <div className="mb-4">
              <button type="submit" className="btn-auth-submit" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In <i className="bi bi-arrow-right"></i>
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="text-center pt-2 border-top">
            <p className="text-muted small mb-0">
              Don't have an account?{" "}
              <Link to="/signup" className="text-primary fw-bold">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Login;
