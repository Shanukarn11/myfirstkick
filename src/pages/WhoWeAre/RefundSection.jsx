import React from "react";

const RefundSection = () => {
  return (
    <section className="refund-section">
      <div className="refund-container">
        <h2>Refund Policy</h2>
        <p>
          We offer a full refund of the registration fee if the refund request is submitted within 48 hours
          of the original registration date and time. <br />
          We do not offer any refunds for registration fees after the 48-hour refund window has passed.
        </p>

        <h3>How to Request a Refund</h3>
        <p><strong>To request a refund, please follow these steps:</strong></p>
        <p>
          Contact us: Email us at <a href="mailto:firstkickanalytics@gmail.com">firstkickanalytics@gmail.com</a>{" "}
          or call us at <a href="tel:+918928669565"><strong>+91-8928669565</strong></a>.
        </p>
        <p>Provide details: Include the following information in your request:</p>
        <ul>
          <li>Your name</li>
          <li>Registration date and time</li>
          <li>Reason for the refund request</li>
        </ul>

        <h3>Refund Processing</h3>
        <p>
          We aim to process eligible refund requests within 5-7 business days. <br />
          Refunds will be issued to the original payment method used at the time of registration.
        </p>
      </div>
    </section>
  );
};

export default RefundSection;
