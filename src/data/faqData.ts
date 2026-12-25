export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

/**
 * Shared AEO / GEO direct-answer FAQ entries.
 * Rendered visibly on the page in FAQ.tsx and referenced by JSON-LD in layout.tsx
 * so structured markup maintains 100% visible-content parity.
 * Every statement is strictly traceable to verified Bizzzup studio records.
 */
export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "what-bizzzup-builds",
    category: "Capabilities",
    question: "What does Bizzzup AI Labs build?",
    answer:
      "Bizzzup AI Labs is a product design and AI engineering studio based in Chennai, India. We design and ship production AI systems—including multi-agent workflows, voice AI assistants, RAG document intelligence platforms, and custom ML models—alongside full-stack web and mobile MVPs, POS/CRM operations software, UX consulting, and brand systems.",
  },
  {
    id: "track-record-industries",
    category: "Track record",
    question: "How long has Bizzzup been operating, and which industries do you serve?",
    answer:
      "We have delivered client work continuously since 2021 for more than 35 brands and engineering teams across four core industries: healthcare (such as Cogniverse and Priya Natural Care), edtech (Digival, Heydu, Evam Sideways), e-commerce and D2C (MERIDIAN in Saudi Arabia, Vaanature, Woooys.in), and manufacturing and B2B software (VSOLV, SLM Containers, Multi Techtools, Bidchemz).",
  },
  {
    id: "core-mvp-timeline-pricing",
    category: "Pricing & timeline",
    question: "How does Bizzzup's 45-day Core MVP work, and what are your engagement prices?",
    answer:
      "We offer three fixed-scope models agreed upfront after a 45-minute 1-on-1 discovery call: Launch Sprint (₹60–80k / ~$900 in 10 days for a landing page, analytics, and one working AI demo), Core MVP (₹2.5–4L / ~$3–5k in 45 days covering discovery, architecture, UX, full-stack web/mobile engineering, 1–2 AI features, QA, and launch), and Growth Retainer (₹30–50k/mo / ~$450/mo month-to-month). Every build includes a working demo every Friday.",
  },
  {
    id: "ip-code-ownership",
    category: "Ownership",
    question: "Who owns the source code, designs, and intellectual property?",
    answer:
      "You own 100% of the source code, design files, cloud accounts, models, and intellectual property from day one. We work on fixed-scope agreements with no hourly billing and no lock-in, and every engagement concludes with clean documentation and complete handover.",
  },
  {
    id: "ai-tech-stack",
    category: "Technology",
    question: "What AI frameworks, LLMs, and engineering stack do you use in production?",
    answer:
      "Our production systems use Google ADK, CrewAI, LangChain, and Model Context Protocol (MCP) for multi-agent orchestration; Google Gemini, Mistral, Perplexity, VAPI, Deepgram, Groq Whisper, and ElevenLabs for voice, OCR, and language pipelines; and Next.js, React, NestJS, Python Flask, PostgreSQL, MongoDB Atlas, OpenSearch, Redis, BullMQ, Docker, and Google Cloud Run for application infrastructure.",
  },
  {
    id: "global-delivery",
    category: "Markets",
    question: "Does Bizzzup work with international teams outside India?",
    answer:
      "Yes. While our studio is headquartered in Chennai, India, we actively deliver for clients across India, Singapore, Saudi Arabia (KSA), the USA, the UK, the UAE, and Europe—including multi-year AI product delivery for Intuitive Neurons (Germany), the MERIDIAN marketplace launched in Saudi Arabia, and custom AI model engineering for Evvo Technologies in Singapore.",
  },
  {
    id: "ux-brand-plus-ai",
    category: "Approach",
    question: "Can we hire Bizzzup for product UX, heuristic audits, or branding without an AI build?",
    answer:
      "Yes. Our practice started in 2021 with product UX consulting, heuristic evaluations, websites, SEO, and brand identity before expanding into full-stack AI engineering. Clients regularly start with a UX audit, product redesign, or Launch Sprint and expand into custom software or AI automation once the core workflows are proven.",
  },
  {
    id: "how-to-start",
    category: "Getting started",
    question: "How do we start a project with Bizzzup AI Labs?",
    answer:
      "Schedule a 45-minute 1-on-1 discovery call directly at https://calendly.com/uxd-suhail/discussion-45mins, send a brief through the contact form, email hello@bizzzup.com, or call/WhatsApp +91 9003 020 030. After the discovery call, we follow up with a clear two-page proposal covering fixed scope, weekly milestones, and price.",
  },
];
