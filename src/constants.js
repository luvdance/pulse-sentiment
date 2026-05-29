// Survey definitions + the demo seed used so dashboards aren't empty.
export const ISSUES = [
  { id: "economy",        label: "Economy & cost of living" },
  { id: "security",       label: "Security & safety" },
  { id: "power",          label: "Electricity & power" },
  { id: "corruption",     label: "Corruption & governance" },
  { id: "jobs",           label: "Jobs & youth opportunity" },
  { id: "health",         label: "Healthcare" },
  { id: "education",      label: "Education" },
  { id: "infrastructure", label: "Roads & infrastructure" },
];

// Listed alphabetically. Order implies no endorsement.
export const PARTIES = ["APC", "PDP", "Labour Party", "NNPP", "ADC"];

export const ZONES = [
  "North-Central", "North-East", "North-West",
  "South-East", "South-South", "South-West", "Prefer not to say",
];

export const PALETTE = ["#0f6b47", "#c2622d", "#2d6ec2", "#8a4fb0", "#b08400", "#5a8f3c", "#9c9486"];

export const STORAGE_KEY = "pulse-sentiment-aggregate-v2";

// Demo baseline so the dashboard renders on first load. Replace with [] on a real launch.
export const SEED = () => ({
  n: 1284,
  direction: { right: 286, wrong: 812, unsure: 186 },
  issues: {
    economy: 940, security: 712, power: 498, corruption: 604,
    jobs: 521, health: 233, education: 318, infrastructure: 274,
  },
  parties: Object.fromEntries(PARTIES.map((p, i) => [p, {
    approve:    [430, 388, 511, 196, 240][i],
    neutral:    [402, 470, 360, 520, 540][i],
    disapprove: [452, 426, 413, 568, 504][i],
  }])),
  zones: {
    "North-Central": 178, "North-East": 121, "North-West": 233,
    "South-East": 204, "South-South": 241, "South-West": 261, "Prefer not to say": 46,
  },
});
