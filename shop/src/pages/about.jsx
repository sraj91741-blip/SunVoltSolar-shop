import React from "react";

function About() {
  return (
    <>
      <section className="page-banner">
        <h1>About Us</h1>
        <p>Learn more about SunVolt Solar</p>
      </section>

      <section className="home-about">
        <div>
          <p className="tagline">WHO WE ARE</p>
          <h2>Building A Sustainable Future</h2>

          <p>
            SunVolt Solar is a solar retail company dedicated
            to providing modern solar energy products and solutions.
          </p>

          <p>
            Our goal is to help homes and businesses explore
            renewable energy with quality products and professional support.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=900"
          alt="Renewable energy"
        />
      </section>

      <section className="section">
        <div className="card-grid">

          <div className="info-card">
            <div className="card-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>To make clean energy solutions more accessible.</p>
          </div>

          <div className="info-card">
            <div className="card-icon">🌍</div>
            <h3>Our Vision</h3>
            <p>To support a greener and more sustainable world.</p>
          </div>

          <div className="info-card">
            <div className="card-icon">🤝</div>
            <h3>Our Values</h3>
            <p>Quality, trust, innovation and customer satisfaction.</p>
          </div>

        </div>
      </section>
    </>
  );
}

export default About;