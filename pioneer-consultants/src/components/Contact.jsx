import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react";

import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const recipientEmail = "pioneerconsultants24@gmail.com";

  const phoneNumbers = [
    {
      display: "+91 98904 29921",
      link: "tel:+919890429921",
    },
    {
      display: "+91 73870 04670",
      link: "tel:+917387004670",
    },
  ];

  const officeAddress =
    "Pioneer Consultants, Gurukrupa Bunglow, near Jagtap Dairy, Pimple Nilakh, Pune, Maharashtra 411027";

  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    officeAddress
  )}`;

  const whatsappLink = "https://wa.me/919890429921";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Website Enquiry - ${formData.name}`
    );

    const body = encodeURIComponent(`
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service}

Message:
${formData.message}
    `);

    window.location.href =
      `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* HEADER */}
        <div className="contact-header">
          <span className="contact-label">GET IN TOUCH</span>

          <h2>
            Let's Discuss Your
            <span> Next Project</span>
          </h2>

          <p>
            Have a construction project that needs professional quality
            and safety management? Contact our team to discuss how we
            can help.
          </p>
        </div>

        <div className="contact-grid">

          {/* CONTACT INFORMATION */}
          <div className="contact-info">

            <h3>Contact Information</h3>

            <p className="contact-info-description">
              Reach out to us for professional consultation,
              project enquiries, or service-related questions.
            </p>

            <div className="contact-info-list">

              {/* PHONE */}
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <Phone />
                </div>

                <div>
                  <h4>Phone</h4>

                  {phoneNumbers.map((phone) => (
                    <a
                      key={phone.link}
                      href={phone.link}
                      className="contact-clickable"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>

              {/* EMAIL */}
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <Mail />
                </div>

                <div>
                  <h4>Email</h4>

                  <a
                    href={`mailto:${recipientEmail}?subject=${encodeURIComponent(
                      "Business Enquiry - Pioneer Consultants"
                    )}`}
                    className="contact-clickable"
                  >
                    {recipientEmail}
                  </a>
                </div>
              </div>

              {/* LOCATION */}
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <MapPin />
                </div>

                <div>
                  <h4>Location</h4>

                  <a
                    href={mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-clickable"
                  >
                    {officeAddress}

                    <ExternalLink
                      size={14}
                      className="contact-external-icon"
                    />
                  </a>
                </div>
              </div>

              {/* WORKING HOURS */}
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <Clock />
                </div>

                <div>
                  <h4>Working Hours</h4>
                  <p>Monday – Saturday</p>
                  <p>9:00 AM – 6:00 PM IST</p>
                </div>
              </div>

            </div>

            {/* WHATSAPP */}
            <div className="contact-whatsapp">

              <div>
                <MessageCircle size={23} />
                <span>Prefer WhatsApp?</span>
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat With Us
                <ArrowUpRight size={16} />
              </a>

            </div>

          </div>

          {/* CONTACT FORM */}
          <div className="contact-form-wrapper">

            <h3>Send Us an Enquiry</h3>

            <p>
              Fill out the form below and our team can get back to you.
            </p>

            <form onSubmit={handleSubmit}>

              <div className="contact-form-row">

                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <div className="contact-form-row">

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>

                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="service">Service Required</label>

                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="">Select a service</option>
                    <option value="Quality Audits">Quality Audits</option>
                    <option value="Safety Management">
                      Safety Management
                    </option>
                    <option value="Third-Party Inspections">
                      Third-Party Inspections
                    </option>
                    <option value="Compliance Monitoring">
                      Compliance Monitoring
                    </option>
                    <option value="Structural Assessments">
                      Structural Assessments
                    </option>
                    <option value="Project Quality Plans">
                      Project Quality Plans
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message *</label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="contact-submit-button"
              >
                Send Enquiry
                <Send size={17} />
              </button>

            </form>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;