import React from "react";
import pfsa from "../../assets/images/prof.png";
import ikf from "../../assets/images/ikf.png";
import psg from "../../assets/images/pro.png";
import sm360 from "../../assets/images/sportsmate.png";

const PartnersSection = () => {
  return (
    <section className="partners-section">
      <div className="mfk-container">
        <h2>Partners</h2>
        <div className="partners-logos">
          <div className="mfk-partner-tile">
            <img src={pfsa} alt="PFSA" loading="lazy" />
          </div>
          <a
            href="https://indiakhelofootball.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mfk-partner-tile"
          >
            <img src={ikf} alt="IKF" loading="lazy" />
          </a>
          <div className="mfk-partner-tile">
            <img src={psg} alt="Pro Soccer Global" loading="lazy" />
          </div>
          <div className="mfk-partner-tile">
            <img src={sm360} alt="SportsMate360" loading="lazy" />
          </div>
        </div>
        <p className="partners-more">...and many more</p>
      </div>
    </section>
  );
};

export default PartnersSection;
