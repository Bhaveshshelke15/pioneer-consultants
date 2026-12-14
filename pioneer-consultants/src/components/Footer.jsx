import React from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  ArrowUp,
  Globe,
} from "lucide-react";

import "./Footer.css";

function Footer() {
  const officeAddress =
    "Pioneer Consultants, Gurukrupa Bunglow, near Jagtap Dairy, Pimple Nilakh, Pune, Maharashtra 411027";

  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    officeAddress
  )}`;

  const email = "pioneerconsultants24@gmail.com";

  return (
    <footer className="footer-section">
      <div className="footer-container">

        {/* TOP FOOTER */}
        <div className="footer-top">

          {/* COMPANY INFO */}
          <div className="footer-company">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">P</span>

              <span>
                PIONEER
                <small>CONSULTANTS</small>
              </span>
            </Link>

            <p>
              Independent third-party quality and safety management
              services for construction projects. We help build confidence
              through quality, compliance, and professional excellence.
            </p>

            <div className="footer-socials">
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Find us on Google Maps"
              >
                <Globe />
              </a>

              <a href="#" aria-label="LinkedIn">
                <span>in</span>
              </a>

              <button
                type="button"
                aria-label="Back to top"
                onClick={() =>
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  })
                }
              >
                <ArrowUp />
              </button>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-links">
            <h3>Quick Links</h3>

            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Our Services</Link></li>
              <li><Link to="/projects">Our Projects</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* SERVICES */}
          <div className="footer-links">
            <h3>Our Services</h3>

            <ul>
              <li><Link to="/services">Quality Audits</Link></li>
              <li><Link to="/services">Safety Management</Link></li>
              <li><Link to="/services">Third-Party Inspections</Link></li>
              <li><Link to="/services">Compliance Monitoring</Link></li>
              <li><Link to="/services">Structural Assessments</Link></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="footer-contact">
            <h3>Contact Information</h3>

            {/* LOCATION */}
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-item"
              aria-label="Open office location in Google Maps"
            >
              <MapPin />
              <span>{officeAddress}</span>
            </a>

            {/* PHONE NUMBER 1 */}
            <a
              href="tel:+919890429921"
              className="footer-contact-item"
            >
              <Phone />
              <span>+91 98904 29921</span>
            </a>

            {/* PHONE NUMBER 2 */}
            <a
              href="tel:+917387004670"
              className="footer-contact-item"
            >
              <Phone />
              <span>+91 73870 04670</span>
            </a>

            {/* EMAIL */}
            <a
              href={`mailto:${email}?subject=${encodeURIComponent(
                "Business Enquiry - Pioneer Consultants"
              )}`}
              className="footer-contact-item"
            >
              <Mail />
              <span>{email}</span>
            </a>

            {/* GET A QUOTE */}
            <Link to="/contact" className="footer-quote-button">
              Get a Quote <ArrowUpRight size={17} />
            </Link>
          </div>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Pioneer Consultants.
            All Rights Reserved.
          </p>

          <div className="footer-bottom-links">
            <button
              type="button"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
            >
              Back to Top ↑
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;