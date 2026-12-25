export interface ProfileSlide {
  number: string;
  label: string;
  title: string;
  summary: string;
  src: string;
}

export interface ProfileDeck {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  href: string;
  downloadName: string;
  primary?: boolean;
}

export interface ComparisonRow {
  dimension: string;
  inHouse: string;
  agency: string;
  bizzzup: string;
}

export const PROFILE_SLIDES: readonly ProfileSlide[] = [
  {
    number: "01",
    label: "Cover",
    title: "AI Systems & Product Engineering",
    summary:
      "Bizzzup AI Labs Company Profile (June 2026 · Chennai, India) — building AI agents, voice systems, and full-stack products that run real operations.",
    src: "/profile/slides/slide-01.jpg",
  },
  {
    number: "02",
    label: "Who We Are",
    title: "Built by builders",
    summary:
      "Chennai-based AI engineering studio delivering across India, Singapore, and Saudi Arabia with founder-led engineering and design.",
    src: "/profile/slides/slide-02.jpg",
  },
  {
    number: "03",
    label: "Capabilities",
    title: "One flagship offer. Four core capabilities.",
    summary:
      "AI Agents & Automation, AI Product MVPs live in 45 days, Custom Business Software (CRM/POS/ERP), and Voice & RAG Platforms.",
    src: "/profile/slides/slide-03.jpg",
  },
  {
    number: "04",
    label: "How We Work",
    title: "Fixed scope. Weekly demos. No surprises.",
    summary:
      "Four-stage cadence — Scope, Build, Launch, and Grow — with fixed upfront pricing, Friday demos, and zero hourly billing.",
    src: "/profile/slides/slide-04.jpg",
  },
  {
    number: "05",
    label: "AI Products",
    title: "AI products in production",
    summary:
      "Doctor AI (Cogniverse), AI Note Editor (Intuitive Neurons), and a production custom machine-learning model for VSOLV.",
    src: "/profile/slides/slide-05.jpg",
  },
  {
    number: "06",
    label: "Daily Systems",
    title: "Systems that run businesses daily",
    summary:
      "Multi-branch Salon Management Platform (Priya Natural Care), AI Fitness Model (Evvo Technologies Singapore), and MERIDIAN marketplace (Saudi Arabia).",
    src: "/profile/slides/slide-06.jpg",
  },
  {
    number: "07",
    label: "Testimonials",
    title: "What clients say",
    summary:
      "Direct feedback from Conroy Brown (Intuitive Neurons), Rahul (CEO, Cogniverse), and the management team at Priya Natural Care.",
    src: "/profile/slides/slide-07.jpg",
  },
  {
    number: "08",
    label: "Pricing",
    title: "Three ways to work with us",
    summary:
      "Transparent fixed-price models: Launch Sprint (₹60–80k · 10 days), Core MVP (₹2.5–4L · 45 days), and Growth Retainer (₹30–50k/mo).",
    src: "/profile/slides/slide-08.jpg",
  },
  {
    number: "09",
    label: "Contact",
    title: "Let's build something real",
    summary:
      "Direct studio contact details, Chennai office address, and 24-hour response commitment for scoping calls.",
    src: "/profile/slides/slide-09.jpg",
  },
];

export const PROFILE_DECKS: readonly ProfileDeck[] = [
  {
    id: "engineering-profile",
    title: "AI Engineering Company Profile",
    subtitle: "Capabilities, production AI work, testimonials, and fixed-scope pricing",
    meta: "PDF · 9 slides · 814 KB",
    href: "/profile/bizzzup-company-profile-2026.pdf",
    downloadName: "Bizzzup-AI-Labs-Company-Profile-2026.pdf",
    primary: true,
  },
  {
    id: "labs-growth-deck",
    title: "Bizzzup Labs — Growth & Commerce Deck",
    subtitle: "D2C AI commerce architecture, 4-industry overview, case studies, and entry sprints",
    meta: "PDF · 20 slides · 2.6 MB",
    href: "/profile/bizzzup-labs-growth-deck.pdf",
    downloadName: "Bizzzup-Labs-Growth-and-Commerce-Deck.pdf",
    primary: false,
  },
];

export const EXECUTIVE_FACTS = [
  { label: "Studio", value: "Bizzzup AI Labs" },
  { label: "Operating Since", value: "2021 (35+ brands served)" },
  { label: "Headquarters", value: "Panaiyur, Chennai, India" },
  { label: "Markets Served", value: "India · Singapore · Saudi Arabia · Germany" },
  { label: "Core Model", value: "Fixed scope · Friday demos · 100% client IP" },
  { label: "Leadership", value: "Suhail Ahmed & Edwin Swanith" },
] as const;

export const BUILD_DECISION_COMPARISON: readonly ComparisonRow[] = [
  {
    dimension: "Time to working software",
    inHouse: "3–6 months of hiring first",
    agency: "Weeks of scoping and SOWs",
    bizzzup: "A 45-day Core MVP or pilot",
  },
  {
    dimension: "Cost structure",
    inHouse: "Salaries before output",
    agency: "Hourly, open-ended billing",
    bizzzup: "Fixed-scope price agreed upfront",
  },
  {
    dimension: "Team on your problem",
    inHouse: "One or two generalists",
    agency: "Depends who is staffed",
    bizzzup: "Strategy, design, AI, and engineering",
  },
  {
    dimension: "Accountability",
    inHouse: "Split across roles",
    agency: "Shared with your PM",
    bizzzup: "One team owns the outcome",
  },
  {
    dimension: "AI capability",
    inHouse: "Rare and expensive to hire",
    agency: "Often subcontracted",
    bizzzup: "Built in-house: agents, voice, automation",
  },
  {
    dimension: "Cost of leaving",
    inHouse: "Severance and restart",
    agency: "Handover friction",
    bizzzup: "You keep code, IP, and roadmap",
  },
];

export const KICKOFF_GATES = [
  {
    step: "Day 1",
    title: "Kickoff",
    detail: "Access, goals, and success metrics agreed.",
  },
  {
    step: "Day 5",
    title: "First findings",
    detail: "Audit read-out: what is leaking, and why.",
  },
  {
    step: "Day 10",
    title: "Roadmap + quote",
    detail: "Prioritized plan with a fixed-scope price.",
  },
  {
    step: "Gate",
    title: "Your decision",
    detail: "Proceed to the build, or keep the roadmap. Your call.",
  },
] as const;
