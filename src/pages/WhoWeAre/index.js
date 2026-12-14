import React, { useState, useEffect } from "react";
import Header from "./Header";
import "./who.css";
import logo from "../../assets/images/logo.png";

import BannerSection from "./BannerSection";
import WhoWeAreSection from "./WhoWeAreSection";
import ShowcaseSection from "./ShowcaseSection";
import JourneySteps from "./JourneySteps";
import ForClubsSection from "./ForClubsSection";
import PartnersSection from "./PartnersSection";
import KickOffSection from "./KickOffSection";
import TermsSection from "./TermsSection";
import RefundSection from "./RefundSection";
import ShippingSection from "./ShippingSection";

const SECTION_IDS = [
  "banner",
  "whoweare",
  "showcase",
  "journey",
  "forclubs",
  "partners",
  "kickoff",
];

const POLICY_TABS = [
  { key: "terms", label: "Terms & Conditions" },
  { key: "refund", label: "Refund Policy" },
  { key: "shipping", label: "Shipping Policy" },
];

const WhoWeAre = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeSection, setActiveSection] = useState("banner");
  const [openPolicy, setOpenPolicy] = useState(null);

  const handleSelectPolicy = (key) => {
    setOpenPolicy(key);
  };

  const togglePolicy = (key) => {
    setOpenPolicy((prev) => (prev === key ? null : key));
  };

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const syncPolicyFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "terms" || hash === "refund" || hash === "shipping") {
        setOpenPolicy(hash);
      }
    };

    syncPolicyFromHash();
    window.addEventListener("hashchange", syncPolicyFromHash);
    return () => window.removeEventListener("hashchange", syncPolicyFromHash);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    const revealEls = document.querySelectorAll(".mfk-reveal");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  const handleScrollTop = () => {
    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div className="mfk-who full">
      <Header activeSection={activeSection} onSelectPolicy={handleSelectPolicy} />

      <main id="main-content">
        <div id="banner"><BannerSection /></div>
      <div id="whoweare" className="mfk-reveal"><WhoWeAreSection /></div>
      <div id="showcase" className="mfk-reveal"><ShowcaseSection /></div>
      <div id="journey" className="mfk-reveal"><JourneySteps /></div>
      <div id="forclubs" className="mfk-reveal"><ForClubsSection /></div>
      <div id="partners" className="mfk-reveal"><PartnersSection /></div>
      <div id="kickoff" className="mfk-reveal"><KickOffSection onSelectPolicy={handleSelectPolicy} /></div>

      <div className="mfk-policies-band mfk-reveal">
        <div className="mfk-container">
          <div className="mfk-accordion-group">
            {POLICY_TABS.map((item) => {
              const isOpen = openPolicy === item.key;
              return (
                <div
                  key={item.key}
                  id={item.key}
                  className={`mfk-accordion-item ${isOpen ? "open" : ""}`}
                >
                  <button
                    type="button"
                    className="mfk-accordion-trigger"
                    aria-expanded={isOpen}
                    onClick={() => togglePolicy(item.key)}
                  >
                    <span className="mfk-accordion-title">{item.label}</span>
                    <span className="mfk-accordion-icon" aria-hidden="true">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mfk-accordion-body">
                      {item.key === "terms" && <TermsSection />}
                      {item.key === "refund" && <RefundSection />}
                      {item.key === "shipping" && <ShippingSection />}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      </main>

      <footer className="mfk-footer">
        <div className="mfk-container mfk-footer-inner">
          <a href="#banner" className="mfk-footer-logo" aria-label="MyFirstKick Home">
            <img src={logo} alt="MyFirstKick Logo" />
          </a>

          <nav className="mfk-footer-nav" aria-label="Footer navigation">
            <a href="#banner">Home</a>
            <a href="#whoweare">Who We Are</a>
            <a href="#showcase">What we do</a>
            <a href="#journey">For Players</a>
            <a href="#forclubs">For Clubs</a>
            <a href="#partners">Partners</a>
            <a href="#kickoff">Get in Touch</a>
          </nav>

          <nav className="mfk-footer-legal" aria-label="Legal navigation">
            <a href="#terms" onClick={() => handleSelectPolicy("terms")}>Terms</a>
            <a href="#refund" onClick={() => handleSelectPolicy("refund")}>Refund</a>
            <a href="#shipping" onClick={() => handleSelectPolicy("shipping")}>Shipping</a>
          </nav>
        </div>
      </footer>

      <button
        type="button"
        className={`mfk-back-to-top ${showScrollTop ? "visible" : ""}`}
        onClick={handleScrollTop}
        aria-label="Back to top"
        title="Back to top"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </button>
    </div>
  );
};

export default WhoWeAre;
