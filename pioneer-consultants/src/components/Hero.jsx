import React from "react";
import "./Hero.css";

function Hero() {

  return (

    <section className="hero" id="home">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <p className="hero-subtitle">
          THIRD-PARTY QUALITY & SAFETY MANAGEMENT
        </p>

        <h1>
          Quality You Can Build On
        </h1>

        <p className="hero-description">
          Independent third-party quality and safety management
          for construction projects. We set the standard —
          so your project meets it.
        </p>

        <div className="hero-buttons">

          <a href="#contact" className="hero-btn primary-btn">
            Get a Quote <span>→</span>
          </a>

          <a href="#services" className="hero-btn secondary-btn">
            Our Services <span>›</span>
          </a>

        </div>

      </div>

    </section>

  );

}

export default Hero;