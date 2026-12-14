import React from "react";

import phoneImage from "../../assets/images/mob1.png";
import heroBackdrop from "../../assets/images/hero-stadium.jpg";

const BannerSection = () => {
  return (
    <section className="hero-banner">
      <div className="mfk-hero-backdrop" aria-hidden="true">
        <img src={heroBackdrop} alt="" fetchPriority="high" />
      </div>

      <div className="mfk-container mfk-hero-grid">
        <div className="banner-left">
          <h1>
            Your journey to become
            <br />
            <span className="mfk-gradient-text">Professional player</span>
            <br />
            starts here !
          </h1>
          <p className="subtagline">Create. Update. Connect</p>
          <a
            href="https://app.myfirstkick.com"
            target="_blank"
            rel="noopener noreferrer"
            className="signup-btn"
          >
            Sign Up/Login
          </a>
        </div>

        <div className="banner-right">
          <div className="mfk-hero-glow" aria-hidden="true" />
          <div className="mfk-phone-wrap">
            <img
              src={phoneImage}
              alt="MyFirstKick Mobile App Preview"
              className="phone-image"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerSection;
