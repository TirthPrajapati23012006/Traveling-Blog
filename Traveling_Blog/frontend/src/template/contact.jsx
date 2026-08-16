import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./navbar.jsx";
import { toast } from "react-toastify";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success("Message sent successfully! We'll respond within 24 hours. 📩");
      setName("");
      setEmail("");
      setMessage("");
      setLoading(false);
    }, 600);
  };

  return (
    <div className="bg-slate-50 min-vh-100">
      <Navbar />

      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge-pill-primary mb-2">Get in Touch</span>
            <h1 className="display-6 fw-bold">We'd Love to Hear From You</h1>
            <p className="section-subtitle">
              Have questions about Wanderlog, partnership inquiries, or suggestions? Reach out to our global team.
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            {/* Contact Info Cards */}
            <div className="col-lg-4">
              <div className="d-flex flex-column gap-3">
                <div className="card border-0 shadow-sm rounded-4 p-4">
                  <div className="d-flex align-items-center gap-3">
                    <div className="feature-icon-wrapper mb-0" style={{ width: "48px", height: "48px", fontSize: "1.2rem" }}>
                      <i className="bi bi-envelope-fill"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">Email Us</h6>
                      <p className="text-muted small mb-0">contact@wanderlog.com</p>
                    </div>
                  </div>
                </div>

                <div className="card border-0 shadow-sm rounded-4 p-4">
                  <div className="d-flex align-items-center gap-3">
                    <div className="feature-icon-wrapper mb-0" style={{ width: "48px", height: "48px", fontSize: "1.2rem" }}>
                      <i className="bi bi-telephone-fill"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">Call Center</h6>
                      <p className="text-muted small mb-0">+1 (800) 555-WANDER</p>
                    </div>
                  </div>
                </div>

                <div className="card border-0 shadow-sm rounded-4 p-4">
                  <div className="d-flex align-items-center gap-3">
                    <div className="feature-icon-wrapper mb-0" style={{ width: "48px", height: "48px", fontSize: "1.2rem" }}>
                      <i className="bi bi-geo-alt-fill"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">Global HQ</h6>
                      <p className="text-muted small mb-0">123 Travel Way, San Francisco, CA</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-lg-7">
              <div className="card border-0 shadow-xl rounded-4 p-4 p-md-5 bg-white">
                <h3 className="fw-bold mb-4">Send Us a Message</h3>

                <form onSubmit={handleSubmit}>
                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <label htmlFor="name" className="form-label fw-semibold">Your Name</label>
                      <input
                        type="text"
                        className="form-control custom-input"
                        id="name"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="email" className="form-label fw-semibold">Your Email</label>
                      <input
                        type="email"
                        className="form-control custom-input"
                        id="email"
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="message" className="form-label fw-semibold">Your Message</label>
                    <textarea
                      className="form-control custom-input"
                      id="message"
                      rows="5"
                      placeholder="How can we help you?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-brand w-100 py-3" disabled={loading}>
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-send me-1"></i> Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-4 bg-slate-900 text-slate-400 text-center small border-top border-secondary mt-5">
        <div className="container">
          <p className="mb-0">&copy; {new Date().getFullYear()} Wanderlog. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Contact;
