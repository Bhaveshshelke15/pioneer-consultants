import React from "react";
import { ArrowUpRight, Building2 } from "lucide-react";
import "./Projects.css";

const projects = [
  {
    category: "COMMERCIAL CONSTRUCTION",
    title: "Commercial Building Development",
    location: "Pune, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900",
  },
  {
    category: "INFRASTRUCTURE",
    title: "Infrastructure Quality Management",
    location: "Maharashtra, India",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=900",
  },
  {
    category: "INDUSTRIAL PROJECTS",
    title: "Industrial Facility Inspection",
    location: "India",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=900",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <div className="projects-header">
          <div>
            <span className="projects-label">OUR WORK</span>
            <h2>
              Projects Built on
              <br />
              Quality & Trust
            </h2>
          </div>

          <div className="projects-intro">
            <p>
              Every project reflects our commitment to quality,
              safety, and professional excellence. We help ensure
              construction work meets the standards it deserves.
            </p>
          </div>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />

                <div className="project-overlay">
                  <span className="project-icon">
                    <ArrowUpRight />
                  </span>
                </div>
              </div>

              <div className="project-content">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>
                  <Building2 size={16} />
                  {project.location}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-bottom">
          <p>
            Quality is not just our responsibility. It is our
            commitment to every project.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Projects;