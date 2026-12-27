import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="tagline">CLEAN ENERGY. BRIGHT FUTURE.</p>

          <h1>
            Power Your Home <br />
            With <span>Solar Energy</span>
          </h1>

          <p>
            Discover smart solar solutions for your home
            and business. Save energy and build a greener future.
          </p>

          <div className="hero-buttons">
            <Link to="/products" className="primary-btn">
              Explore Products
            </Link>

            <Link to="/contact" className="secondary-btn">
              Get a Quote
            </Link>
          </div>
        </div>
      </section>

      <section className="stats">
        <div><h2>500+</h2><p>Happy Customers</p></div>
        <div><h2>1000+</h2><p>Solar Installations</p></div>
        <div><h2>10+</h2><p>Years Experience</p></div>
        <div><h2>24/7</h2><p>Customer Support</p></div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="tagline">WHAT WE OFFER</p>
          <h2>Our Solar Solutions</h2>
          <p>Reliable products for a sustainable tomorrow.</p>
        </div>

        <div className="card-grid">

          <div className="info-card">
            <div className="card-icon">☀️</div>
            <h3>Solar Panels</h3>
            <p>High-quality solar panels for homes and businesses.</p>
            <Link to="/products">Explore More →</Link>
          </div>

          <div className="info-card">
            <div className="card-icon">🔋</div>
            <h3>Solar Batteries</h3>
            <p>Store solar energy and use it when you need it.</p>
            <Link to="/products">Explore More →</Link>
          </div>

          <div className="info-card">
            <div className="card-icon">⚡</div>
            <h3>Solar Inverters</h3>
            <p>Efficient inverters for dependable power conversion.</p>
            <Link to="/products">Explore More →</Link>
          </div>

        </div>
      </section>

      <section className="home-about">
        <div>
          <p className="tagline">WHY CHOOSE US?</p>
          <h2>Make The Switch To Clean Energy</h2>
          <p>
            We provide quality solar products, expert installation
            and dependable customer support.
          </p>
          <Link to="/about" className="primary-btn">About Our Company</Link>
        </div>

        <img
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900"
          alt="Solar panels"
        />
      </section>

      <section className="cta">
        <h2>Ready To Go Solar?</h2>
        <p>Let's find the right solar solution for your property.</p>
        <Link to="/contact" className="primary-btn">Contact Our Team</Link>
      </section>
    </>
  );
}

export default Home;