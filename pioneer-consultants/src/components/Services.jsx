import React from "react";
import {
  ClipboardCheck,
  ShieldCheck,
  SearchCheck,
  FileCheck,
  Building2,
  ClipboardList,
} from "lucide-react";

import "./Services.css";

const services = [
  {
    icon: <ClipboardCheck />,
    title: "Quality Audits",
    description:
      "Systematic, independent audits of construction quality at every stage — materials, workmanship, and compliance with specifications.",
  },
  {
    icon: <ShieldCheck />,
    title: "Safety Management",
    description:
      "On-site safety assessments, hazard identification, and safety management plans that protect workers and reduce liability.",
  },
  {
    icon: <SearchCheck />,
    title: "Third-Party Inspections",
    description:
      "Unbiased structural and quality inspections by certified professionals, giving developers and buyers independent assurance.",
  },
  {
    icon: <FileCheck />,
    title: "Compliance Monitoring",
    description:
      "Continuous monitoring against IS codes, NBC guidelines, and project specifications to ensure regulatory compliance throughout.",
  },
  {
    icon: <Building2 />,
    title: "Structural Assessments",
    description:
      "Detailed evaluation of structural integrity, load-bearing elements, and construction methodology against approved drawings.",
  },
  {
    icon: <ClipboardList />,
    title: "Project Quality Plans",
    description:
      "Development and implementation of comprehensive quality management plans tailored to your project's scope and requirements.",
  },
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-container">

        {/* Section Heading */}
        <div className="services-header">
          <div className="services-heading">
            <span className="section-label">WHAT WE DO</span>

            <h2>
              Comprehensive Quality
              <br />
              &amp; Safety Services
            </h2>
          </div>

          <div className="services-intro">
            <p>
              We provide independent quality and safety management
              solutions that help construction projects meet the highest
              standards of performance, compliance, and reliability.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <a href="#contact" className="service-link">
                Learn More <span>→</span>
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;