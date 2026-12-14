import React from "react";
import newImage from "../../assets/images/new1.png";

const ForClubsSection = () => {
  return (
    <section className="clubs-section">
      <div className="mfk-container">
        <div className="mfk-clubs-card">
          <div className="clubs-content">
            <div className="clubs-text">
              <h2>For Clubs, Agents &amp; Scouts</h2>
              <ul>
                <li>Discover millions of untapped talent on your computer screen</li>
                <li>Bring objectivity in creating a Talent Pipeline with the help of data &amp; AI</li>
              </ul>
            </div>
            <div className="clubs-image">
              <div className="mfk-clubs-glow" aria-hidden="true" />
              <img src={newImage} alt="For Clubs Preview" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForClubsSection;
