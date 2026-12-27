import React from "react";
import { Link } from "react-router-dom";

function Services() {
  return (
    <>
      <section className="page-banner">
        <h1>Our Services</h1>
        <p>Complete solar support from start to finish</p>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="tagline">WHAT WE DO</p>
          <h2>Professional Solar Services</h2>
        </div>

        <div className="card-grid">

          <div className="info-card">
            <div className="card-icon">🏠</div>
            <h3>Solar Installation</h3>
            <p>Professional rooftop solar system installation.</p>
          </div>

          <div className="info-card">
            <div className="card-icon">🔧</div>
            <h3>Maintenance</h3>
            <p>Regular solar system maintenance and inspection.</p>
          </div>

          <div className="info-card">
            <div className="card-icon">📋</div>
            <h3>Consultation</h3>
            <p>Get guidance to choose the right solar solution.</p>
          </div>

          <div className="info-card">
            <div className="card-icon">⚙️</div>
            <h3>System Inspection</h3>
            <p>Solar system performance and equipment checks.</p>
          </div>

        </div>
      </section>

      <section className="cta">
        <h2>Need Professional Solar Assistance?</h2>
        <p>Our team is ready to help you.</p>
        <Link to="/contact" className="primary-btn">Contact Us</Link>
      </section>
    </>
  );
}

export default Services;