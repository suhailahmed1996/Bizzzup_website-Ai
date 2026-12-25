import { buildFullSystemPrompt } from "@/lib/chatKnowledge";

export const SYSTEM_PROMPT = buildFullSystemPrompt();

export interface StarterPrompt {
  id: string;
  label: string;
  hint: string;
  prompt: string;
  icon: "pricing" | "cases" | "ai" | "whatsapp";
}

export const STARTER_PROMPTS: readonly StarterPrompt[] = [
  {
    id: "pricing",
    label: "45-Day MVP & Pricing",
    hint: "Fixed-scope packages & timelines",
    prompt: "How does the 45-day Core MVP & pricing work?",
    icon: "pricing",
  },
  {
    id: "cases",
    label: "Shipped Case Studies",
    hint: "Healthcare, AI, SaaS & D2C work",
    prompt: "Share relevant client case studies",
    icon: "cases",
  },
  {
    id: "ai-stack",
    label: "AI Agents & D2C Ops",
    hint: "Voice AI, RAG & automation stack",
    prompt: "How can AI automate our D2C or ops stack?",
    icon: "ai",
  },
  {
    id: "whatsapp",
    label: "WhatsApp Suhail",
    hint: "Direct founder scoping & quote",
    prompt: "Connect me with Suhail on WhatsApp",
    icon: "whatsapp",
  },
];

export const QUICK_REPLIES = STARTER_PROMPTS.map((item) => item.prompt);
