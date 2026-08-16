import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../CSS/Blog.css";
import Navbar from "./navbar.jsx";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function CreateBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ title, content, image }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.message || "Could not publish blog.");
        setLoading(false);
        return;
      }
      toast.success("Blog published successfully! ✨");
      navigate(`/blogs/${data.blog._id}`);
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="bg-slate-50 min-vh-100">
      <Navbar />

      <section className="py-5">
        <div className="container" style={{ maxWidth: "760px" }}>
          <div className="glass-form-card animate-fade-in">
            <div className="text-center mb-4">
              <span className="badge-pill-accent mb-2">Publish Story</span>
              <h2 className="display-6 fw-bold">Share Your Travel Story</h2>
              <p className="text-muted">Document your trip details, insights, and recommendations for fellow wanderers.</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="form-label fw-semibold text-dark">Blog Title</label>
                <input
                  type="text"
                  className="form-control form-control-lg custom-input"
                  placeholder="e.g. Sunrise Trekking through the Misty Valleys of Meghalaya"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold text-dark">Cover Image URL (Optional)</label>
                <input
                  type="url"
                  className="form-control custom-input"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                />
                <div className="form-text text-muted">Paste a direct image link from Unsplash or web.</div>

                {image && (
                  <div className="mt-3">
                    <label className="form-label small text-muted">Live Cover Preview:</label>
                    <div className="image-preview-box">
                      <img src={image} alt="Preview" onError={(e) => (e.target.style.display = 'none')} />
                    </div>
                  </div>
                )}
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold text-dark">Your Story Content</label>
                <textarea
                  className="form-control custom-input"
                  rows="9"
                  placeholder="Write your story here... Describe the itinerary, food, accommodation, and personal highlights."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                ></textarea>
              </div>

              <div className="d-flex gap-3">
                <button type="button" className="btn-brand-outline" onClick={() => navigate("/blogs")}>
                  Cancel
                </button>
                <button type="submit" className="btn-brand flex-grow-1" disabled={loading}>
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Publishing...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-send me-1"></i> Publish Blog
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CreateBlog;
