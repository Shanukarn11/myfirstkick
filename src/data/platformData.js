/**
 * Structured, IP-safe data strictly derived from the MFK Designer Brief.
 */

export const PLAYER_IDENTITY_CONTENT = {
  eyebrow: "PLAYER IDENTITY",
  headlineLine1: "YOUR FOOTBALL JOURNEY.",
  headlineLine2: "ONE DIGITAL IDENTITY.",
  tabs: [
    {
      id: "profile",
      label: "Profile",
      title: "Profile",
      summary: "One digital identity spanning profile, assessment and progress.",
      highlights: [
        { k: "Player", v: "PLAYER A" },
        { k: "Age Group", v: "U17" },
        { k: "Position", v: "Central Midfielder" },
        { k: "Country", v: "India" },
      ],
    },
    {
      id: "history",
      label: "Football History",
      title: "Football History",
      summary: "Portable football identity across trials, programs and seasons.",
      highlights: [
        { k: "Digital Identity", v: "Profile" },
        { k: "Ecosystem", v: "MyFirstKick" },
        { k: "Pathway", v: "Build → Participate" },
      ],
    },
    {
      id: "videos",
      label: "Videos",
      title: "Videos",
      summary: "Match and trial footage connected to your player record.",
      highlights: [
        { k: "Showcase", v: "Videos" },
        { k: "Visibility", v: "Club Discovery" },
        { k: "Status", v: "Assess → Track" },
      ],
    },
    {
      id: "assessments",
      label: "Assessments",
      title: "Assessments",
      summary: "Structured context for player assessment.",
      highlights: [
        { k: "Assessments", v: "Structured" },
        { k: "DORS", v: "74" },
        { k: "Context", v: "U17 · Central Midfielder" },
      ],
    },
    {
      id: "dors",
      label: "DORS",
      title: "DORS",
      summary: "Dynamic Objective Rating System.",
      highlights: [
        { k: "DORS", v: "74" },
        { k: "Category", v: "U17 | Central Midfielder" },
        { k: "Region", v: "India" },
      ],
    },
    {
      id: "progress",
      label: "Progress",
      title: "Progress",
      summary: "Track your football journey in one portable digital identity.",
      highlights: [
        { k: "Journey", v: "Build → Participate" },
        { k: "Tracking", v: "Assess → Track" },
        { k: "Outcome", v: "Be Discovered" },
      ],
    },
    {
      id: "opportunities",
      label: "Opportunities",
      title: "Opportunities",
      summary: "Trials, camps, tournaments, showcases, academy opportunities and programs.",
      highlights: [
        { k: "Pathways", v: "Trials · Camps" },
        { k: "Events", v: "Tournaments · Showcases" },
        { k: "Access", v: "Academy · Programs" },
      ],
    },
  ],
  journeySteps: ["BUILD", "PARTICIPATE", "ASSESS", "TRACK", "BE DISCOVERED"],
  cta: "Create My Profile",
};

export const DORS_REVEAL_CONTENT = {
  leadLine1: "VISIBILITY SOLVES ONLY HALF THE PROBLEM.",
  leadSub: "If thousands of players become visible...",
  leadQuestion: "WHO SHOULD YOU WATCH?",
  acronym: "DORS",
  fullName: "Dynamic Objective Rating System",
  taglineLine1: "ONE SCORE.",
  taglineLine2: "MEANINGFUL EVERYWHERE.",
  description:
    "DORS is MyFirstKick's proprietary football talent rating system, built to make player ratings more meaningful across different football contexts.",
  cta: "EXPERIENCE DORS",
};

// Purely static, IP-safe teaser states (no methodology, formulas, or benchmark logic)
export const DORS_TESTER_CONTENT = {
  player: {
    name: "PLAYER A",
    meta: "U17 | Central Midfielder | India",
    score: 74,
  },
  subhead: "A number means little without context.",
  contexts: [
    {
      id: "age",
      label: "U17 Context",
      insight: "Player A · U17 · DORS 74",
      signal: "Age Group Context",
    },
    {
      id: "position",
      label: "Central Midfielder",
      insight: "Player A · Central Midfielder · DORS 74",
      signal: "Positional Context",
    },
    {
      id: "ecosystem",
      label: "Football Context",
      insight: "Built to make player ratings more meaningful across different football contexts.",
      signal: "Comparable Across Contexts",
    },
  ],
  stopLine: "THERE'S MORE BEHIND THE NUMBER.",
  cta: "Request a private DORS demonstration",
};

export const CLUB_DISCOVERY_CONTENT = {
  eyebrow: "CLUB EXPERIENCE",
  headline: "FIND THE PLAYERS WORTH WATCHING.",
  flow: ["SEARCH", "FILTER", "COMPARE", "SHORTLIST", "WATCH", "CONNECT"],
  cta: "Explore MFK for Clubs",
  players: [
    { id: "p1", name: "PLAYER A", age: "U17", pos: "Central Midfielder", region: "India", dors: 74 },
    { id: "p2", name: "PLAYER B", age: "U19", pos: "Forward", region: "India", dors: 79 },
    { id: "p3", name: "PLAYER C", age: "U17", pos: "Defender", region: "India", dors: 71 },
    { id: "p4", name: "PLAYER D", age: "U15", pos: "Midfielder", region: "India", dors: 76 },
  ],
};

export const IKF_PROOF_CONTENT = {
  eyebrow: "IKF PROOF",
  headlineLine1: "BUILT IN TECHNOLOGY.",
  headlineLine2: "PROVEN ON THE GROUND.",
  subcopy:
    "MyFirstKick serves as the digital backbone of India Khelo Football's player journey.",
  flow: [
    "REGISTRATION",
    "DIGITAL PROFILE",
    "TRIAL",
    "SCOUTING",
    "PLAYER RECORD",
    "CLUB DISCOVERY",
  ],
  bigNumber: "20,000",
  bigLabel: "PLAYER JOURNEYS MANAGED DIGITALLY EVERY YEAR",
  clubHeadline: "FROM THE GROUND TO THE CLUB.",
  // Replace with verified club logos where public usage is appropriate
  verifiedClubs: [
    "Verified Club Logo",
    "Verified Club Logo",
    "Verified Club Logo",
    "Verified Club Logo",
  ],
};

export const CLUB_TRIALS_CONTENT = {
  eyebrow: "CLUB TRIALS",
  headlineLine1: "DISCOVER TALENT.",
  headlineLine2: "RUN YOUR OWN TRIALS.",
  discoverTitle: "DISCOVER",
  discoverItems: ["Search", "Compare", "Shortlist", "View Players"],
  trialsTitle: "TRIALS",
  trialsItems: [
    "Publish Trials",
    "Manage Participants",
    "Maintain Player Data",
    "Connect players to the discovery ecosystem",
  ],
  cta: "Bring Your Club to MFK",
};

export const AUDIENCE_CONTENT = {
  eyebrow: "WHO MFK IS FOR",
  headline: "WHO MFK IS FOR",
  cards: [
    {
      id: "players",
      title: "PLAYERS",
      description: "Build your football identity.",
      cta: "Create My Profile",
    },
    {
      id: "clubs",
      title: "CLUBS",
      description: "Discover talent and manage trials.",
      cta: "Explore MFK for Clubs",
    },
    {
      id: "academies",
      title: "ACADEMIES",
      description: "Give your players greater visibility.",
      cta: "Join MyFirstKick",
    },
    {
      id: "associations",
      title: "FOOTBALL ASSOCIATIONS",
      description: "Dedicated access to the MFK football ecosystem.",
      cta: "Join MyFirstKick",
    },
  ],
};

export const OPPORTUNITIES_CONTENT = {
  eyebrow: "OPPORTUNITIES",
  headline: "FIND WHAT'S NEXT.",
  categories: [
    { title: "Trials" },
    { title: "Camps" },
    { title: "Tournaments" },
    { title: "Showcases" },
    { title: "Academy Opportunities" },
    { title: "Programs" },
  ],
  primaryCta: "Explore Opportunities",
  secondaryCta: "Publish an Opportunity",
};

export const FINAL_ECOSYSTEM_CONTENT = {
  layers: [
    { title: "PLAYERS", sub: null },
    { title: "DIGITAL FOOTBALL IDENTITY", sub: null },
    { title: "MYFIRSTKICK", sub: "DORS as the intelligence layer" },
    { title: "CLUBS | ACADEMIES | FOOTBALL ASSOCIATIONS", sub: null },
    { title: "DISCOVERY | TRIALS | PROGRAMS | OPPORTUNITIES", sub: null },
  ],
  outcomes: [
    "MORE VISIBILITY.",
    "BETTER INFORMATION.",
    "BETTER DISCOVERY.",
  ],
  statementLine1: "WE'RE NOT CREATING MORE PROFESSIONAL POSITIONS.",
  statementLine2:
    "WE'RE MAKING IT EASIER TO DISCOVER WHO DESERVES TO BE CONSIDERED FOR THEM.",
  finalHeadline: "MAKE EVERY FOOTBALL JOURNEY VISIBLE.",
  finalSub: "Join MyFirstKick",
  roles: ["Player", "Club", "Academy", "Football Association"],
};
