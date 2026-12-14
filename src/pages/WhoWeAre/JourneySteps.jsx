import React from "react";

import createIcon from "../../assets/images/create.png";
import updateIcon from "../../assets/images/update.png";
import connectIcon from "../../assets/images/connect.png";

const STEPS = [
  {
    title: "CREATE",
    tone: "blue",
    icon: createIcon,
    iconAlt: "Create Icon",
    items: ["Upload Videos", "Generate Profile"],
  },
  {
    title: "UPDATE",
    tone: "green",
    icon: updateIcon,
    iconAlt: "Update Icon",
    items: ["Train", "Update your Profile periodically"],
  },
  {
    title: "CONNECT",
    tone: "lightgreen",
    icon: connectIcon,
    iconAlt: "Connect Icon",
    items: ["Connect with clubs", "Earn physical Trials"],
  },
];

const JourneySteps = () => {
  return (
    <section className="journey-section">
      <div className="mfk-container">
        <h2 className="journey-heading">Kick Start your journey in 3 simple steps</h2>
        <div className="journey-steps">
          {STEPS.map((step) => (
            <div key={step.title} className={`step-box ${step.tone}`}>
              <div className="step-icon-circle">
                <img src={step.icon} alt={step.iconAlt} loading="lazy" />
              </div>
              <h3>{step.title}</h3>
              <ul>
                {step.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JourneySteps;
