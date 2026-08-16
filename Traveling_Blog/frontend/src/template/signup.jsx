import React, { useState, useEffect } from "react";
import "../CSS/Signup.css";
import "../CSS/Login.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./navbar.jsx";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginSuccess } from "../redux/authSlice";
import { toast } from "react-toastify";

function Signup() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoggedIn } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isLoggedIn) {
      navigate("/", { replace: true });
    }
  }, [isLoggedIn, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name: `${firstName} ${lastName}`.trim(), email, password })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.message || "Signup failed.");
        setLoading(false);
        return;
      }
      if (data.user) {
        dispatch(loginSuccess(data.user));
      }
      toast.success(`Welcome to Wanderlog, ${data.user?.name ? data.user.name.split(" ")[0] : firstName}!`);
      navigate("/", { replace: true });
    } catch (err) {
      toast.error("Signup failed. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div>
      <Navbar />

      <section className="signup-hero">
        <div className="signup-card animate-fade-in">
          <div className="auth-header">
            <div className="auth-header-icon">
              <i className="bi bi-person-plus"></i>
            </div>
            <h2 className="auth-title">Create Account</h2>
            <p className="auth-subtitle">Join thousands of passionate travelers worldwide</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="row g-2">
              <div className="col-md-6">
                <div className="input-group-custom">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                  <i className="bi bi-person input-icon"></i>
                </div>
              </div>
              <div className="col-md-6">
                <div className="input-group-custom">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Last Name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                  <i className="bi bi-person input-icon"></i>
                </div>
              </div>
            </div>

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

            <div className="input-group-custom">
              <input
                type="password"
                className="form-control"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <i className="bi bi-shield-lock input-icon"></i>
            </div>

            <div className="mb-4 form-check">
              <input type="checkbox" className="form-check-input" id="terms" required />
              <label className="form-check-label text-muted small" htmlFor="terms">
                I agree to the <a href="#" className="text-primary text-decoration-none">Terms of Service</a> & <a href="#" className="text-primary text-decoration-none">Privacy Policy</a>
              </label>
            </div>

            <div className="mb-4">
              <button type="submit" className="btn-auth-submit" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Creating Account...
                  </>
                ) : (
                  <>
                    Join Wanderlog <i className="bi bi-arrow-right"></i>
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="text-center pt-2 border-top">
            <p className="text-muted small mb-0">
              Already have an account?{" "}
              <Link to="/login" className="text-primary fw-bold">
                Log In
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Signup;
