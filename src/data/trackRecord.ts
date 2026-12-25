import type {
  CaseStudy,
  ClientGroup,
  ClientLogoItem,
  TestimonialItem,
} from "./bizzzupData";

/**
 * Track record content. Every figure here is traceable to the company decks
 * (2024 profile, 2026 company deck, Bizzzup Labs deck) or the project list.
 * Do not add metrics that are not in those sources.
 */

export const STUDIO_METRICS = [
  { value: "2021", label: "Shipping since", ariaLabel: "Delivering client work since 2021" },
  { value: "35+", label: "Brands served", ariaLabel: "More than 35 brands and teams served" },
  { value: "4", label: "Core industries", ariaLabel: "4 core industries served" },
  { value: "6", label: "Global markets", ariaLabel: "6 active markets: India, Singapore, KSA, USA, UK, UAE" },
] as const;

export interface TrackRecordMilestone {
  period: string;
  title: string;
  summary: string;
  tags: string[];
}

export const TRACK_RECORD: TrackRecordMilestone[] = [
  {
    period: "2021",
    title: "Foundations in web and UX",
    summary:
      "Website, SEO and paid search for SLM Containers. UX consulting, team training and process setup for Siam Computing.",
    tags: ["Web & SEO", "UX consulting"],
  },
  {
    period: "2022",
    title: "Brand and business building",
    summary:
      "Brand, website, SEO and trademark registration for Multi Techtools. Brand strategy for Veeramani's cookie brand. Identity work for SDR Groups and Al Habeeb.",
    tags: ["Branding", "Web", "Trademark"],
  },
  {
    period: "2023",
    title: "Product UX and design retainers",
    summary:
      "UX consulting for VSOLV and Digival. Brand and website UX for Intuitive Neurons. Retainers for Evam Sideways and SilverCord. Strategy for Fallen Fruits and Daily Dozen.",
    tags: ["Product UX", "Retainers", "Strategy"],
  },
  {
    period: "2024",
    title: "Websites and audits for AI companies",
    summary:
      "Website and UI/UX design for energetic.ai. A structured heuristic evaluation for Dropp.",
    tags: ["UI/UX", "Heuristic audits"],
  },
  {
    period: "Today",
    title: "Production AI platforms",
    summary:
      "MediConsult voice assistant for Cogniverse. Multi-branch operations platform for Priya Natural Care. The MERIDIAN marketplace in Saudi Arabia. Custom ML for VSOLV. An AI note editor for Intuitive Neurons.",
    tags: ["Voice AI", "Operations software", "Custom ML"],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "intuitive-neurons",
    client: "Intuitive Neurons",
    sector: "AI & Deep Tech · Germany",
    category: "AI & Automation",
    year: "Since 2023",
    title: "Brand, product UX and AI software for a German deep-tech company",
    summary:
      "A partnership that began with brand identity and website UX and grew into AI product delivery: GPT-agent mind-mapping, a visual ML workbench, and an AI note editor taken from concept to working product.",
    impact: "Multi-year partner",
    deliverables: ["Brand identity", "Website UX", "GPT agent mind-mapping", "Optima-Flow interface", "AI note editor"],
    challenge:
      "Intuitive Neurons works on technically complex AI: model quantisation, evaluation and LLM pipelines. That work needed interfaces both engineers and non-technical operators could use.",
    solution:
      "We established the brand and website, then joined product delivery. We designed Optima-Flow's node-based ML canvas with separate developer and user modes, and built the AI note editor end to end with weekly demos.",
    outcomes: [
      "AI note editor delivered from concept to working product, with progress shown every week",
      "Optima-Flow canvas brings dataset, training, quantisation and evaluation steps into one workflow",
      "Brand and website live at intuitiveneurons.com",
    ],
    url: "https://intuitiveneurons.com",
  },
  {
    id: "cogniverse",
    client: "Cogniverse",
    sector: "Healthcare AI",
    category: "AI & Automation",
    year: "In production",
    title: "MediConsult: an AI voice assistant for clinical coordination",
    summary:
      "Voice consultations, appointment scheduling, prescriptions and patient messaging in one platform, built for a healthcare client whose doctors were losing clinical hours to coordination.",
    impact: "Shipped production-ready, on time",
    deliverables: ["VAPI voice routing", "Deepgram transcription", "CrewAI workflows", "Patient and doctor apps"],
    challenge:
      "Every consultation carried administrative overhead: booking calls, prescription paperwork and follow-up reminders that took time away from patients.",
    solution:
      "We built AI voice-consultation workflows with intelligent doctor routing, multi-agent processing with CrewAI and Gemini, Outlook calendar sync, digital prescriptions, and role-based access for patients and doctors.",
    outcomes: [
      "Voice consultations, scheduling and prescriptions handled in one system",
      "Real-time patient–doctor messaging with secure document storage",
      "Delivered production-ready and on schedule, as confirmed by the client's CEO",
    ],
  },
  {
    id: "priya-natural-care",
    client: "Priya Natural Care",
    sector: "Multi-branch wellness & salon",
    category: "UX & Product",
    year: "In production",
    title: "One operating platform for a multi-branch salon and wellness business",
    summary:
      "Billing, inventory, appointments, staff and reporting moved from branch-by-branch habits onto a single cloud platform, now in its twentieth production release.",
    impact: "7 branches · v20 in production",
    deliverables: ["POS & GST billing", "Inventory & stock alerts", "CRM & loyalty", "Branch dashboards"],
    challenge:
      "Each branch ran on its own spreadsheets and routines, which made stock, commissions and daily reporting slow to reconcile.",
    solution:
      "We designed and engineered a role-based platform on Google Cloud Run and MongoDB Atlas: POS billing with GST invoices, real-time stock with low-stock alerts, manager-approved discounts, staff attendance and commissions, and branch-level dashboards.",
    outcomes: [
      "7 branches and 600+ active customers on one platform",
      "Daily reporting cut from hours to minutes, in the client's own words",
      "30+ data collections maintained across 20 production releases",
    ],
  },
  {
    id: "vsolv",
    client: "VSOLV",
    sector: "Enterprise software",
    category: "UX & Product",
    year: "Since 2023",
    title: "Vendor module redesign, CRM ideation and a custom ML model",
    summary:
      "We started as UX consultants on VSOLV's vendor module and CRM concepts. Later, they asked us to design and deliver a custom machine-learning model for their business.",
    impact: "From UX consulting to production ML",
    deliverables: ["UX consulting", "Vendor module redesign", "CRM ideation", "Custom ML model"],
    challenge:
      "Vendor workflows had grown complex. The team needed a clearer CRM direction and a model built around their own data.",
    solution:
      "UX consulting to restructure the vendor module, CRM ideation and concepts, then end-to-end development and deployment of a custom ML model.",
    outcomes: [
      "Vendor module redesign delivered as part of the UX engagement",
      "CRM concept direction defined for the product team",
      "Custom ML model delivered production-ready",
    ],
  },
  {
    id: "evvo-singapore",
    client: "Evvo Technologies",
    sector: "Fitness technology · Singapore",
    category: "AI & Automation",
    year: "In development",
    title: "Custom AI fitness model for a Singapore technology company",
    summary:
      "An engagement to design and build a custom fitness model for a Singapore-based technology company.",
    impact: "International engagement",
    deliverables: ["Model design", "Model development", "Validation", "Platform integration"],
    challenge:
      "The client needed a fitness-specific model, not a general-purpose AI service.",
    solution:
      "Model design, development and validation, scoped to the client's platform requirements.",
    outcomes: [
      "Custom model scoped to the client's platform",
      "Extends our delivery work to Singapore",
    ],
  },
  {
    id: "digival",
    client: "Digival",
    sector: "Edutech",
    category: "UX & Product",
    year: "2023",
    title: "Gradebook ideation and design for an education platform",
    summary:
      "A UX consulting engagement to conceive and design a gradebook for Digival's education software.",
    impact: "Gradebook UX",
    deliverables: ["UX consulting", "Product ideation", "Gradebook interface", "Information architecture"],
    challenge:
      "Grading across terms, criteria and weightings is easy to get wrong in dense tables.",
    solution:
      "We mapped how educators grade and report, then designed the gradebook around those workflows.",
    outcomes: [
      "Gradebook concept and interface design delivered",
      "Grading and reporting flows mapped from real educator workflows",
    ],
  },
  {
    id: "siam-computing",
    client: "Siam Computing",
    sector: "Software product studio",
    category: "UX & Product",
    year: "2021",
    title: "UX consulting, team training and internal process setup",
    summary:
      "We helped Siam Computing's teams strengthen their UX practice: consulting on live work, training team members, and setting up internal design processes.",
    impact: "UX capability building",
    deliverables: ["UX consulting", "Team training", "Process setup"],
    challenge:
      "Fast-moving delivery teams needed a consistent way to run research, design and handoff.",
    solution:
      "Hands-on consulting on active projects, structured UX training, and a documented internal process from discovery to handoff.",
    outcomes: [
      "Internal UX process set up for discovery, design and handoff",
      "Hands-on UX training for in-house teams",
    ],
  },
  {
    id: "dropp",
    client: "Dropp",
    sector: "Consumer technology",
    category: "UX & Product",
    year: "2024",
    title: "Heuristic evaluation of a consumer product",
    summary:
      "A structured heuristic evaluation of Dropp's product, identifying usability issues and ranking them by severity.",
    impact: "Prioritised UX fixes",
    deliverables: ["Heuristic evaluation", "Severity ranking", "Recommendations"],
    challenge:
      "The team needed an objective view of where the product experience was creating friction.",
    solution:
      "We reviewed the core journeys against established usability heuristics and documented each issue with its severity and a recommended fix.",
    outcomes: [
      "Usability issues documented and ranked by severity",
      "Recommendations handed to the product team, ready to act on",
    ],
  },
  {
    id: "energetic-ai",
    client: "Energetic.ai",
    sector: "Artificial intelligence",
    category: "UX & Product",
    year: "2024",
    title: "Website and UI/UX design for an AI company",
    summary:
      "Website and UI/UX design for energetic.ai, presenting a technical AI offering clearly to business buyers.",
    impact: "Website & UI/UX",
    deliverables: ["Website design", "UI/UX design", "Information architecture"],
    challenge:
      "A technical product had to be explained to buyers who would not read the documentation.",
    solution:
      "We structured the site around buyer questions and designed the interface to make the product's value clear in a few screens.",
    outcomes: [
      "Website information architecture and visual design delivered",
      "UI/UX design delivered for the product",
    ],
  },
  {
    id: "multi-techtools",
    client: "Multi Techtools",
    sector: "Industrial tooling",
    category: "E-Commerce & Web",
    year: "Since 2022",
    title: "Brand, website, SEO and trademark for an industrial tools supplier",
    summary:
      "One continuous engagement covering brand identity, website design, SEO and maintenance, and trademark registration.",
    impact: "Brand through to trademark",
    deliverables: ["Branding", "Website design", "SEO & maintenance", "Trademark registration"],
    challenge:
      "A traditional industrial business needed a credible digital presence and protection for its brand.",
    solution:
      "We created the brand identity, designed and maintain multitechtools.in, run SEO, and handled the trademark registration.",
    outcomes: [
      "Brand identity and website live at multitechtools.in",
      "Ongoing SEO and site maintenance",
      "Trademark registration handled end to end",
    ],
    url: "https://multitechtools.in",
  },
  {
    id: "slm-containers",
    client: "SLM Containers",
    sector: "Industrial containers",
    category: "E-Commerce & Web",
    year: "2021",
    title: "Website, SEO and paid search for an industrial container company",
    summary:
      "Website design, SEO and paid keyword advertising for an industrial container solutions business.",
    impact: "Web, SEO & paid search",
    deliverables: ["Website design", "SEO", "Paid keyword ads"],
    challenge:
      "B2B buyers search for specific container solutions, so the business had to be found for the right terms.",
    solution:
      "We designed slmcontainers.com around product specifications and ran SEO alongside paid keyword campaigns.",
    outcomes: [
      "Website live at slmcontainers.com",
      "SEO and paid keyword campaigns managed",
    ],
    url: "https://slmcontainers.com",
  },
  {
    id: "consumer-food-brands",
    client: "Fallen Fruits, Veeramani & Daily Dozen",
    sector: "Consumer food brands",
    category: "Branding & Strategy",
    year: "2022–2023",
    title: "Business and brand strategy for three consumer food brands",
    summary:
      "New-business and brand strategy for a dry fruits and nuts brand and a cookie brand, and a digital strategy for a peanut butter brand.",
    impact: "3 food brands",
    deliverables: ["Business strategy", "Brand strategy", "Digital strategy"],
    challenge:
      "Each brand was entering a crowded category and needed a clear position before spending on marketing.",
    solution:
      "We defined positioning and brand direction for Fallen Fruits and Veeramani, and a digital strategy for Daily Dozen.",
    outcomes: [
      "Brand and business strategy for Fallen Fruits and Veeramani",
      "Digital strategy for Daily Dozen",
    ],
  },
  {
    id: "vaanature-woooys",
    client: "Vaanature & Woooys.in",
    sector: "D2C e-commerce",
    category: "E-Commerce & Web",
    year: "2023",
    title: "Brand identity and e-commerce design for D2C brands",
    summary:
      "Brand identity, logo and e-commerce website for Vaanature, and e-commerce interface design for Woooys.in.",
    impact: "Brand & storefront",
    deliverables: ["Branding & logo", "E-commerce website", "Interface design"],
    challenge:
      "Both brands needed storefronts that felt like their own, not a template.",
    solution:
      "We built Vaanature's identity and online store, and designed a simple, engaging shopping interface for Woooys.in.",
    outcomes: [
      "Branding, logo and e-commerce website for Vaanature",
      "E-commerce interface design for Woooys.in",
    ],
  },
  {
    id: "evam-silvercord",
    client: "Evam Sideways & SilverCord",
    sector: "Training & furniture",
    category: "Branding & Strategy",
    year: "2023",
    title: "Design and digital marketing retainers",
    summary:
      "Ongoing branding and graphic design for Evam Sideways, and creatives, social media and website design for SilverCord Furniture.",
    impact: "Design retainers",
    deliverables: ["Design retainer", "Campaign creatives", "Social media", "Website design"],
    challenge:
      "Both businesses needed steady, on-brand creative output without managing a large agency.",
    solution:
      "We worked as an embedded design partner on retainer, delivering creative, social and web work month after month.",
    outcomes: [
      "Branding and graphic design retainer for Evam Sideways",
      "Creatives, social media and website design for SilverCord",
    ],
  },
];

export const CLIENT_GROUPS: ClientGroup[] = [
  {
    sector: "AI, SaaS & Technology",
    clients: [
      "Intuitive Neurons",
      "Cogniverse",
      "Energetic.ai",
      "Evvo Technologies",
      "VSOLV",
      "Siam Computing",
      "Digival",
      "Dropp",
      "Heydu",
      "Design Ekrit",
    ],
  },
  {
    sector: "E-Commerce & Consumer Brands",
    clients: [
      "MERIDIAN (KSA)",
      "Vaanature",
      "Woooys.in",
      "Hyfrsh",
      "PhoenixNow.shop",
      "Rose Biscuits (Veeramani)",
      "Victory",
      "Daily Dozen",
      "Fallen Fruits",
      "Manvar.co",
      "Leasy",
      "Paleech",
    ],
  },
  {
    sector: "Industrial, B2B & Trade",
    clients: [
      "SLM Containers",
      "Multi Techtools",
      "HS Control & Systems",
      "Saleem Group",
      "Bidchemz",
      "Chennai2China",
      "Anevy Chemicals",
      "Diya Pharma",
      "Al Saraa",
      "Arasan LLC",
    ],
  },
  {
    sector: "Services, Legal & Lifestyle",
    clients: [
      "Priya Natural Care",
      "Evam Sideways",
      "SilverCord Furniture",
      "Sentinel Law Association",
      "ThePBJT.com",
      "Flightferry",
      "SDR Groups",
      "Al Habeeb",
    ],
  },
];

export const CLIENT_LOGOS: ClientLogoItem[] = [
  { name: "Intuitive Neurons", sector: "AI & deep tech", src: "/clients/intuitive-neurons.png" },
  { name: "VSOLV", sector: "Enterprise software", src: "/clients/vsolv.png" },
  { name: "HS Control & Systems", sector: "Industrial automation", src: "/clients/hs-control.png" },
  { name: "Digival", sector: "Edutech", src: "/clients/digival.png" },
  { name: "Dropp", sector: "Consumer technology", src: "/clients/dropp.png" },
  { name: "Evam Sideways", sector: "Corporate training", src: "/clients/sideways.png", tall: true },
  { name: "PBJT", sector: "Research & policy", src: "/clients/pbjt.png" },
  { name: "Heydu", sector: "Edutech", src: "/clients/heydu.png" },
  { name: "Victory", sector: "Consumer brand", src: "/clients/victory.png" },
  { name: "Saleem Group", sector: "Distribution & retail", src: "/clients/saleem-group.png", wide: true },
  { name: "SilverCord", sector: "Furniture", src: "/clients/silvercord.png" },
  { name: "Multi Techtools", sector: "Industrial tooling", src: "/clients/multi-techtools.png" },
  { name: "Bidchemz", sector: "B2B chemicals", src: "/clients/bidchemz.png" },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    kind: "quote",
    badge: "Client testimonial",
    quote:
      "Bizzzup took our AI note editor from concept to a working product, with visible progress every single week. They build fast, and they build properly.",
    name: "Conroy Brown",
    company: "Intuitive Neurons",
    accent: "var(--color-accent-1)",
    logo: "/clients/intuitive-neurons.png",
  },
  {
    kind: "quote",
    badge: "Client testimonial",
    quote:
      "They delivered our healthcare voice assistant production-ready — consultations, scheduling, prescriptions. It works, and it shipped on time.",
    name: "Rahul",
    role: "CEO",
    company: "Cogniverse",
    accent: "var(--color-accent-2)",
  },
  {
    kind: "quote",
    badge: "Client testimonial",
    quote:
      "All four branches now run on one system — billing, stock, appointments, staff. What took us hours every day now takes minutes.",
    name: "Management team",
    company: "Priya Natural Care",
    accent: "var(--color-accent-3)",
  },
  {
    kind: "outcome",
    badge: "Engagement summary",
    quote:
      "Engaged first for UX consulting on the vendor module and CRM concepts, then trusted to design and deliver a production-ready custom machine-learning model.",
    name: "VSOLV",
    role: "Enterprise software",
    company: "VSOLV",
    accent: "var(--color-accent-1)",
    logo: "/clients/vsolv.png",
  },
  {
    kind: "outcome",
    badge: "Engagement summary",
    quote:
      "Brand identity, website, SEO and maintenance, and trademark registration, delivered as one continuous engagement since 2022.",
    name: "Multi Techtools",
    role: "Industrial tooling",
    company: "Multi Techtools",
    accent: "var(--color-accent-2)",
    logo: "/clients/multi-techtools.png",
  },
  {
    kind: "outcome",
    badge: "Engagement summary",
    quote:
      "A custom AI fitness model for a Singapore-based technology company, scoped and built to the client's platform requirements.",
    name: "Evvo Technologies",
    role: "Singapore",
    company: "Evvo Technologies",
    accent: "var(--color-accent-3)",
  },
];

export const ENGAGEMENT_MODELS = [
  {
    name: "Launch Sprint",
    price: "₹60–80k",
    altPrice: "~$900 · 10 days",
    badge: "Validate",
    featured: false,
    description: "Test demand with a working page and one AI feature before you commit to a full build.",
    features: [
      "Landing page with waitlist",
      "Analytics set up from day one",
      "One working AI feature demo",
      "A clear signal before you build",
    ],
  },
  {
    name: "Core MVP",
    price: "₹2.5–4L",
    altPrice: "~$3–5k · 45 days",
    badge: "Most popular",
    featured: true,
    description: "Your AI-ready product, designed, built and live in 45 days.",
    features: [
      "Web and mobile apps",
      "Authentication, payments and deployment",
      "One to two AI features",
      "A working demo every Friday",
    ],
  },
  {
    name: "Growth Retainer",
    price: "₹30–50k/mo",
    altPrice: "~$450/mo · ongoing",
    badge: "Ongoing",
    featured: false,
    description: "Keep improving the product after launch with the team that built it.",
    features: [
      "Iterations and new features",
      "Fixes and monitoring",
      "Priority response",
      "Month to month, no lock-in",
    ],
  },
] as const;

export interface TeamMember {
  name: string;
  fullName: string;
  initial: string;
  role: string;
  bio: string;
  gradient: string;
  ringColor: string;
  image?: string;
  linkedin?: string;
  focus: readonly string[];
}

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    name: "Suhail Ahmed",
    fullName: "Suhail Ahmed",
    initial: "SA",
    role: "Founder · Principal Design",
    bio: "Leads product strategy, UX architecture and visual systems. Has led the studio's client engagements since 2021.",
    gradient: "linear-gradient(135deg, #2997FF 0%, #30D158 100%)",
    ringColor: "#2997FF",
    linkedin: "https://www.linkedin.com/in/suhailahmed1996/",
    focus: ["Product Strategy", "UX Systems", "Brand"],
  },
  {
    name: "Edwin Swanith",
    fullName: "Edwin Swanith",
    initial: "ES",
    role: "Co-Founder · AI/ML",
    bio: "Leads AI and machine-learning engineering: multi-agent systems, voice AI architectures and production ML pipelines.",
    gradient: "linear-gradient(135deg, #38BDF8 0%, #2997FF 100%)",
    ringColor: "#38BDF8",
    linkedin: "https://www.linkedin.com/in/edwinswanith/",
    focus: ["Multi-Agent AI", "Voice & RAG", "ML Pipelines"],
  },
  {
    name: "Kishore",
    fullName: "Kishore",
    initial: "K",
    role: "AI Engineer",
    bio: "Builds retrieval platforms, model evaluation workflows and inference back ends.",
    gradient: "linear-gradient(135deg, #8E7DFF 0%, #2997FF 100%)",
    ringColor: "#8E7DFF",
    focus: ["RAG Systems", "Evaluations", "Backend"],
  },
  {
    name: "Vikram",
    fullName: "Vikram",
    initial: "V",
    role: "AI Engineer",
    bio: "Builds voice interfaces, media automation pipelines and full-stack AI integrations.",
    gradient: "linear-gradient(135deg, #30D158 0%, #38BDF8 100%)",
    ringColor: "#30D158",
    focus: ["Voice Interfaces", "Media Pipelines", "Full-Stack"],
  },
];
