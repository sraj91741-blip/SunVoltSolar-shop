import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div>
          <h2>☀ SunVolt Solar</h2>
          <p>
            Powering a brighter future with clean,
            affordable and reliable solar energy.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/products">Products</Link>
          <Link to="/services">Services</Link>
        </div>

        <div>
          <h3>Our Services</h3>
          <p>Solar Installation</p>
          <p>Solar Maintenance</p>
          <p>Solar Consultation</p>
          <p>System Inspection</p>
        </div>

        <div>
          <h3>Contact</h3>
          <p>📍 Chennai, Tamil Nadu</p>
          <p>📞 +91 95855 43210</p>
          <p>✉ info@sunvoltsolar.com</p>
        </div>

      </div>

      <div className="copyright">
        <p>© 2026 SunVolt Solar. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;