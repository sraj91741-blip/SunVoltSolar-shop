import React from "react";
import { Link } from "react-router-dom";

function Products() {

  const products = [
    {
      name: "Monocrystalline Solar Panel",
      category: "Solar Panel",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600",
      description: "Efficient solar panels for residential and commercial use."
    },
    {
      name: "Solar Battery",
      category: "Energy Storage",
      image: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=600",
      description: "Reliable energy storage for your solar system."
    },
    {
      name: "Solar Inverter",
      category: "Power System",
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600",
      description: "Smart inverter solutions for efficient energy conversion."
    },
    {
      name: "Solar Rooftop System",
      category: "Solar System",
      image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600",
      description: "Complete rooftop solar solutions for your property."
    }
  ];

  return (
    <>
      <section className="page-banner">
        <h1>Our Products</h1>
        <p>Discover our solar energy product collection</p>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="tagline">OUR COLLECTION</p>
          <h2>Quality Solar Products</h2>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <div className="product-card" key={index}>

              <img src={product.image} alt={product.name} />

              <div className="product-details">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>

                <Link to="/contact" className="product-btn">
                  Enquire Now →
                </Link>
              </div>

            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Products;