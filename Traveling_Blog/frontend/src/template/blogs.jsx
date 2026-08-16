import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../CSS/Blog.css";
import Navbar from "./navbar.jsx";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function timeAgo(dateString) {
  const seconds = Math.floor((new Date() - new Date(dateString)) / 1000);
  const units = [
    ["yr", 31536000],
    ["mo", 2592000],
    ["day", 86400],
    ["hr", 3600],
    ["min", 60],
  ];
  for (const [name, secs] of units) {
    const value = Math.floor(seconds / secs);
    if (value >= 1) return `${value} ${name}${value > 1 ? "s" : ""} ago`;
  }
  return "just now";
}

function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const { isLoggedIn } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch("/api/blogs");
        const data = await res.json();
        if (data.success) setBlogs(data.blogs);
        else setError(data.message || "Could not load blogs.");
      } catch (err) {
        setError("Could not reach the server.");
      }
      setLoading(false);
    };
    fetchBlogs();
  }, []);

  const handleWriteBlog = () => {
    if (isLoggedIn) {
      navigate("/blogs/create");
    } else {
      navigate("/login", { state: { from: "/blogs/create" } });
    }
  };

  const filteredBlogs = blogs.filter(
    (b) =>
      b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.authorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Navbar />

      {/* Hero Banner */}
      <section className="blog-hero-section">
        <div className="blog-hero-glow"></div>
        <div className="container position-relative">
          <span className="badge-pill-accent mb-3">Community Travelogues</span>
          <h1 className="display-5 fw-bold mb-3">Stories from the Trail</h1>
          <p className="lead text-white-50 mb-4 mx-auto" style={{ maxWidth: "600px" }}>
            Real travel experiences, unfiltered insights, and destination guides shared by our community of wanderers.
          </p>

          <div className="d-flex flex-column flex-sm-row justify-content-center align-items-center gap-3 mb-4">
            <div className="search-input-box w-100">
              <i className="bi bi-search text-muted fs-5"></i>
              <input
                type="text"
                placeholder="Search stories by destination, title, or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  className="btn btn-sm btn-link text-muted p-0 me-2"
                  onClick={() => setSearchTerm("")}
                >
                  <i className="bi bi-x-circle-fill"></i>
                </button>
              )}
            </div>

            <button className="btn-accent text-nowrap" onClick={handleWriteBlog}>
              <i className="bi bi-pencil-square"></i> Write a Story
            </button>
          </div>

          {!isLoggedIn && (
            <p className="small text-white-50 mb-0">
              <i className="bi bi-info-circle me-1"></i> Sign in required to publish your own travel blog.
            </p>
          )}
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="py-5 bg-slate-50">
        <div className="container">
          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-teal" role="status" style={{ color: "var(--primary)" }}></div>
              <p className="text-muted mt-3">Fetching travel stories...</p>
            </div>
          )}

          {error && (
            <div className="text-center py-5">
              <div className="alert alert-danger d-inline-block px-4">{error}</div>
            </div>
          )}

          {!loading && !error && filteredBlogs.length === 0 && (
            <div className="text-center py-5 my-4">
              <div className="mb-3 fs-1 text-muted"><i className="bi bi-journal-x"></i></div>
              <h4 className="fw-bold">No stories found</h4>
              <p className="text-muted">
                {searchTerm ? `No results matching "${searchTerm}". Try another search term!` : "Be the first traveler to publish a story!"}
              </p>
              <button className="btn-brand mt-2" onClick={handleWriteBlog}>
                <i className="bi bi-plus-lg me-1"></i> Create First Story
              </button>
            </div>
          )}

          <div className="row g-4">
            {filteredBlogs.map((blog) => (
              <div className="col-md-6 col-lg-4" key={blog._id}>
                <Link to={`/blogs/${blog._id}`} className="text-decoration-none">
                  <div className="blog-card-item">
                    <div className="blog-card-img-wrap">
                      <div
                        className="blog-card-img"
                        style={{
                          backgroundImage: blog.image
                            ? `url(${blog.image})`
                            : "linear-gradient(135deg, #0d9488, #0f172a)",
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      />
                    </div>
                    <div className="blog-card-body-content">
                      <span className="badge-pill-primary mb-2 align-self-start">Experience</span>
                      <h5 className="blog-card-title">{blog.title}</h5>
                      <p className="blog-card-text">
                        {blog.content.length > 110 ? blog.content.slice(0, 110) + "..." : blog.content}
                      </p>

                      <div className="blog-card-footer-meta">
                        <div className="author-chip">
                          <span className="author-avatar-sm">
                            {blog.authorName ? blog.authorName.charAt(0).toUpperCase() : "T"}
                          </span>
                          <span>{blog.authorName}</span>
                        </div>
                        <span><i className="bi bi-clock me-1"></i> {timeAgo(blog.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-4 bg-slate-900 text-slate-400 text-center small border-top border-secondary">
        <div className="container">
          <p className="mb-0">&copy; {new Date().getFullYear()} Wanderlog. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Blogs;
