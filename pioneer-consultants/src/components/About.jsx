import React from "react";
import {
  ShieldCheck,
  Award,
  Target,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import "./About.css";

function About() {
  const features = [
    "Independent third-party quality assurance",
    "Strong focus on construction site safety",
    "Professional inspection and reporting",
    "Commitment to industry standards",
  ];

  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-grid">

          {/* LEFT SIDE - IMAGE */}
          <div className="about-image-wrapper">
            <div className="about-main-image">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1000"
                alt="Construction professionals reviewing project plans"
              />
            </div>

            <div className="about-experience-card">
              <ShieldCheck size={32} />
              <div>
                <strong>Quality First</strong>
                <span>Safety Always</span>
              </div>
            </div>

            <div className="about-image-accent"></div>
          </div>

          {/* RIGHT SIDE - CONTENT */}
          <div className="about-content">

            <span className="about-label">ABOUT PIONEER CONSULTANTS</span>

            <h2>
              Building Confidence Through
              <span> Quality & Safety</span>
            </h2>

            <p className="about-description">
              At Pioneer Consultants, we believe that quality and safety
              are the foundation of every successful construction project.
              We provide independent third-party quality and safety
              management services to help projects achieve their required
              standards.
            </p>

            <p className="about-description">
              Our approach focuses on careful inspections, effective
              monitoring, compliance, and practical solutions that support
              better project outcomes.
            </p>

            {/* FEATURES */}
            <div className="about-features">
              {features.map((feature, index) => (
                <div className="about-feature" key={index}>
                  <CheckCircle2 size={19} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* VALUES */}
            <div className="about-values">

              <div className="about-value">
                <div className="about-value-icon">
                  <Award />
                </div>
                <div>
                  <h4>Quality</h4>
                  <p>Excellence in every detail</p>
                </div>
              </div>

              <div className="about-value">
                <div className="about-value-icon">
                  <Target />
                </div>
                <div>
                  <h4>Integrity</h4>
                  <p>Independent and transparent</p>
                </div>
              </div>

            </div>

            <a href="#contact" className="about-button">
              Get In Touch <ArrowRight size={18} />
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;