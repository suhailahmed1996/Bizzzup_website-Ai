export interface ProjectDetails {
  name: string;
  slug: string;
  tagline: string;
  category: string;
  client?: string;
  image: string;
  imageLabel: string;
  image2: string;
  image2Label: string;
  tags: string[];
  liveUrl?: string;
  fullDetails: {
    overview: string;
    highlights: { label: string; value: string }[];
    techStack: { layer: string; tech: string }[];
    sections: { heading: string; body: string }[];
  };
}

export interface CaseStudy {
  id: string;
  client: string;
  sector: string;
  category: "AI & Automation" | "UX & Product" | "Branding & Strategy" | "E-Commerce & Web";
  year: string;
  title: string;
  summary: string;
  impact: string;
  deliverables: string[];
  challenge: string;
  solution: string;
  outcomes: string[];
  url?: string;
}

export interface TestimonialItem {
  kind: "quote" | "outcome";
  badge: string;
  quote: string;
  name: string;
  role?: string;
  company: string;
  accent: string;
  logo?: string;
}

export interface ClientLogoItem {
  name: string;
  sector: string;
  src: string;
  wide?: boolean;
  tall?: boolean;
}

export interface ClientGroup {
  sector: string;
  clients: string[];
}

export const PROJECTS: ProjectDetails[] = [
  {
    name: "MERIDIAN",
    slug: "meridian",
    tagline: "Global E-Commerce Marketplace Architecture",
    category: "E-Commerce",
    client: "Launched in Saudi Arabia",
    image: "/projects/meridian.jpeg",
    imageLabel: "Storefront",
    image2: "/projects/meridian-2.jpeg",
    image2Label: "Admin Console",
    tags: ["NestJS", "Next.js", "PostgreSQL", "OpenSearch", "BullMQ", "Redis", "TypeScript", "Docker", "Turborepo", "Nginx"],
    liveUrl: "https://ecommerce-api-895210689446.europe-west2.run.app",
    fullDetails: {
      overview:
        "MERIDIAN is a global e-commerce affiliate and marketplace platform built for vendors to sell physical products or redirect buyers to external merchants. Launched in Saudi Arabia with a multi-country schema from day one — engineered as a monorepo with 8 workspace packages, 4 applications, 12 domain modules, and ~111 API endpoints.",
      highlights: [
        { label: "API Endpoints", value: "~111" },
        { label: "DB Entities", value: "30" },
        { label: "State Machines", value: "9" },
        { label: "Unit Tests", value: "~400" },
      ],
      techStack: [
        { layer: "Backend", tech: "NestJS 10, TypeORM, SQLite (dev) / PostgreSQL (prod)" },
        { layer: "Frontend", tech: "Next.js 14 — Storefront, Vendor Portal, Admin Panel" },
        { layer: "Search", tech: "OpenSearch 2.13 (derived read model, per-country index)" },
        { layer: "Queue", tech: "BullMQ + Redis 7 — 9 queues (search-index, email, order)" },
        { layer: "Storage", tech: "S3-compatible (MinIO for dev)" },
        { layer: "Auth", tech: "JWT + Refresh Tokens (Passport.js), bcrypt, 7 RBAC roles" },
        { layer: "Monorepo", tech: "pnpm workspaces + Turborepo" },
        { layer: "Infra", tech: "Docker, Nginx reverse proxy (4 upstreams)" },
      ],
      sections: [
        {
          heading: "Modular Backend Architecture",
          body: "Single NestJS application with 12 bounded-context modules communicating via domain events (EventEmitter2). Port/Adapter pattern isolates payment and shipping integrations without coupling business logic to vendor APIs, backed by idempotency keys.",
        },
        {
          heading: "Three-App Frontend + Shared UI Kit",
          body: "Customer storefront (15 routes), vendor portal (17 routes), and admin panel (16 routes) sharing a 25+ component UI kit with SWR data fetching, tailored visual systems per role, and multi-currency readiness.",
        },
        {
          heading: "Commerce & Inventory State Machines",
          body: "9 explicit state machines govern products, offers, orders, payments, shipments, reviews, and eligibility. Stock is reserved on order creation, prices snapshot at checkout, and verified-purchase gates enforce review trust.",
        },
      ],
    },
  },
  {
    name: "MediConsult (Doctor AI)",
    slug: "doctor-ai",
    tagline: "AI Voice Healthcare & Consultation Platform",
    category: "Healthcare AI",
    client: "Cogniverse",
    image: "/projects/doctor-ai.jpeg",
    imageLabel: "Patient & Doctor App",
    image2: "/projects/doctor-ai-2.jpeg",
    image2Label: "Voice Call Routing",
    tags: ["VAPI", "Deepgram", "CrewAI", "Google Gemini", "MongoDB", "Socket.IO", "Microsoft Graph", "Twilio", "React", "Flask"],
    fullDetails: {
      overview:
        "An end-to-end digital healthcare ecosystem bridging patients and providers through AI-powered voice consultations, automated SOAP clinical drafting, intelligent scheduling, digital prescriptions, and real-time messaging.",
      highlights: [
        { label: "Feature Modules", value: "10" },
        { label: "Voice Engine", value: "VAPI" },
        { label: "Auth Roles", value: "2" },
        { label: "Deployment", value: "Docker" },
      ],
      techStack: [
        { layer: "Voice AI", tech: "VAPI (voice calling + routing), Deepgram (real-time STT)" },
        { layer: "AI / LLM", tech: "Google Generative AI, CrewAI multi-agent workflows" },
        { layer: "Frontend", tech: "React + Material UI, responsive, role-based UI" },
        { layer: "Backend", tech: "Microservices with API Gateway, Socket.IO real-time" },
        { layer: "Database", tech: "MongoDB (primary) + GridFS for medical records" },
        { layer: "Auth", tech: "Microsoft OAuth 2.0 (patient + doctor roles), JWT sessions" },
        { layer: "Comms", tech: "Twilio (SMS/voice), Microsoft Graph (Outlook calendar sync)" },
        { layer: "Infra", tech: "Docker containerization, horizontally scalable" },
      ],
      sections: [
        {
          heading: "AI Voice Consultations & Triage",
          body: "VAPI-integrated voice routing connects patients to available doctors using conversational AI logic, paired with live Deepgram speech-to-text transcription and automated follow-up scheduling.",
        },
        {
          heading: "Scheduling & Digital Prescriptions",
          body: "Real-time availability syncs with Outlook calendars via Microsoft Graph API. Prescriptions flow from consultation draft to doctor sign-off, structured SOAP note capture, PDF export, and SMS/email delivery.",
        },
        {
          heading: "Multi-Agent Clinical Workflows",
          body: "CrewAI agents extract structured vitals, patient history, and action items from conversations while GridFS and Socket.IO power secure document storage and real-time clinical messaging.",
        },
      ],
    },
  },
  {
    name: "Optima-Flow",
    slug: "optima-flow",
    tagline: "Visual ML & Quantisation Pipeline Studio",
    category: "AI Engineering",
    client: "Intuitive Neurons",
    image: "/projects/optimaflow.png",
    imageLabel: "Node Graph Builder",
    image2: "/projects/optimaflow-2.png",
    image2Label: "Training & Tuning Flow",
    tags: ["React", "TypeScript", "Node Graph", "MLOps", "Quantisation", "Model Evaluation"],
    fullDetails: {
      overview:
        "Optima-Flow is a node-based visual machine learning workbench built with Intuitive Neurons. It enables teams to compose datasets, training runs, quantisation variants, sensitivity analysis, and medical evaluation metrics on an interactive canvas with Dev/User mode switching.",
      highlights: [
        { label: "Workflow Paradigm", value: "Visual DAG" },
        { label: "Modes", value: "Dev / User" },
        { label: "Evaluation", value: "F1 Score" },
        { label: "Outputs", value: "CSV + Paper" },
      ],
      techStack: [
        { layer: "Canvas UI", tech: "Interactive node-graph workspace with zoom, undo/redo, and templates" },
        { layer: "ML Modules", tech: "Data loaders, model building, Phase 1/2 quantisation & training" },
        { layer: "Evaluation", tech: "Sensitivity, specificity, F1 score, threshold tuning, confusion matrix" },
        { layer: "Reporting", tech: "One-click Whitepaper generation & CSV metrics export" },
      ],
      sections: [
        {
          heading: "Visual Machine Learning Canvas",
          body: "Engineers connect modular nodes—from dataset ingestion and trainers to quantisation tuners and predictors—visually inspecting intermediate stats, metrics, and predictions without boilerplate scripts.",
        },
        {
          heading: "Dual Dev & User Mode UX",
          body: "A top-level toggle transitions seamlessly between deep engineering controls and simplified operator workflows, making model experimentation accessible across cross-functional teams.",
        },
        {
          heading: "Clinical & Analytical Readiness",
          body: "Dedicated medical evaluation blocks compute sensitivity, specificity, and confusion matrices directly in-flow, outputting structured whitepaper summaries and CSV datasets.",
        },
      ],
    },
  },
  {
    name: "Salon Operations Suite",
    slug: "saloon",
    tagline: "Multi-Branch POS, Inventory & CRM Platform",
    category: "Enterprise SaaS",
    client: "Priya Natural Care",
    image: "/projects/saloon.jpeg",
    imageLabel: "Staff Performance",
    image2: "/projects/saloon-2.jpeg",
    image2Label: "Growth Analytics",
    tags: ["React 18", "Vite", "Ant Design", "Zustand", "Flask", "MongoDB Atlas", "Redis", "Google Cloud Run", "Docker"],
    liveUrl: "https://saloon-management-system-895210689446.europe-west2.run.app",
    fullDetails: {
      overview:
        "A production multi-branch salon and wellness management platform unifying POS billing, real-time inventory, CRM, staff attendance and commissions, and branch analytics. Deployed on Google Cloud Run across 7 branches, serving 600+ active customers in version 20.",
      highlights: [
        { label: "Branches", value: "7" },
        { label: "Customers", value: "600+" },
        { label: "DB Collections", value: "30+" },
        { label: "Production", value: "v20" },
      ],
      techStack: [
        { layer: "Frontend", tech: "React 18 + Vite, Ant Design 6, Zustand, TanStack Query" },
        { layer: "Charts", tech: "Recharts, React Hook Form, Framer Motion, Day.js" },
        { layer: "Backend", tech: "Flask 3, MongoEngine ODM, PyJWT + bcrypt auth" },
        { layer: "Database", tech: "MongoDB Atlas (cloud), 30+ collections" },
        { layer: "Cache", tech: "Redis 5 (in-memory fallback)" },
        { layer: "PDF", tech: "ReportLab — GST invoice generation" },
        { layer: "Deploy", tech: "Google Cloud Run (europe-west2), Docker multi-stage build" },
        { layer: "Auth", tech: "JWT — Owner, Manager, Staff roles with branch isolation" },
      ],
      sections: [
        {
          heading: "Point of Sale & Real-Time Inventory",
          body: "Unified checkout across services, packages, products, memberships, and prepaid balances. Low-stock alerts trigger at <=5 units, quantities deduct automatically, manager approval codes govern discounts, and ReportLab generates GST-compliant invoices.",
        },
        {
          heading: "Staff Commissions & Service Recovery",
          body: "Tracks attendance check-ins, leave requests, cross-branch assignments, and per-sale commissions alongside customer loyalty histories, missed enquiries, and complaint resolution.",
        },
        {
          heading: "Executive Branch Analytics",
          body: "Surfaces revenue trends, top performers, customer lifecycle metrics, and expense tracking with per-branch and custom date filtering.",
        },
      ],
    },
  },
  {
    name: "Legal Assistant (Lawyer AI)",
    slug: "lawyer-ai",
    tagline: "Multi-Agent Legal Document Intelligence",
    category: "Legal Tech",
    image: "/projects/lawyer-ai.png",
    imageLabel: "OCR & Translation",
    image2: "/projects/lawyer-ai-2.png",
    image2Label: "Workspace Portal",
    tags: ["React 19", "Vite", "Flask", "CrewAI", "LangChain", "Google Gemini", "Perplexity", "Mistral", "SQLite", "Google OAuth"],
    liveUrl: "https://legal-assistant-frontend-895210689446.us-central1.run.app",
    fullDetails: {
      overview:
        "An AI-powered legal intelligence platform for clause extraction, side-by-side contract comparison, scanned document OCR and translation, and Indian Kanoon case-law discovery — orchestrated by 4+ specialized CrewAI agent teams across Gemini, Perplexity, and Mistral.",
      highlights: [
        { label: "AI Crews", value: "4+" },
        { label: "LLM Providers", value: "3" },
        { label: "Input Formats", value: "PDF + Img" },
        { label: "Case Index", value: "Kanoon" },
      ],
      techStack: [
        { layer: "Frontend", tech: "React 19, Vite, MUI + React Bootstrap, Axios" },
        { layer: "Backend", tech: "Python 3.10+, Flask, Flask-Session, Flask-Limiter" },
        { layer: "AI Agents", tech: "CrewAI (4 specialized crews: compare, list, suggestion, PDF)" },
        { layer: "LLMs", tech: "Google Gemini (primary), Perplexity (research), Mistral (OCR)" },
        { layer: "Orchestration", tech: "LangChain — agent coordination and chain management" },
        { layer: "Database", tech: "SQLAlchemy — SQLite (dev) / PostgreSQL (prod)" },
        { layer: "Auth", tech: "Google OAuth, JWT, Flask sessions" },
        { layer: "Case Law", tech: "Indian Kanoon API integration" },
      ],
      sections: [
        {
          heading: "OCR, Translation & Document Diffing",
          body: "Mistral OCR processes scanned regional PDFs and images, enabling side-by-side multilingual translation and structural diffing of contract revisions.",
        },
        {
          heading: "Multi-Agent CrewAI Workflows",
          body: "Four specialized agent crews handle document comparison, clause listing, risk suggestions, and deep PDF querying with Gemini and Perplexity research synthesis.",
        },
        {
          heading: "Integrated Case Law Discovery",
          body: "Direct Indian Kanoon API search surfaces relevant precedents alongside active documents without context switching.",
        },
      ],
    },
  },
  {
    name: "Caption CC",
    slug: "caption-cc",
    tagline: "Code-Switching Subtitle & AI Dubbing Engine",
    category: "AI Media",
    image: "/projects/caption-cc.png",
    imageLabel: "Speech-to-Text Pipeline",
    image2: "/projects/caption-cc-2.png",
    image2Label: "Subtitle Editor",
    tags: ["React 18", "TypeScript", "Vite", "Node.js", "Express", "MongoDB", "Groq Whisper", "Google Gemini", "ElevenLabs", "FFmpeg"],
    fullDetails: {
      overview:
        "Caption CC converts Tamil-English code-switched video into clean English subtitles and optional AI-dubbed audio tracks. A 5-stage caption pipeline and 7-stage dubbing pipeline process direct uploads up to 500 MB or YouTube URLs end to end.",
      highlights: [
        { label: "Caption Stages", value: "5" },
        { label: "Dubbing Stages", value: "7" },
        { label: "Max Duration", value: "10 min" },
        { label: "Exports", value: "SRT/VTT/MP4" },
      ],
      techStack: [
        { layer: "Frontend", tech: "React 18, TypeScript, Vite, Tailwind CSS" },
        { layer: "Backend", tech: "Node.js 18+, Express, TypeScript" },
        { layer: "Database", tech: "MongoDB — jobs, segments, usage, user_access" },
        { layer: "STT", tech: "Groq Whisper (whisper-large-v3-turbo), ElevenLabs Scribe" },
        { layer: "LLM", tech: "Google Gemini 2.5 Flash — code-switch correction + translation" },
        { layer: "TTS / Dub", tech: "ElevenLabs eleven_multilingual_v2" },
        { layer: "Media", tech: "FFmpeg (audio extraction, video merge), yt-dlp" },
        { layer: "Auth", tech: "Google OAuth 2.0 via Passport.js" },
      ],
      sections: [
        {
          heading: "5-Stage Code-Switching Caption Pipeline",
          body: "Ingests media -> extracts 16kHz mono WAV via FFmpeg -> transcribes via Groq Whisper -> corrects Tamil-English code-switching and translates via Gemini -> exports editable SRT, VTT, or burned-in MP4 with Server-Sent Events progress.",
        },
        {
          heading: "7-Stage AI Dubbing Pipeline",
          body: "Synthesizes translated segments with ElevenLabs multilingual voice models, assembles timed audio tracks with FFmpeg, and merges dubbed tracks back into video cleanly.",
        },
      ],
    },
  },
  {
    name: "DesignT",
    slug: "designt",
    tagline: "Conversational AI Apparel Design & Commerce",
    category: "AI Commerce",
    image: "/projects/designt.png",
    imageLabel: "AI Design Studio",
    image2: "/projects/designt-2.png",
    image2Label: "Commerce Storefront",
    tags: ["Next.js 15", "App Router", "Tailwind CSS", "Zustand", "TypeScript", "Gemini Vision", "Supabase", "Cloudinary", "Razorpay"],
    liveUrl: "https://www.designt.in",
    fullDetails: {
      overview:
        "DesignT is a conversational AI t-shirt design studio powered by Gemini Vision. Customers describe ideas in natural language, upload up to 3 reference images, preview live placements across sizes and colors, and complete checkout via Razorpay.",
      highlights: [
        { label: "AI Engine", value: "Gemini" },
        { label: "Colorways", value: "5" },
        { label: "Sizing", value: "XS-3XL" },
        { label: "Checkout", value: "4 Steps" },
      ],
      techStack: [
        { layer: "Frontend", tech: "Next.js 15 App Router, Tailwind CSS, TypeScript" },
        { layer: "State", tech: "Zustand with localStorage persistence" },
        { layer: "AI", tech: "Google Gemini Vision — text + reference image synthesis" },
        { layer: "Database", tech: "Supabase (PostgreSQL) — orders, users, design history" },
        { layer: "Media", tech: "Cloudinary — asset optimization and delivery" },
        { layer: "Payments", tech: "Razorpay (prepaid discount + Cash on Delivery)" },
        { layer: "Hosting", tech: "Vercel edge deployment" },
      ],
      sections: [
        {
          heading: "Conversational Creative Loop",
          body: "Users refine graphics iteratively in natural language alongside style-transfer reference uploads, persisting design history automatically across sessions.",
        },
        {
          heading: "Live Mockup & Razorpay Checkout",
          body: "Instant scale and placement controls preview on 5 curated fabric colors before flowing through a 4-step Supabase + Razorpay order pipeline.",
        },
      ],
    },
  },
];

export * from "./trackRecord";
