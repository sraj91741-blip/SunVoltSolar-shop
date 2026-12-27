import React from "react";

function Projects() {
  const projects = [
    {
      name: "Residential Rooftop",
      location: "Chennai, Tamil Nadu",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=700"
    },
    {
      name: "Commercial Solar Project",
      location: "Coimbatore, Tamil Nadu",
      image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=700"
    },
    {
      name: "Industrial Solar Project",
      location: "Pondicherry",
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=700"
    }
  ];

  return (
    <>
      <section className="page-banner">
        <h1>Our Projects</h1>
        <p>Explore solar energy project examples</p>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="tagline">OUR WORK</p>
          <h2>Solar Projects</h2>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <img src={project.image} alt={project.name} />
              <div className="project-details">
                <h3>{project.name}</h3>
                <p>📍 {project.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Projects;