/**
 * Centralized content & navigation configuration strictly matching the MFK Designer Brief.
 * Unverified statistics are gated behind `showUnverifiedStats` until verified.
 */
export const NAV_LINKS = [
  { label: "Players", href: "#player-identity" },
  { label: "Clubs", href: "#club-discovery" },
  { label: "Academies", href: "#who-mfk-is-for" },
  { label: "Associations", href: "#who-mfk-is-for" },
  { label: "Opportunities", href: "#opportunities" },
  { label: "DORS", href: "#dors-reveal" },
  { label: "About", href: "#ikf-proof" },
];

export const HERO_CONTENT = {
  eyebrow: "DISCOVER · MEASURE · CONNECT",
  headlineLine1: "TALENT IS EVERYWHERE.",
  headlineLine2: "VISIBILITY ISN'T.",
  subcopy:
    "MyFirstKick is building the digital infrastructure that makes football talent discoverable, measurable and comparable.",
  primaryCta: { label: "I'M A PLAYER", href: "#player-identity" },
  secondaryCta: { label: "I'M A CLUB / ACADEMY", href: "#club-discovery" },
  tertiaryCta: { label: "Explore Opportunities", href: "#opportunities" },
};

export const PROBLEM_CONTENT = {
  eyebrow: "THE PROBLEM",
  headlineLine1: "MILLIONS PLAY.",
  headlineLine2: "ONLY A FRACTION ARE PROPERLY SEEN.",
  subcopy:
    "Talent exists everywhere. The information needed to discover it doesn't.",
  clubQuestion: "WHO SHOULD WE ACTUALLY WATCH?",
  // Toggle to true only after verifying these figures before publishing
  showUnverifiedStats: false,
  unverifiedStats: [
    { value: "200M", label: "200M" },
    { value: "<1%", label: "<1%" },
    { value: "99%", label: "99%" },
  ],
};

export const PILLARS_CONTENT = {
  eyebrow: "MYFIRSTKICK",
  headline: "MAKE THE INVISIBLE VISIBLE.",
  subcopy:
    "MyFirstKick brings players into a structured digital football ecosystem.",
  pillars: [
    {
      id: "discover",
      title: "DISCOVER",
      description: "Find relevant talent.",
    },
    {
      id: "measure",
      title: "MEASURE",
      description: "Bring structure and context to player assessment.",
    },
    {
      id: "connect",
      title: "CONNECT",
      description:
        "Connect players with clubs, academies, Football Associations and opportunities.",
    },
  ],
};
