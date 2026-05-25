// Centralized, typed marketing copy. Sections stay presentational and read from
// here. House style: no em dashes, no curly quotes (ASCII hyphens and straight
// quotes only).

// TODO: replace placeholder destinations with the real download and GitHub URLs.
export const links = {
  download: "#download", // TODO: real shipd.now download URL
  github: "https://github.com/", // TODO: real GitHub repository URL
} as const;

export const nav = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
  { label: "GitHub", href: links.github, external: true },
] as const;

export const hero = {
  pill: "Early access",
  headline: "Status shouldn't be typed. It should be derived.",
  subheadline:
    "shipd turns the specs your engineers already write into a live org-health dashboard, so nobody has to type status updates.",
  primaryCta: "Download shipd.now",
  secondaryCta: "View on GitHub",
} as const;

export type Stat = { label: string };

export const stats: Stat[] = [
  { label: "Git-native" },
  { label: "Multi-repo" },
  { label: "No status meetings" },
  { label: "Open source" },
];

export const problem = {
  heading: "The data exists. Nobody trusts it.",
  body: [
    "Your teams ship across many repos. Your visibility comes from Jira boards, standups, and a spreadsheet someone forgot to update. By the time you learn a workstream has stalled, it's been stuck for two weeks. By the time you notice teams have drifted off the roadmap, the quarter is half gone.",
    "The data exists. It's just trapped in tickets nobody fully trusts, updated by hand by people who'd rather be building. Status shouldn't be typed. It should be derived.",
  ],
} as const;

export type FeatureIcon = "activity" | "target" | "git-branch" | "sparkles";

export type Feature = {
  number: string;
  icon: FeatureIcon;
  title: string;
  bullets: string[];
};

export const features: Feature[] = [
  {
    number: "01",
    icon: "activity",
    title: "Org health at a glance",
    bullets: [
      "Throughput per week and cycle time from idea to ship.",
      "A blocker strip that surfaces stalled work, untagged effort, and abandoned initiatives early.",
      "One dashboard, no % complete estimates.",
    ],
  },
  {
    number: "02",
    icon: "target",
    title: "Strategy you can see",
    bullets: [
      "Tag every change to a Theme: growth, platform, payments, trust.",
      "Roll work up to multi-week Initiatives.",
      "Answer where the org is spending its time, and watch initiatives progress as work ships.",
    ],
  },
  {
    number: "03",
    icon: "git-branch",
    title: "A roadmap that updates itself",
    bullets: [
      "Initiatives to Epics to Changes, tracked end to end.",
      "A timeline of what's landing and an allocation grid of who's on what next week.",
      "Per-repo red, amber, green health, worst first.",
    ],
  },
  {
    number: "04",
    icon: "sparkles",
    title: "AI for the planning busywork",
    bullets: [
      "Describe a feature in plain English.",
      "shipd interviews you on scope, decomposes it into shippable changes with risk ratings, and drafts the specs.",
      "Engineers stay in flow; you get clean, traceable artifacts.",
    ],
  },
];

export const difference = {
  heading: "Why it's different",
  lead: "Jira tells you what people said they'd do. shipd reflects what's actually happening, pulled from the work itself, not from someone's memory of it.",
  columns: [
    {
      label: "The old way",
      points: [
        "Status typed by hand into tickets nobody trusts.",
        "Reports go stale the moment they're written.",
        "Retrofitted onto an older single-repo ticket tracker.",
      ],
    },
    {
      label: "With shipd",
      points: [
        "Status derived from specs and git history.",
        "Every metric traces back to real work.",
        "Built for the multi-repo, AI-assisted way teams already work.",
      ],
    },
  ],
} as const;

export const downloadCta = {
  heading: "Less reporting, more shipping.",
  body: "A spec-driven command center for engineering organizations: automatic velocity, cycle-time, and roadmap visibility, with AI handling the planning grunt-work. So leaders can lead and builders can build.",
} as const;

export type FaqItem = { question: string; answer: string };

export const faq: FaqItem[] = [
  {
    question: "What is shipd?",
    answer:
      "shipd is a spec-driven command center for engineering organizations. It reads the specs, designs, and structured metadata that ship with every change, across every repo, and computes a live picture of what is moving, what is stuck, and whether teams are pointed at the goals you set.",
  },
  {
    question: "How is status derived?",
    answer:
      "Status is derived, not typed. Every change ships with a spec, a design, and structured metadata. shipd reads those artifacts directly from git, so every metric traces back to real work in history rather than a hand-updated ticket.",
  },
  {
    question: "Which tools does it work with?",
    answer:
      "shipd is built for the multi-repo, AI-assisted way teams already work. It plugs into spec-driven development and syncs specs, decisions, and a living wiki to a central repo. The dashboard is a window onto that single source of truth.",
  },
  {
    question: "Is it open source?",
    answer:
      "Yes. You can download shipd.now and browse the full source on GitHub using the links above.",
  },
];

export const version = "v0.1.0 early access";
