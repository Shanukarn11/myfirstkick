import React from "react";
import aiImage from "../../assets/images/legs.png";

const WhoWeAreSection = () => {
  return (
    <section className="who-section">
      <div className="mfk-container">
        <div className="mfk-who-card">
          <div className="who-image-wrapper" aria-hidden="true">
            <img src={aiImage} alt="" className="who-image" loading="lazy" />
          </div>
          <div className="who-text-box">
            <h2>Who We Are?</h2>
            <p>
              Asia’s first AI based Football platform connecting players with opportunities. <br />
              Talent will never go unnoticed now!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAreSection;
