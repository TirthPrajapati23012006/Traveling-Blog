import React from "react"
import "./Landing.css" // (Optional if you add custom styles)

const Landing = () => {
  return (
    <div>
      {/* HERO SECTION */}
      <section
        className="vh-100 text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: "url('/path/to/hero-image.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="text-center">
          <h5 className="text-uppercase">A new way to travel</h5>
          <h1 className="display-4 fw-bold">
            Unforgettable travel experiences <br /> with a <em>positive</em> impact
          </h1>
        </div>
      </section>

      {/* WHY SECTION */}
      <section className="bg-dark text-white py-5">
        <div className="container text-center">
          <h2>Why Niarra</h2>
          <div className="row mt-4">
            <div className="col-md-6">
              <img src="/path/to/why1.jpg" className="img-fluid rounded mb-3" alt="Why 1" />
              <p>Our conscious approach to travel supports local communities and environments.</p>
            </div>
            <div className="col-md-6">
              <img src="/path/to/why2.jpg" className="img-fluid rounded mb-3" alt="Why 2" />
              <p>Travel with purpose, authenticity and impact.</p>
            </div>
          </div>
        </div>
      </section>

      {/* GET INSPIRED */}
      <section className="bg-light py-5">
        <div className="container text-center">
          <h2>Get Inspired</h2>
          <div className="row mt-4">
            <div className="col-md-6">
              <img src="/path/to/inspire1.jpg" className="img-fluid rounded" alt="Inspiration 1" />
              <p className="mt-2">Wildlife Wonders</p>
            </div>
            <div className="col-md-6">
              <img src="/path/to/inspire2.jpg" className="img-fluid rounded" alt="Inspiration 2" />
              <p className="mt-2">Cultural Encounters</p>
            </div>
          </div>
        </div>
      </section>

      {/* AFRICA MAP SECTION */}
      <section className="text-center py-5">
        <div className="container">
          <h2 className="mb-4">Explore Africa</h2>
          <img src="/path/to/africa-map.jpg" className="img-fluid" alt="Africa Map" />
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="bg-light py-5">
        <div className="container text-center">
          <h2>Travel Your Style</h2>
          <div className="row mt-4">
            {["Kenya", "Zanzibar", "South Africa"].map((place, idx) => (
              <div className="col-md-4" key={idx}>
                <img src={`/path/to/destination${idx + 1}.jpg`} className="img-fluid rounded" alt={place} />
                <p className="mt-2">{place}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSPIRING STORIES */}
      <section className="py-5">
        <div className="container text-center">
          <h2>Inspiring Stories</h2>
          <div className="row mt-4">
            <div className="col-md-6">
              <img src="/path/to/story1.jpg" className="img-fluid rounded" alt="Story 1" />
              <p>How to support a responsible tour operator</p>
            </div>
            <div className="col-md-6">
              <img src="/path/to/story2.jpg" className="img-fluid rounded" alt="Story 2" />
              <p>Why the travel industry needs better transparency</p>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SUBSCRIPTION */}
      <section
        className="py-5 text-white text-center"
        style={{
          backgroundImage: "url('/path/to/mountain.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container">
          <h2>Receive inspiration in your inbox</h2>
          <form className="d-flex justify-content-center mt-4">
            <input
              type="email"
              className="form-control w-50 me-2"
              placeholder="Enter your email"
            />
            <button className="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-dark text-white py-4">
        <div className="container text-center">
          <p>&copy; {new Date().getFullYear()} Niarra Travel. All rights reserved.</p>
          <p className="small">Designed for modern explorers | Powered by React & Bootstrap</p>
        </div>
      </footer>
    </div>
  )
}

export default Landing
