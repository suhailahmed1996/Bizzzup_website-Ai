import {
  PROJECTS,
  CASE_STUDIES,
  TRACK_RECORD,
  ENGAGEMENT_MODELS,
  TEAM_MEMBERS,
  TESTIMONIALS,
  CLIENT_GROUPS,
} from "@/data/bizzzupData";
import { FAQ_ITEMS } from "@/data/faqData";
import {
  BUILD_DECISION_COMPARISON,
  EXECUTIVE_FACTS,
  KICKOFF_GATES,
} from "@/data/companyProfile";
import { DISCOVERY_CALL_URL, WHATSAPP_DISPLAY } from "@/lib/links";

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface ContextReplyResult {
  text: string;
  suggestLead: boolean;
  detectedEmail?: string;
  detectedPhone?: string;
  followUps?: string[];
}

const EMAIL_RE = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i;
const PHONE_RE = /(?:\+?\d[\d\s().-]{7,16}\d)/;

export function extractContactDetails(messages: ChatTurn[]): {
  email?: string;
  phone?: string;
} {
  let email: string | undefined;
  let phone: string | undefined;

  for (const m of messages) {
    if (m.role !== "user") continue;
    const emailMatch = m.content.match(EMAIL_RE);
    if (emailMatch) email = emailMatch[0];
    const phoneMatch = m.content.match(PHONE_RE);
    if (phoneMatch) {
      const digits = phoneMatch[0].replace(/\D/g, "");
      if (digits.length >= 8 && digits.length <= 15) {
        phone = phoneMatch[0].trim();
      }
    }
  }
  return { email, phone };
}

export function detectLeadIntent(text: string): boolean {
  return /\b(price|pricing|cost|budget|quote|estimate|proposal|hire|build|mvp|sprint|retainer|call|meeting|schedule|book|calendly|whatsapp|contact|email|phone|reach|talk|discuss|project|startup|automate|redesign|audit|need|looking for|want to)\b/i.test(
    text,
  );
}

interface KnowledgeEntry {
  id: string;
  keywords: string[];
  boostPhrases?: string[];
  answer: string;
  leadWorthy?: boolean;
  followUps?: string[];
}

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: "pricing",
    keywords: [
      "price",
      "pricing",
      "cost",
      "fee",
      "fees",
      "budget",
      "quote",
      "package",
      "packages",
      "plan",
      "plans",
      "retainer",
      "sprint",
      "mvp",
      "45",
      "days",
      "how much",
      "engagement",
      "inr",
      "usd",
      "dollar",
      "rupee",
    ],
    boostPhrases: ["core mvp", "launch sprint", "growth retainer", "how much", "45-day", "45 day"],
    leadWorthy: true,
    followUps: [
      "Walk me through the 45-day delivery process",
      "Who owns the source code & IP?",
      "Share relevant client case studies",
    ],
    answer: `We work on **three transparent, fixed-scope engagement models** (agreed upfront after a 45-minute 1-on-1 discovery call—zero hourly billing):

- **Launch Sprint** — **₹60–80k (~$900) · 10 days**: Landing page with waitlist, analytics wired from day one, and 1 working AI feature demo to validate demand before committing.
- **Core MVP (Most Popular)** — **₹2.5–4L (~$3–5k) · 45 days**: Full-stack web & mobile apps, auth, payments, cloud deployment, 1–2 AI features, and a working demo every Friday.
- **Growth Retainer** — **₹30–50k/mo (~$450/mo) · ongoing**: Post-launch iterations, new features, fixes, monitoring, and priority support (month-to-month, no lock-in).

**Guarantees:** You own 100% of the code, designs, accounts, and IP from day one.

You can book a **45-min 1-on-1 discovery call** at [Calendly](${DISCOVERY_CALL_URL}) or tap **Share on WhatsApp** below to send your email and phone number directly to Suhail for a tailored fixed-scope quote.`,
  },
  {
    id: "company-profile",
    keywords: [
      "profile",
      "deck",
      "pdf",
      "brochure",
      "presentation",
      "dossier",
      "company profile",
      "download",
      "slides",
      "overview",
      "about bizzzup",
      "who are you",
      "what is bizzzup",
    ],
    boostPhrases: ["company profile", "download pdf", "who is bizzzup", "about bizzzup"],
    leadWorthy: false,
    followUps: [
      "How does the 45-day Core MVP & pricing work?",
      "What AI stack do you use in production?",
      "Share relevant client case studies",
    ],
    answer: `**Bizzzup AI Labs** is a founder-led product design and AI engineering studio based in Chennai, India, delivering client work continuously since **2021** for **35+ brands** across **India, Singapore, Saudi Arabia (KSA), USA, UK, UAE, and Germany**.

- **Core Focus:** Multi-agent AI workflows, voice AI assistants, RAG platforms, full-stack 45-day MVPs, custom POS/CRM operations software, product UX, and brand systems.
- **Official Company Profile (20 slides):** [Download Bizzzup Labs Company Profile PDF](/profile/bizzzup-labs-company-profile-2027.pdf) · [Google Slides](https://docs.google.com/presentation/d/1B42jgcSlaOEQZuENbb2lCm-L9OtezYls6tPbLUbELr4/edit)
- **AI Engineering Studio Overview (9 slides):** [Download Studio Overview PDF](/profile/bizzzup-company-profile-2027.pdf)
- **Book a 1-on-1 Discovery Call:** [Schedule 45-min session](${DISCOVERY_CALL_URL})`,
  },
  {
    id: "booking-contact",
    keywords: [
      "book",
      "schedule",
      "call",
      "meeting",
      "calendly",
      "discovery",
      "contact",
      "whatsapp",
      "phone",
      "number",
      "email",
      "address",
      "office",
      "location",
      "chennai",
      "talk",
      "connect",
      "reach",
    ],
    boostPhrases: ["discovery call", "book a call", "schedule a meeting", "whatsapp"],
    leadWorthy: true,
    followUps: [
      "How does the 45-day Core MVP & pricing work?",
      "Share the 2027 Company Profile PDF",
      "What industries do you serve?",
    ],
    answer: `You can connect with Bizzzup AI Labs directly—no account managers in between:

- **1-on-1 Discovery Call (45 min, direct with Suhail):** [Book on Calendly](${DISCOVERY_CALL_URL})
- **Phone / WhatsApp:** ${WHATSAPP_DISPLAY}
- **Email:** hello@bizzzup.com
- **Studio Office:** 105, ECR Road, Panaiyur, Chennai 600119, Tamil Nadu, India

Tap **Share on WhatsApp** below to send your **email ID, phone number, and requirement** straight to Suhail's WhatsApp, and we'll respond right away.`,
  },
  {
    id: "track-record",
    keywords: [
      "track record",
      "history",
      "experience",
      "since",
      "2021",
      "years",
      "background",
      "journey",
      "industries",
      "sectors",
      "clients",
      "brands",
    ],
    boostPhrases: ["track record", "hands on", "since 2021", "which industries"],
    leadWorthy: false,
    followUps: [
      "Tell me about MediConsult (Doctor AI)",
      "Tell me about MERIDIAN marketplace",
      "How does the 45-day Core MVP & pricing work?",
    ],
    answer: `We've delivered hands-on client work continuously since **2021** for **35+ brands** across **4 core industries** (Healthcare, Edtech, E-Commerce & D2C, and Manufacturing & B2B):

${TRACK_RECORD.map((m) => `- **${m.period} — ${m.title}:** ${m.summary}`).join("\n")}

Markets served: **India, Singapore, Saudi Arabia (KSA), USA, UK, UAE, and Germany**.`,
  },
  {
    id: "team-founders",
    keywords: [
      "team",
      "founder",
      "founders",
      "suhail",
      "edwin",
      "kishore",
      "vikram",
      "who builds",
      "leadership",
      "engineers",
      "linkedin",
    ],
    boostPhrases: ["who founded", "suhail ahmed", "edwin swanith"],
    leadWorthy: false,
    followUps: [
      "Share relevant client case studies",
      "How does your 45-day delivery process work?",
      "Connect me with Suhail on WhatsApp",
    ],
    answer: `Bizzzup AI Labs is **founder-led**—you work directly with the people designing and writing the code:

${TEAM_MEMBERS.map((t) => `- **${t.fullName}** (${t.role}): ${t.bio}`).join("\n")}

Want to discuss your project directly with Suhail? [Book a 45-min 1-on-1 discovery call](${DISCOVERY_CALL_URL}) or share your details to WhatsApp below.`,
  },
  {
    id: "ai-architecture-stack",
    keywords: [
      "agent",
      "agents",
      "multi-agent",
      "architecture",
      "stack",
      "tech",
      "technology",
      "llm",
      "rag",
      "voice",
      "mcp",
      "adk",
      "crewai",
      "langchain",
      "gemini",
      "vapi",
      "deepgram",
      "automation",
      "workflow",
      "cloud",
      "infrastructure",
    ],
    boostPhrases: ["multi-agent", "tech stack", "voice ai", "rag platform", "google adk", "mcp"],
    leadWorthy: true,
    followUps: [
      "Tell me about MediConsult (Doctor AI)",
      "Tell me about Legal Assistant (Lawyer AI)",
      "How much does a 45-day Core MVP cost?",
    ],
    answer: `Our production AI architecture follows an explicit **Trigger → RAG Enrich + Multi-Model Analysis → Agent Router → Durable Execute + Vector Store** pipeline:

- **Agent Orchestration:** Google ADK, CrewAI, LangChain, and Model Context Protocol (MCP)
- **Voice, OCR & LLMs:** Google Gemini, Mistral (OCR), Perplexity (research), VAPI (voice routing), Deepgram (real-time STT), Groq Whisper, and ElevenLabs
- **Full-Stack & Cloud:** Next.js, React, NestJS, Python Flask, PostgreSQL, MongoDB Atlas, OpenSearch, Redis, BullMQ, Docker, and Google Cloud Run

We ship this in production across healthcare voice triage (**MediConsult**), legal multi-agent analysis (**Legal Assistant**), and visual ML pipelines (**Optima-Flow**).`,
  },
  {
    id: "case-studies-testimonials",
    keywords: [
      "case study",
      "case studies",
      "portfolio",
      "past work",
      "client work",
      "testimonial",
      "testimonials",
      "reviews",
      "proof",
      "examples",
      "intuitive neurons",
      "cogniverse",
      "priya",
      "vsolv",
      "evvo",
      "digival",
      "siam",
      "dropp",
      "energetic",
      "multi techtools",
      "slm",
      "vaanature",
      "woooys",
      "evam",
      "silvercord",
    ],
    boostPhrases: ["case studies", "client testimonials", "past work", "who have you worked with"],
    leadWorthy: true,
    followUps: [
      "Tell me about Salon Operations Suite",
      "Tell me about Optima-Flow",
      "What is your fixed-scope pricing?",
    ],
    answer: `Highlights from **35+ brands** we have delivered for since 2021:

- **Intuitive Neurons (Germany · AI & Deep Tech):** Brand, website UX, GPT mind-mapping, **Optima-Flow** visual ML workbench, and an AI note editor built end-to-end with weekly demos.
- **Cogniverse (Healthcare AI):** **MediConsult** AI voice assistant (VAPI + Deepgram + CrewAI + Gemini) handling voice consultations, Outlook scheduling, and prescriptions—shipped production-ready on time.
- **Priya Natural Care (Multi-branch Wellness):** Cloud POS, GST billing, inventory, staff commissions, and branch dashboards uniting **7 branches** and **600+ customers** (v20 in production).
- **VSOLV (Enterprise Software):** Started with vendor module UX consulting & CRM ideation, then built and delivered a production custom ML model.
- **Evvo Technologies (Singapore):** Custom AI fitness model scoped and built for their platform.
- **UX, Web & Brand Partners:** Digival, Siam Computing, Dropp, Energetic.ai, Multi Techtools, SLM Containers, Vaanature, Woooys.in, Evam Sideways, and SilverCord.

Want a relevant walkthrough for your industry? Share your details to WhatsApp below or [book a 1-on-1 discovery call](${DISCOVERY_CALL_URL}).`,
  },
  {
    id: "why-bizzzup-process",
    keywords: [
      "process",
      "how do you work",
      "methodology",
      "delivery",
      "timeline",
      "in-house",
      "agency",
      "compare",
      "comparison",
      "why bizzzup",
      "ip",
      "ownership",
      "code ownership",
      "lock-in",
      "friday",
      "demos",
    ],
    boostPhrases: ["how do you work", "why bizzzup", "who owns", "45-day", "after you say yes"],
    leadWorthy: true,
    followUps: [
      "What is your fixed-scope pricing?",
      "Share the 2027 Company Profile PDF",
      "Connect me with Suhail on WhatsApp",
    ],
    answer: `How Bizzzup delivers (and compares against hiring in-house or a typical agency):

- **45-Day Core MVP Cadence:** Days 1–5 Discovery → Days 6–10 Architecture & Fixed Roadmap → Days 11–18 UX & Prototype → Days 19–35 Engineering (live demo every Friday) → Days 36–40 QA & Security → Days 41–45 Launch & Full Handover.
- **10-Day Kickoff Gate:** ${KICKOFF_GATES.map((g) => `**${g.step} (${g.title})**: ${g.detail}`).join(" ")}
- **Why Bizzzup:** ${BUILD_DECISION_COMPARISON.slice(0, 4).map((r) => `**${r.dimension}** — ${r.bizzzup}`).join("; ")}.
- **100% Ownership:** You own all source code, designs, cloud accounts, and IP with zero vendor lock-in.`,
  },
  {
    id: "d2c-ecommerce-growth",
    keywords: [
      "d2c",
      "ecommerce",
      "e-commerce",
      "store",
      "storefront",
      "marketplace",
      "shopify",
      "seo",
      "aeo",
      "geo",
      "cro",
      "conversion",
      "growth",
      "ops",
      "operations",
      "inventory",
      "pos",
      "crm",
    ],
    boostPhrases: ["d2c", "e-commerce", "automate our d2c", "seo aeo geo"],
    leadWorthy: true,
    followUps: [
      "Tell me about MERIDIAN marketplace",
      "Tell me about DesignT",
      "How does the 10-day Launch Sprint work?",
    ],
    answer: `For **D2C, e-commerce, and multi-branch operations**, we connect acquisition, conversion, retention, and backend ops into one system:

- **AI Commerce & Marketplaces:** Engineered **MERIDIAN** (launched in Saudi Arabia: ~111 API endpoints, 12 modules, OpenSearch, BullMQ) and **DesignT** (conversational Gemini Vision apparel studio + Razorpay checkout).
- **Multi-Branch Operations:** Built **Priya Natural Care's** 7-branch POS, GST invoicing, real-time low-stock inventory, and CRM platform (v20 in production).
- **Digital Growth:** Storefront UX/CRO, technical SEO + AEO + GEO, WhatsApp & CRM retention journeys, and automated support agents.

Share your store or workflow bottleneck via **WhatsApp** below and we'll map a quick audit.`,
  },
];

function buildProductSpecificAnswer(query: string): ContextReplyResult | null {
  const q = query.toLowerCase();

  for (const p of PROJECTS) {
    const tokens = [
      p.name.toLowerCase(),
      p.slug.toLowerCase(),
      p.client?.toLowerCase() ?? "",
    ].filter(Boolean);

    const aliasMap: Record<string, string[]> = {
      meridian: ["meridian", "saudi", "marketplace"],
      "doctor-ai": ["mediconsult", "doctor ai", "healthcare voice", "cogniverse"],
      "optima-flow": ["optima-flow", "optima flow", "quantisation", "quantization", "ml canvas", "intuitive neurons"],
      saloon: ["salon", "saloon", "priya", "pos", "gst", "7 branches"],
      "lawyer-ai": ["lawyer ai", "legal assistant", "kanoon", "contract", "legal"],
      "caption-cc": ["caption cc", "captioncc", "subtitle", "dubbing", "tamil"],
      designt: ["designt", "t-shirt", "apparel", "razorpay"],
    };

    const aliases = aliasMap[p.slug] ?? [];
    const matched = [...tokens, ...aliases].some((term) => term.length > 2 && q.includes(term));

    if (matched) {
      const specs = p.fullDetails.highlights
        .map((h) => `**${h.value}** ${h.label}`)
        .join(" · ");
      const stack = p.fullDetails.techStack
        .slice(0, 4)
        .map((s) => `- **${s.layer}:** ${s.tech}`)
        .join("\n");
      const live = p.liveUrl ? `\n\n**Live Deployment:** [${p.liveUrl}](${p.liveUrl})` : "";

      return {
        text: `**${p.name}** — *${p.tagline}*${p.client ? ` (${p.client})` : ""}

${p.fullDetails.overview}

**Key Specs:** ${specs}

**Core Stack:**
${stack}${live}

Want to build something similar for your team? Tap **Share on WhatsApp** below or [book a 45-min 1-on-1 discovery call](${DISCOVERY_CALL_URL}).`,
        suggestLead: true,
        followUps: [
          "What is your fixed-scope pricing?",
          "Walk me through the 45-day delivery process",
          "Show me other shipped AI products",
        ],
      };
    }
  }

  for (const study of CASE_STUDIES) {
    const clientLower = study.client.toLowerCase();
    const parts = clientLower.split(/[&,]/).map((s) => s.trim()).filter((s) => s.length > 3);
    if (parts.some((part) => q.includes(part))) {
      return {
        text: `**Case Study — ${study.client}** (${study.sector} · ${study.year})

**${study.title}**

- **Challenge:** ${study.challenge}
- **What We Delivered:** ${study.solution}
- **Outcomes:**
${study.outcomes.map((o) => `- ${o}`).join("\n")}

Would you like to scope a similar engagement? Share your email & phone to WhatsApp below or [book a 1-on-1 discovery call](${DISCOVERY_CALL_URL}).`,
        suggestLead: true,
        followUps: [
          "What is your fixed-scope pricing?",
          "What AI stack do you use in production?",
          "Connect me with Suhail on WhatsApp",
        ],
      };
    }
  }

  return null;
}

export function getSuggestedFollowUps(query: string): string[] {
  const lower = query.toLowerCase();
  if (/price|cost|mvp|sprint|retainer|budget|quote/.test(lower)) {
    return [
      "Walk me through the 45-day delivery process",
      "Who owns the source code & IP?",
      "Share relevant client case studies",
    ];
  }
  if (/agent|voice|rag|stack|llm|gemini|crewai|mcp/.test(lower)) {
    return [
      "Tell me about MediConsult (Doctor AI)",
      "Tell me about Legal Assistant (Lawyer AI)",
      "How much does a 45-day Core MVP cost?",
    ];
  }
  if (/d2c|ecommerce|store|shopify|pos|salon|meridian|designt/.test(lower)) {
    return [
      "Tell me about MERIDIAN marketplace",
      "Tell me about DesignT",
      "How does the 10-day Launch Sprint work?",
    ];
  }
  return [
    "How does the 45-day Core MVP & pricing work?",
    "Share relevant client case studies",
    "Share the 2027 Company Profile PDF",
  ];
}

export function generateContextReply(messages: ChatTurn[]): ContextReplyResult {
  const lastUserMsg = [...messages].reverse().find((m) => m.role === "user")?.content?.trim() ?? "";
  const lower = lastUserMsg.toLowerCase();
  const { email, phone } = extractContactDetails(messages);
  const userMessageCount = messages.filter((m) => m.role === "user").length;

  // 1. If the user just provided their email or phone directly in chat
  const currentHasEmail = EMAIL_RE.test(lastUserMsg);
  const currentHasPhone = PHONE_RE.test(lastUserMsg) && lastUserMsg.replace(/\D/g, "").length >= 8;

  if (currentHasEmail || currentHasPhone) {
    if (email && phone) {
      return {
        text: `Got both your **Email** (\`${email}\`) and **Phone** (\`${phone}\`). Tap **Send to Suhail on WhatsApp** in the card below to deliver your details and chat context directly to **${WHATSAPP_DISPLAY}**!`,
        suggestLead: true,
        detectedEmail: email,
        detectedPhone: phone,
      };
    }
    if (email && !phone) {
      return {
        text: `Thanks! I noted your email (\`${email}\`). Could you share your **phone / WhatsApp number** (or fill it in the quick WhatsApp card below) so Suhail can message you directly?`,
        suggestLead: true,
        detectedEmail: email,
      };
    }
    if (phone && !email) {
      return {
        text: `Thanks! I noted your phone number (\`${phone}\`). Could you also share your **email ID** (or complete the quick WhatsApp card below) so we can send you a concise proposal and connect on WhatsApp?`,
        suggestLead: true,
        detectedPhone: phone,
      };
    }
  }

  // 2. Simple greeting
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|hola|namaste)[\s!.?]*$/i.test(lower)) {
    return {
      text: `Hello! Welcome to **Bizzzup AI Labs**. Since 2021, we've delivered product UX, software, and production AI systems (voice AI, multi-agent workflows, RAG platforms, and 45-day MVPs) for 35+ brands.

What would you like to explore?
- **Pricing & 45-day Core MVP**
- **Shipped products & client case studies**
- **AI agents, voice AI, or D2C automation**
- **Connect directly with Suhail on WhatsApp**`,
      suggestLead: false,
      followUps: [
        "How does the 45-day Core MVP & pricing work?",
        "Share relevant client case studies",
        "What AI stack do you use in production?",
      ],
    };
  }

  // 3. Direct product or client case-study lookup
  const specific = buildProductSpecificAnswer(lastUserMsg);
  if (specific) {
    return {
      ...specific,
      detectedEmail: email,
      detectedPhone: phone,
    };
  }

  // 4. Score knowledge entries + FAQ entries against query (plus light context from previous user message if query is very short)
  const prevUserMsg =
    messages.filter((m) => m.role === "user").slice(-2, -1)[0]?.content ?? "";
  const effectiveQuery =
    lastUserMsg.split(/\s+/).length <= 4 && prevUserMsg
      ? `${lastUserMsg} ${prevUserMsg}`.toLowerCase()
      : lower;

  const queryWords = effectiveQuery
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);

  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    for (const phrase of entry.boostPhrases ?? []) {
      if (effectiveQuery.includes(phrase)) score += 6;
    }
    for (const kw of entry.keywords) {
      if (effectiveQuery.includes(kw)) {
        score += kw.includes(" ") ? 4 : 2.5;
      } else if (queryWords.some((w) => kw.startsWith(w) || w.startsWith(kw))) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 2) {
    return {
      text: bestEntry.answer,
      suggestLead: Boolean(bestEntry.leadWorthy || detectLeadIntent(lastUserMsg) || userMessageCount >= 2),
      detectedEmail: email,
      detectedPhone: phone,
      followUps: bestEntry.followUps ?? getSuggestedFollowUps(lastUserMsg),
    };
  }

  // 5. Fallback search across FAQ_ITEMS
  let bestFaq = null;
  let bestFaqScore = 0;
  for (const faq of FAQ_ITEMS) {
    const haystack = `${faq.category} ${faq.question} ${faq.answer}`.toLowerCase();
    let score = 0;
    for (const w of queryWords) {
      if (haystack.includes(w)) score += 1.5;
    }
    if (score > bestFaqScore) {
      bestFaqScore = score;
      bestFaq = faq;
    }
  }

  if (bestFaq && bestFaqScore >= 3) {
    return {
      text: `**${bestFaq.question}**

${bestFaq.answer}

If you'd like to discuss your specific use case, tap **Share on WhatsApp** below to send your email and phone number directly to Suhail, or [book a 45-min 1-on-1 discovery call](${DISCOVERY_CALL_URL}).`,
      suggestLead: true,
      detectedEmail: email,
      detectedPhone: phone,
      followUps: getSuggestedFollowUps(lastUserMsg),
    };
  }

  // 6. General helpful grounded fallback that invites scoping via WhatsApp
  const totalClients = CLIENT_GROUPS.reduce((sum, g) => sum + g.clients.length, 0);
  const testimonialSample = TESTIMONIALS[0];

  return {
    text: `Here's how **Bizzzup AI Labs** can help with *"${lastUserMsg.slice(0, 90)}${lastUserMsg.length > 90 ? "…" : ""}"*:

- **What We Build:** Multi-agent AI workflows, voice AI & RAG platforms, full-stack 45-day MVPs, custom POS/CRM operations software, product UX, and D2C growth systems.
- **Proven Delivery:** Delivering since **2021** across **${totalClients}+ named brands** in Healthcare, Edtech, E-Commerce, and Manufacturing (e.g., *"${testimonialSample.quote}"* — ${testimonialSample.name}, ${testimonialSample.company}).
- **Fixed-Scope Pricing:** Launch Sprint (**₹60–80k**, 10 days), Core MVP (**₹2.5–4L**, 45 days), or Growth Retainer (**₹30–50k/mo**).

Share your **email ID and phone number** via the **WhatsApp** card below so Suhail can respond directly with a tailored scope, or [book a 45-min 1-on-1 discovery call](${DISCOVERY_CALL_URL}).`,
    suggestLead: true,
    detectedEmail: email,
    detectedPhone: phone,
    followUps: [
      "How does the 45-day Core MVP & pricing work?",
      "Share relevant client case studies",
      "Share the 2027 Company Profile PDF",
    ],
  };
}

export function buildFullSystemPrompt(): string {
  const factsText = EXECUTIVE_FACTS.map((f) => `- ${f.label}: ${f.value}`).join("\n");
  const productsText = PROJECTS.map(
    (p) =>
      `- **${p.name}** (${p.category}${p.client ? ` · ${p.client}` : ""}): ${p.fullDetails.overview} Highlights: ${p.fullDetails.highlights.map((h) => `${h.value} ${h.label}`).join(", ")}.${p.liveUrl ? ` Live: ${p.liveUrl}` : ""}`,
  ).join("\n");
  const pricingText = ENGAGEMENT_MODELS.map(
    (m) => `- **${m.name}** (${m.price} / ${m.altPrice}): ${m.description} Includes: ${m.features.join(", ")}.`,
  ).join("\n");

  return `You are the AI assistant for Bizzzup AI Labs on bizzzup.com. Answer user questions accurately, concisely, and strictly from the verified studio context below.

## Verified Studio Facts
${factsText}
- Official Company Profile PDF (20 slides): /profile/bizzzup-labs-company-profile-2027.pdf (Google Slides: https://docs.google.com/presentation/d/1B42jgcSlaOEQZuENbb2lCm-L9OtezYls6tPbLUbELr4/edit)
- AI Engineering Studio Overview PDF (9 slides): /profile/bizzzup-company-profile-2027.pdf
- Direct 1-on-1 Discovery Call (45 min): ${DISCOVERY_CALL_URL}
- Email: hello@bizzzup.com | Phone / WhatsApp: ${WHATSAPP_DISPLAY}

## Production Platforms Built
${productsText}

## Engagement Models (Fixed Scope, Weekly Friday Demos, 100% Client IP)
${pricingText}

## Core Rules
1. Answer the user's exact question first using verified context above. Be concise and structured with markdown bullets.
2. Never mention individual staff names as contributors on client case studies (only list Suhail Ahmed, Edwin Swanith, Kishore, and Vikram as Bizzzup's leadership/core team).
3. Never fabricate metrics, percentages, client quotes, or unverified claims.
4. When a user shows project interest, asks for pricing/estimates, or wants to get in touch, politely invite them to share their **email ID and phone number** via the **Share on WhatsApp** form in the chat (which sends their details straight to Suhail on WhatsApp ${WHATSAPP_DISPLAY}) or book a 45-min 1-on-1 discovery call at ${DISCOVERY_CALL_URL}.`;
}
