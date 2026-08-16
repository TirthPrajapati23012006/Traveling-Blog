import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../CSS/Home.css";
import Navbar from "./navbar.jsx";
import meghalayaImg from "../images/meghalaya.jpg";
import mountainImg from "../images/mountain.jpg";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [emailInput, setEmailInput] = useState("");

  useEffect(() => {
    const fetchRecentBlogs = async () => {
      try {
        const res = await fetch("/api/blogs");
        const data = await res.json();
        if (data.success && data.blogs) {
          setBlogs(data.blogs.slice(0, 3)); // show top 3 recent blogs
        }
      } catch (err) {
        // silent fallback to default previews
      }
    };
    fetchRecentBlogs();
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!emailInput) return;
    toast.success("Thank you for subscribing to Wanderlog insights! ✈️");
    setEmailInput("");
  };

  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay-glow"></div>
        <div className="container position-relative">
          <div className="row align-items-center">
            <div className="col-lg-8 col-xl-7">
              <div className="badge-pill-accent mb-3 animate-fade-in">
                <i className="bi bi-compass"></i> Discover Unforgettable Journeys
              </div>
              <h1 className="hero-title animate-fade-in">
                Travel Deeper, Share Authentically, Inspire the World
              </h1>
              <p className="hero-subtitle animate-fade-in">
                Join a passionate community of global wanderers. Explore hidden destinations, read real travel diaries, and document your own journeys.
              </p>
              <div className="d-flex flex-wrap gap-3 animate-fade-in">
                <Link to="/blogs" className="btn-brand">
                  Explore Travel Stories <i className="bi bi-arrow-right"></i>
                </Link>
                <Link to="/blogs/create" className="btn-ghost-light">
                  <i className="bi bi-pencil-square"></i> Share Your Story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="stats-banner">
        <div className="container">
          <div className="stats-card">
            <div className="row g-4">
              <div className="col-6 col-md-3">
                <div className="stat-item">
                  <div className="stat-number">10K+</div>
                  <div className="stat-label">Active Travelers</div>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="stat-item">
                  <div className="stat-number">500+</div>
                  <div className="stat-label">Verified Stories</div>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="stat-item">
                  <div className="stat-number">45+</div>
                  <div className="stat-label">Countries Featured</div>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="stat-item">
                  <div className="stat-number">4.9★</div>
                  <div className="stat-label">Community Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Section */}
      <section className="py-5 mt-4">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge-pill-primary mb-2">Why Wanderlog</span>
            <h2 className="section-title">Designed for Mindful Explorers</h2>
            <p className="section-subtitle">
              We connect curious travelers with authentic local experiences that enrich communities, protect nature, and leave lasting memories.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="feature-card">
                <div className="feature-icon-wrapper">
                  <i className="bi bi-tree"></i>
                </div>
                <h5 className="fw-bold mb-2">Sustainable Tourism</h5>
                <p className="text-muted small mb-0">
                  Focusing on eco-friendly travel practices and giving back to indigenous local communities.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="feature-card">
                <div className="feature-icon-wrapper">
                  <i className="bi bi-geo-alt"></i>
                </div>
                <h5 className="fw-bold mb-2">Curated Spots</h5>
                <p className="text-muted small mb-0">
                  Discover off-the-beaten-path destinations away from crowded tourist traps.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="feature-card">
                <div className="feature-icon-wrapper">
                  <i className="bi bi-people"></i>
                </div>
                <h5 className="fw-bold mb-2">Real Community</h5>
                <p className="text-muted small mb-0">
                  Read authentic travel logs written by real travelers, with genuine recommendations.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="feature-card">
                <div className="feature-icon-wrapper">
                  <i className="bi bi-shield-check"></i>
                </div>
                <h5 className="fw-bold mb-2">Verified Authors</h5>
                <p className="text-muted small mb-0">
                  Trusted community reviews and verified member profiles to ensure reliable travel tips.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get Inspired Categories */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge-pill-accent mb-2">Curated Destinations</span>
            <h2 className="section-title">Get Inspired for Your Next Journey</h2>
            <p className="section-subtitle">
              From misty mountain peaks to vibrant culture hubs, find inspiration for every kind of wanderlust.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <div className="inspiration-card">
                <img src={mountainImg} alt="Mountain Treks" className="inspiration-card-img" />
                <div className="inspiration-card-overlay">
                  <span className="inspiration-tag">Highlands & Treks</span>
                  <h4 className="fw-bold mb-1">Majestic Mountain Expeditions</h4>
                  <p className="small text-white-50 mb-0">Conquer scenic peaks & high altitude trails</p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="inspiration-card">
                <img src={meghalayaImg} alt="Meghalaya Culture" className="inspiration-card-img" />
                <div className="inspiration-card-overlay">
                  <span className="inspiration-tag">Nature & Culture</span>
                  <h4 className="fw-bold mb-1">Misty Valleys of Meghalaya</h4>
                  <p className="small text-white-50 mb-0">Living root bridges & cascading waterfalls</p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="inspiration-card">
                <img src={mountainImg} alt="Coastal Escapes" className="inspiration-card-img" />
                <div className="inspiration-card-overlay">
                  <span className="inspiration-tag">Wild Safaris</span>
                  <h4 className="fw-bold mb-1">Wildlife & Jungle Safaris</h4>
                  <p className="small text-white-50 mb-0">Unspoiled national parks & biodiversity</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Community Stories */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-5">
            <div>
              <span className="badge-pill-primary mb-2">Community Journals</span>
              <h2 className="section-title mb-0">Recent Travel Stories</h2>
            </div>
            <Link to="/blogs" className="btn-brand-outline mt-3 mt-md-0">
              View All Blogs <i className="bi bi-arrow-right"></i>
            </Link>
          </div>

          <div className="row g-4">
            {blogs.length > 0 ? (
              blogs.map((blog) => (
                <div className="col-md-6 col-lg-4" key={blog._id}>
                  <Link to={`/blogs/${blog._id}`} className="text-decoration-none text-dark">
                    <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden card-hover-lift">
                      <div
                        style={{
                          height: "200px",
                          backgroundImage: blog.image ? `url(${blog.image})` : "linear-gradient(135deg, #0d9488, #0f172a)",
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      />
                      <div className="card-body p-4 d-flex flex-column">
                        <span className="badge-pill-primary mb-2 align-self-start">Travelogue</span>
                        <h5 className="fw-bold text-dark mb-2">{blog.title}</h5>
                        <p className="text-muted small flex-grow-1">
                          {blog.content.length > 100 ? blog.content.slice(0, 100) + "..." : blog.content}
                        </p>
                        <div className="pt-3 border-top d-flex justify-content-between align-items-center small text-muted">
                          <span><i className="bi bi-person-circle me-1"></i> {blog.authorName}</span>
                          <span><i className="bi bi-clock me-1"></i> Read Story →</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))
            ) : (
              // Fallback sample story cards if database is empty initially
              <>
                <div className="col-md-6 col-lg-4">
                  <Link to="/blogs" className="text-decoration-none text-dark">
                    <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden card-hover-lift">
                      <img src={meghalayaImg} alt="Story 1" style={{ height: "200px", objectFit: "cover" }} />
                      <div className="card-body p-4 d-flex flex-column">
                        <span className="badge-pill-primary mb-2 align-self-start">Guide</span>
                        <h5 className="fw-bold text-dark mb-2">Secrets of Cherrapunji Cascades</h5>
                        <p className="text-muted small flex-grow-1">
                          Exploring the wettest place on earth, pristine natural pools, and ancient suspension bridges.
                        </p>
                        <div className="pt-3 border-top d-flex justify-content-between align-items-center small text-muted">
                          <span><i className="bi bi-person-circle me-1"></i> Sarah Jenkins</span>
                          <span><i className="bi bi-clock me-1"></i> 4 min read</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>

                <div className="col-md-6 col-lg-4">
                  <Link to="/blogs" className="text-decoration-none text-dark">
                    <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden card-hover-lift">
                      <img src={mountainImg} alt="Story 2" style={{ height: "200px", objectFit: "cover" }} />
                      <div className="card-body p-4 d-flex flex-column">
                        <span className="badge-pill-accent mb-2 align-self-start">Trek</span>
                        <h5 className="fw-bold text-dark mb-2">Solo Summit Across the Ridge</h5>
                        <p className="text-muted small flex-grow-1">
                          Essential tips for solo backpackers navigating high altitude alpine weather conditions safely.
                        </p>
                        <div className="pt-3 border-top d-flex justify-content-between align-items-center small text-muted">
                          <span><i className="bi bi-person-circle me-1"></i> Alex Rivera</span>
                          <span><i className="bi bi-clock me-1"></i> 6 min read</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>

                <div className="col-md-6 col-lg-4">
                  <Link to="/blogs" className="text-decoration-none text-dark">
                    <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden card-hover-lift">
                      <img src={meghalayaImg} alt="Story 3" style={{ height: "200px", objectFit: "cover" }} />
                      <div className="card-body p-4 d-flex flex-column">
                        <span className="badge-pill-primary mb-2 align-self-start">Culture</span>
                        <h5 className="fw-bold text-dark mb-2">Homestays & Local Flavors</h5>
                        <p className="text-muted small flex-grow-1">
                          How staying with indigenous families transforms your understanding of regional hospitality.
                        </p>
                        <div className="pt-3 border-top d-flex justify-content-between align-items-center small text-muted">
                          <span><i className="bi bi-person-circle me-1"></i> Maya Lin</span>
                          <span><i className="bi bi-clock me-1"></i> 5 min read</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription Banner */}
      <section className="py-5">
        <div className="container">
          <div className="subscribe-banner">
            <div className="subscribe-glow"></div>
            <div className="row justify-content-center text-center position-relative">
              <div className="col-lg-8">
                <span className="badge-pill-accent mb-3">Stay Inspired</span>
                <h2 className="display-6 fw-bold mb-3">Weekly Wanderlust Delivered to Your Inbox</h2>
                <p className="text-white-50 mb-4 fs-6">
                  Subscribe for weekly handpicked travel guides, community highlights, and eco-travel tips. No spam, ever.
                </p>

                <form onSubmit={handleSubscribe} className="row g-2 justify-content-center">
                  <div className="col-md-8 col-lg-7">
                    <input
                      type="email"
                      className="form-control form-control-lg rounded-pill border-0 px-4"
                      placeholder="Enter your email address..."
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-auto">
                    <button type="submit" className="btn-accent btn-lg w-100">
                      Subscribe Now <i className="bi bi-send"></i>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="modern-footer">
        <div className="container">
          <div className="row g-4 mb-5">
            <div className="col-lg-4">
              <div className="d-flex align-items-center gap-2 mb-3">
                <div className="brand-logo-icon">🌍</div>
                <h4 className="footer-heading mb-0 fs-4">Wanderlog</h4>
              </div>
              <p className="text-slate-400 small mb-4">
                Inspiring positive impact travel through community-led stories, local guides, and authentic wanderlust.
              </p>
              <div>
                <a href="#" className="social-icon-btn"><i className="bi bi-twitter-x"></i></a>
                <a href="#" className="social-icon-btn"><i className="bi bi-instagram"></i></a>
                <a href="#" className="social-icon-btn"><i className="bi bi-facebook"></i></a>
                <a href="#" className="social-icon-btn"><i className="bi bi-youtube"></i></a>
              </div>
            </div>

            <div className="col-6 col-lg-2 ms-lg-auto">
              <h5 className="footer-heading">Explore</h5>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/blogs">All Stories</Link></li>
                <li><Link to="/blogs/create">Write a Blog</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            <div className="col-6 col-lg-2">
              <h5 className="footer-heading">Community</h5>
              <ul className="footer-links">
                <li><a href="#">About Us</a></li>
                <li><a href="#">Guidelines</a></li>
                <li><a href="#">Eco Travel Initiative</a></li>
                <li><a href="#">FAQ</a></li>
              </ul>
            </div>

            <div className="col-lg-3">
              <h5 className="footer-heading">Get in Touch</h5>
              <p className="small mb-2"><i className="bi bi-envelope me-2"></i> hello@wanderlog.com</p>
              <p className="small mb-2"><i className="bi bi-telephone me-2"></i> +1 (800) 555-WANDER</p>
              <p className="small"><i className="bi bi-geo-alt me-2"></i> San Francisco, CA & Global</p>
            </div>
          </div>

          <div className="pt-4 border-top border-secondary text-center small text-slate-500">
            <p className="mb-0">&copy; {new Date().getFullYear()} Wanderlog. All rights reserved. Crafted with care for global explorers.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
