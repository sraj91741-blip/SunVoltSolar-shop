import React from "react";

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your enquiry has been submitted.");
    e.target.reset();
  };

  return (
    <>
      <section className="page-banner">
        <h1>Contact Us</h1>
        <p>Let's discuss your solar energy requirements</p>
      </section>

      <section className="contact-section">

        <div className="contact-info">
          <p className="tagline">GET IN TOUCH</p>
          <h2>We Are Here To Help You</h2>

          <p>📍 Chennai, Tamil Nadu, India</p>
          <p>📞 +91 95855 43210</p>
          <p>✉ info@sunvoltsolar.com</p>

          <p>
            Have questions about solar panels, batteries
            or installation? Send us an enquiry.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send An Enquiry</h2>

          <input type="text" placeholder="Your Name" required />

          <input type="email" placeholder="Your Email" required />

          <input type="tel" placeholder="Phone Number" required />

          <select required defaultValue="">
            <option value="" disabled>Select Service</option>
            <option>Solar Panels</option>
            <option>Solar Batteries</option>
            <option>Solar Inverters</option>
            <option>Installation</option>
            <option>Maintenance</option>
          </select>

          <textarea placeholder="Your Message" rows="5" required />

          <button type="submit" className="primary-btn">
            Submit Enquiry
          </button>
        </form>

      </section>
    </>
  );
}

export default Contact;