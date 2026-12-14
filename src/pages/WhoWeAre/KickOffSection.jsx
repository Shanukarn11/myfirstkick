import React from "react";
import idkImage from "../../assets/images/idk1-clean.jpg";

const KickOffSection = ({ onSelectPolicy }) => {
  return (
    <section className="kickoff-section">
      <div className="mfk-container">
        <div className="mfk-kickoff-card">
          <div className="kickoff-left">
            <img src={idkImage} alt="Kickoff Visual" loading="lazy" />
          </div>
          <div className="kickoff-right">
            <h2>
              Kick-off to <br /> happen soon !
            </h2>

            <div className="location">
              <h3>LOCATION</h3>
              <p>
                <strong>FIRST KICK ANALYTICS PRIVATE LIMITED</strong>
                <br />
                FLAT NO.50, BUILDING NO.3, JAI SHASTRI NAGAR CHS, MULUND COLONY,
                <br />
                MUMBAI, Mumbai City, Maharashtra, India, 400082
              </p>
            </div>

            <div className="contact">
              <h3>CONTACT</h3>
              <p>
                Email :{" "}
                <a href="mailto:firstkickanalytics@gmail.com" className="mfk-contact-link">
                  firstkickanalytics@gmail.com
                </a>
                <br />
                Phone :{" "}
                <a href="tel:+918928669565" className="mfk-contact-link">
                  +91 8928669565
                </a>
              </p>
            </div>

            <div className="footer-links">
              <a href="#terms" onClick={() => onSelectPolicy?.("terms")}>Terms &amp; Conditions</a>
              <a href="#refund" onClick={() => onSelectPolicy?.("refund")}>Refund Policy</a>
              <a href="#shipping" onClick={() => onSelectPolicy?.("shipping")}>Shipping Policy</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KickOffSection;
