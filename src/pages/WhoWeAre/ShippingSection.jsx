import React from "react";

const ShippingSection = () => {
  return (
    <section className="shipping-section">
      <div className="shipping-container">
        <h2>Shipping Policy</h2>

        <h3>Electronic Pass Delivery</h3>
        <p>
          We deliver all electronic passes digitally and do not offer physical shipping.
          After successful payment, your electronic pass will be available in the following ways:
        </p>

        <ul>
          <li>
            <strong>Download:</strong> You will have the option to download your electronic pass directly from our website.
          </li>
          <li>
            <strong>WhatsApp:</strong> You can choose to receive your electronic pass via WhatsApp to the phone number provided during registration.
          </li>
        </ul>

        <h3>Delivery Timeframe</h3>
        <p>
          Electronic pass delivery typically occurs within a few minutes of purchase. However, please allow up to 24 hours in case of unforeseen technical delays.
        </p>

        <h3>Contact Us</h3>
        <p>
          If you have any questions about these Terms, please contact us at <a href="mailto:firstkickanalytics@gmail.com">firstkickanalytics@gmail.com</a> or call us at <a href="tel:+918928669565"><strong>+91-8928669565</strong></a>
        </p>
      </div>
    </section>
  );
};

export default ShippingSection;
