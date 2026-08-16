import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../CSS/Blog.css";
import Navbar from "./navbar.jsx";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user, isLoggedIn } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(`/api/blogs/${id}`);
        const data = await res.json();
        if (data.success) setBlog(data.blog);
        else setError(data.message || "Blog story not found.");
      } catch (err) {
        setError("Could not reach the server.");
      }
      setLoading(false);
    };
    fetchBlog();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this blog story? This action cannot be undone.")) return;
    try {
      const res = await fetch(`/api/blogs/${id}`, { method: "DELETE", credentials: "include" });
      const data = await res.json();
      if (data.success) {
        toast.success("Blog deleted successfully.");
        navigate("/blogs");
      } else {
        toast.error(data.message || "Could not delete blog.");
      }
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const isOwner = isLoggedIn && blog && user && (blog.author === user._id || blog.author === user.id);

  return (
    <div className="bg-slate-50 min-vh-100">
      <Navbar />

      <section className="py-5">
        <div className="container" style={{ maxWidth: "860px" }}>
          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-teal" role="status" style={{ color: "var(--primary)" }}></div>
              <p className="text-muted mt-3">Loading story...</p>
            </div>
          )}

          {error && (
            <div className="text-center py-5">
              <div className="alert alert-danger d-inline-block px-4">{error}</div>
              <div>
                <Link to="/blogs" className="btn-brand mt-3">
                  <i className="bi bi-arrow-left me-1"></i> Back to all stories
                </Link>
              </div>
            </div>
          )}

          {blog && (
            <article className="glass-form-card animate-fade-in p-4 p-md-5">
              <div className="mb-4">
                <Link to="/blogs" className="btn-brand-outline btn-sm mb-3">
                  <i className="bi bi-arrow-left me-1"></i> All Stories
                </Link>
                <span className="badge-pill-accent ms-2">Travelogue</span>

                <h1 className="display-6 fw-bold text-dark mt-2 mb-3">{blog.title}</h1>

                <div className="d-flex flex-wrap align-items-center gap-3 py-2 border-top border-bottom">
                  <div className="author-chip">
                    <span className="author-avatar-sm">
                      {blog.authorName ? blog.authorName.charAt(0).toUpperCase() : "T"}
                    </span>
                    <span className="fw-bold">{blog.authorName}</span>
                  </div>
                  <span className="text-muted">•</span>
                  <span className="text-muted small">
                    <i className="bi bi-calendar3 me-1"></i>
                    {new Date(blog.createdAt).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                  <span className="text-muted">•</span>
                  <span className="text-muted small">
                    <i className="bi bi-clock me-1"></i>
                    {Math.max(1, Math.ceil(blog.content.split(" ").length / 200))} min read
                  </span>
                </div>
              </div>

              {blog.image && (
                <div className="mb-4 overflow-hidden rounded-4 shadow-sm" style={{ maxHeight: "420px" }}>
                  <img src={blog.image} alt={blog.title} className="w-100 h-100 object-fit-cover" />
                </div>
              )}

              <div
                className="blog-detail-content text-slate-800"
                style={{ fontSize: "1.1rem", lineHeight: "1.85", whiteSpace: "pre-wrap" }}
              >
                {blog.content}
              </div>

              {isOwner && (
                <div className="pt-4 mt-5 border-top d-flex justify-content-between align-items-center">
                  <span className="small text-muted">You published this story.</span>
                  <button className="btn btn-outline-danger rounded-pill px-4 btn-sm" onClick={handleDelete}>
                    <i className="bi bi-trash me-1"></i> Delete Story
                  </button>
                </div>
              )}
            </article>
          )}
        </div>
      </section>
    </div>
  );
}

export default BlogDetail;
