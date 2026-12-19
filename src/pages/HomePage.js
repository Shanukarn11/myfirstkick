import React, { Suspense, lazy, useState } from "react";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { ActionModal } from "../components/layout/ActionModal";
import { HeroSection } from "../sections/HeroSection";
import { ProblemSection } from "../sections/ProblemSection";
import { EcosystemPillars } from "../sections/EcosystemPillars";

// Code-split below-the-fold sections for fast initial Hero paint
const PlayerIdentitySection = lazy(() =>
  import("../sections/PlayerIdentitySection").then((m) => ({
    default: m.PlayerIdentitySection,
  }))
);
const DorsRevealSection = lazy(() =>
  import("../sections/DorsRevealSection").then((m) => ({
    default: m.DorsRevealSection,
  }))
);
const DorsTesterSection = lazy(() =>
  import("../sections/DorsTesterSection").then((m) => ({
    default: m.DorsTesterSection,
  }))
);
const ClubDiscoverySection = lazy(() =>
  import("../sections/ClubDiscoverySection").then((m) => ({
    default: m.ClubDiscoverySection,
  }))
);
const IkfProofSection = lazy(() =>
  import("../sections/IkfProofSection").then((m) => ({
    default: m.IkfProofSection,
  }))
);
const ClubTrialsSection = lazy(() =>
  import("../sections/ClubTrialsSection").then((m) => ({
    default: m.ClubTrialsSection,
  }))
);
const AudienceSection = lazy(() =>
  import("../sections/AudienceSection").then((m) => ({
    default: m.AudienceSection,
  }))
);
const OpportunitiesSection = lazy(() =>
  import("../sections/OpportunitiesSection").then((m) => ({
    default: m.OpportunitiesSection,
  }))
);
const FinalEcosystemSection = lazy(() =>
  import("../sections/FinalEcosystemSection").then((m) => ({
    default: m.FinalEcosystemSection,
  }))
);

export default function HomePage() {
  const [modalState, setModalState] = useState(null);

  const openModal = (mode, role = null) => setModalState({ mode, role });
  const closeModal = () => setModalState(null);

  return (
    <>
      <Navbar onOpenAuth={(mode) => openModal(mode)} />

      <main>
        <HeroSection />
        <ProblemSection />
        <EcosystemPillars />

        <Suspense fallback={<div style={{ minHeight: "40vh" }} />}>
          <PlayerIdentitySection onAction={openModal} />
          <DorsRevealSection />
          <DorsTesterSection onRequestDemo={() => openModal("demo")} />
          <ClubDiscoverySection onAction={openModal} />
          <IkfProofSection />
          <ClubTrialsSection onAction={openModal} />
          <AudienceSection onAction={openModal} />
          <OpportunitiesSection onAction={openModal} />
          <FinalEcosystemSection onAction={openModal} />
        </Suspense>
      </main>

      <Footer />

      <ActionModal
        key={modalState ? `${modalState.mode}-${modalState.role}` : "closed"}
        modalState={modalState}
        onClose={closeModal}
      />
    </>
  );
}
