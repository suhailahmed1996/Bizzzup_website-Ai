export interface BlogPost {
  id: string;
  category:
    | "AEO & GEO"
    | "Voice AI"
    | "Agentic AI"
    | "MCP & Tooling"
    | "Enterprise RAG"
    | "AI Commerce";
  title: string;
  description: string;
  date: string;
  author: string;
  readTime: string;
  featured?: boolean;
  projectSlug?: string;
  fullContent: {
    intro: string;
    sections: { heading: string; body: string }[];
    takeaway: string;
  };
}

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    id: "llm-search-aeo-geo-llms-txt",
    category: "AEO & GEO",
    title: "Designing Websites for LLM Search: SEO, AEO, GEO, and llms.txt in Practice",
    description:
      "How to structure company websites so search engines and AI assistants like Claude, ChatGPT, Gemini, and Perplexity extract accurate facts without hype.",
    date: "Mar 18, 2027",
    author: "Bizzzup AI Labs",
    readTime: "5 min read",
    featured: true,
    fullContent: {
      intro:
        "Technical buyers increasingly evaluate vendors through AI answer engines before visiting a homepage. Traditional keyword stuffing fails completely in this environment—retrieval pipelines look for verifiable structure, unambiguous entity identity, and clean plain-text context.",
      sections: [
        {
          heading: "Publishing Clean llms.txt & llms-full.txt Indices",
          body: "Providing a concise /llms.txt index alongside a comprehensive /llms-full.txt Markdown reference gives AI crawlers and developers a single canonical document covering verified services, pricing models, shipped systems, and contact details without DOM noise.",
        },
        {
          heading: "Strict Parity Between Visible Copy and JSON-LD",
          body: "Coherent @graph structured data—linking Organization, Founder Person profiles, ProfessionalService offers, SoftwareApplication lists, and semantic FAQ blocks—works best when every single field matches visible SSR HTML content word for word.",
        },
        {
          heading: "Explicit Crawler Policy and Direct Answers",
          body: "Explicit robots.txt permissions for modern AI search bots, paired with concise 2–4 sentence direct answers inside native HTML disclosure blocks, ensure factual questions about pricing, timelines, and IP ownership are extracted cleanly.",
        },
      ],
      takeaway:
        "Modern search visibility is an information-architecture discipline: verified facts, clean server-rendered structure, and machine-readable context beat marketing fluff.",
    },
  },
  {
    id: "low-latency-clinical-voice-ai",
    category: "Voice AI",
    title: "Low-Latency Voice AI in Healthcare: Routing, Live Transcription, and Guardrails",
    description:
      "Architectural lessons from building real-time clinical voice workflows with VAPI, Deepgram, CrewAI, and calendar synchronization.",
    date: "Feb 26, 2027",
    author: "Bizzzup AI Labs",
    readTime: "6 min read",
    projectSlug: "doctor-ai",
    fullContent: {
      intro:
        "Voice interfaces live or die by conversational latency and reliability. In healthcare coordination—where doctors lose hours every week to scheduling, intake calls, and prescription follow-ups—a sluggish or hallucinating voice bot breaks trust immediately.",
      sections: [
        {
          heading: "Separating Real-Time Voice Routing from Async Clinical Agents",
          body: "Keep the live call path lean using VAPI and streaming Deepgram transcription so responses feel natural. Offload heavier structured tasks—like SOAP note drafting, prescription formatting, and Outlook calendar reconciliation—to asynchronous CrewAI and Gemini workers.",
        },
        {
          heading: "Deterministic Handoffs and Doctor Sign-Off",
          body: "Never let an LLM finalize medical records autonomously. Every AI-drafted summary or prescription routes into a role-based review queue where the clinician verifies and signs off before patient delivery.",
        },
        {
          heading: "Auditability and Secure Storage",
          body: "Store transcripts, attachments, and consent records cleanly behind role-scoped authentication so patient-provider messaging and historical records remain traceable across visits.",
        },
      ],
      takeaway:
        "Production voice AI succeeds when conversational speed is paired with strict asynchronous workflows and mandatory human sign-off on high-stakes outputs.",
    },
  },
  {
    id: "multi-agent-crews-evaluation-guardrails",
    category: "Agentic AI",
    title: "From Single Prompts to Multi-Agent Crews: Routing, Retries, and Failure Modes",
    description:
      "Why production agent systems rely on bounded tool contracts, policy routers, and durable retries rather than unconstrained autonomous loops.",
    date: "Feb 10, 2027",
    author: "Bizzzup AI Labs",
    readTime: "6 min read",
    projectSlug: "lawyer-ai",
    fullContent: {
      intro:
        "Demo agents look impressive on a single happy path, yet break in production when an upstream API times out, a scanned PDF contains mixed languages, or a model drifts out of schema. Reliable multi-agent engineering is mostly systems engineering.",
      sections: [
        {
          heading: "Specialize Agents Around Narrow Responsibilities",
          body: "In our Legal Assistant platform, splitting work across dedicated crews—OCR & translation, side-by-side comparison, clause risk analysis, and case-law retrieval—dramatically improved output predictability compared to one overloaded prompt.",
        },
        {
          heading: "Enforce Typed Boundaries and Idempotent Execution",
          body: "Validate every inter-agent handoff against strict schemas and guard downstream write actions with idempotency keys, exponential backoff, and circuit breakers so partial failures never corrupt operational state.",
        },
        {
          heading: "Design for Operator Visibility",
          body: "Operators need to see which model ran, which source documents informed a recommendation, and where a workflow paused—turning black-box automation into inspectable software teams actually adopt.",
        },
      ],
      takeaway:
        "Treat multi-agent workflows like distributed systems: narrow responsibilities, typed boundaries, durable retries, and transparent operator controls.",
    },
  },
  {
    id: "google-adk-notion-mcp-agent-platform",
    category: "MCP & Tooling",
    title: "Building Lean Agent Platforms with Google ADK + Model Context Protocol (MCP)",
    description:
      "How standardizing tool boundaries via MCP lets Google ADK agents read and update live operational workspaces without brittle integration glue.",
    date: "Jan 24, 2027",
    author: "Bizzzup AI Labs",
    readTime: "5 min read",
    projectSlug: "intelligent-agent-platform",
    fullContent: {
      intro:
        "Connecting AI agents to real company tools used to mean writing fragile, one-off API wrappers for every workflow. Pairing Google's Agent Development Kit (ADK) with Model Context Protocol (MCP) servers gives teams a clean, reusable boundary between reasoning and operational data.",
      sections: [
        {
          heading: "Why Google ADK + MCP Works Cleanly Together",
          body: "Google ADK structures multi-agent orchestration, state transitions, and evaluation hooks, while MCP exposes workspaces like Notion databases, CRMs, and docs through standardized, permissioned tool definitions.",
        },
        {
          heading: "Predictable Inference Costs at Scale",
          body: "By scoping tool context tightly before calling Gemini models, complex research-and-qualification workflows stay fast and cost-predictable without heavy orchestration overhead.",
        },
        {
          heading: "Built for Non-Technical Operators",
          body: "Teams trigger live CRUD updates, research handoffs, and structured summaries from the workspaces they already use every day rather than learning yet another dashboard.",
        },
      ],
      takeaway:
        "Clean protocol boundaries like MCP let businesses adopt production AI agents without locking their workflows into proprietary middleware.",
    },
  },
  {
    id: "department-aware-enterprise-rag",
    category: "Enterprise RAG",
    title: "Department-Aware RAG: Scoped Retrieval, Inline Citations, and Access Boundaries",
    description:
      "Architecting retrieval-augmented generation that serves legal, engineering, finance, and operations teams safely from a shared platform.",
    date: "Jan 12, 2027",
    author: "Bizzzup AI Labs",
    readTime: "5 min read",
    projectSlug: "enterprise-rag-platform",
    fullContent: {
      intro:
        "Most early RAG prototypes index a single folder and hope for the best. In a real company, legal contracts, finance ledgers, and marketing briefs cannot sit inside one flat retrieval pool without leaking context or degrading precision.",
      sections: [
        {
          heading: "Role-Scoped Retrieval Policies",
          body: "Enforce tenant and department permissions at the vector and metadata filter layer before chunks ever enter the model prompt—never rely on prompt instructions alone to hide restricted documents.",
        },
        {
          heading: "Hybrid Search and Source Citations",
          body: "Combine semantic embeddings with keyword indexing for exact IDs, SKUs, and legal clauses, and attach inline document citations to every answer so teams verify claims in seconds.",
        },
        {
          heading: "Continuous Ingestion and Freshness",
          body: "Versioned indexing ensures revised SOPs, price lists, and policies replace stale chunks automatically rather than causing conflicting answers.",
        },
      ],
      takeaway:
        "Enterprise RAG earns daily usage when permission boundaries, hybrid accuracy, and inline citations are engineered in from day one.",
    },
  },
  {
    id: "ai-native-d2c-operations-commerce",
    category: "AI Commerce",
    title: "AI-Native D2C Operations: Connecting Discovery, Design, and Multi-Branch Fulfilment",
    description:
      "Moving past generic storefront chatbots toward revenue systems combining conversational design, inventory sync, and WhatsApp retention.",
    date: "Jan 04, 2027",
    author: "Bizzzup AI Labs",
    readTime: "5 min read",
    projectSlug: "designt",
    fullContent: {
      intro:
        "Most commerce brands don't suffer from a shortage of widgets—they suffer from disconnected storefronts, manual inventory spreadsheets, and repetitive customer support that slows down fulfilment.",
      sections: [
        {
          heading: "Conversational Product Creation",
          body: "In products like DesignT, pairing Gemini Vision with live placement previews turns natural language and reference uploads directly into print-ready orders wired into Razorpay checkout.",
        },
        {
          heading: "State-Machine Rigor Behind the Storefront",
          body: "In multi-vendor platforms like MERIDIAN and multi-branch POS platforms like Priya Natural Care, explicit state machines for stock reservation, GST invoicing, and low-stock alerts prevent silent operational leaks.",
        },
        {
          heading: "Closing the Loop with Retention & Support Automation",
          body: "Connecting order events directly to WhatsApp and CRM journeys brings customers back reliably while reserving human support for complex exceptions.",
        },
      ],
      takeaway:
        "The highest-ROI AI investments in commerce connect storefront experience directly to inventory, checkout, and repeat-purchase operations.",
    },
  },
];
