"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  useId,
  type ReactNode,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  Check,
  Copy,
  Cpu,
  CreditCard,
  FileText,
  Maximize2,
  MessageCircle,
  Minimize2,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  X,
} from "lucide-react";
import { useIsMobile } from "@/hooks/useIsMobile";
import { STARTER_PROMPTS, type StarterPrompt } from "@/data/chatContext";
import { EXPO_OUT } from "@/lib/animations";
import { DISCOVERY_CALL_URL, WHATSAPP_DISPLAY } from "@/lib/links";

/* ─── constants ─── */
const STORAGE_KEY = "bizzzup_chat_messages_v1";
const MAX_STORED_MESSAGES = 30;

/* ─── types ─── */
interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  suggestLead?: boolean;
  followUps?: string[];
}

interface SubmittedLead {
  name: string;
  email: string;
  phone: string;
  requirement: string;
  whatsappUrl: string;
  formattedMessage: string;
  autoSentViaServer: boolean;
}

/* ═══════════════════════════════════════════════════
   ANIMATION VARIANTS
   ═══════════════════════════════════════════════════ */

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const panelVariants = {
  hidden: { opacity: 0, y: 26, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.36, ease: EXPO_OUT },
  },
  exit: {
    opacity: 0,
    y: 18,
    scale: 0.97,
    transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] as const },
  },
};

const messageFadeUp = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.26, ease: EXPO_OUT },
  },
};

const bubbleVariants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 22,
      delay: 0.5,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.6,
    transition: { duration: 0.18 },
  },
};

/* ═══════════════════════════════════════════════════
   SAFE REACT MARKDOWN RENDERER (NO dangerouslySetInnerHTML)
   ═══════════════════════════════════════════════════ */

const INLINE_TOKEN_RE =
  /(\[[^\]]+\]\((?:https?:\/\/|\/|#)[^)\s]+\)|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|https?:\/\/[^\s)]+)/g;

function renderInline(
  text: string,
  keyPrefix: string,
  onInternalNavigate?: () => void,
): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  const regex = new RegExp(INLINE_TOKEN_RE.source, "g");
  let tokenIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(text.slice(lastIdx, match.index));
    }

    const token = match[0];
    const key = `${keyPrefix}-${tokenIdx++}`;

    if (token.startsWith("[")) {
      const m = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m) {
        const [, label, href] = m;
        const external = href.startsWith("http") || href.endsWith(".pdf");
        const isHash = href.startsWith("#") || href.startsWith("/#");
        nodes.push(
          <a
            key={key}
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            onClick={isHash ? onInternalNavigate : undefined}
            className="font-medium text-accent-1 underline decoration-accent-1/40 underline-offset-2 hover:text-white transition-colors break-words"
          >
            {label}
          </a>,
        );
      } else {
        nodes.push(token);
      }
    } else if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code
          key={key}
          className="rounded-md bg-white/[0.08] border border-white/10 px-1.5 py-0.5 font-mono text-[0.82em] text-text-primary"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={key} className="font-semibold text-text-primary">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      nodes.push(
        <em key={key} className="italic text-text-primary/90">
          {token.slice(1, -1)}
        </em>,
      );
    } else if (token.startsWith("http")) {
      nodes.push(
        <a
          key={key}
          href={token}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-accent-1 underline decoration-accent-1/40 underline-offset-2 hover:text-white transition-colors break-all"
        >
          {token}
        </a>,
      );
    } else {
      nodes.push(token);
    }

    lastIdx = regex.lastIndex;
  }

  if (lastIdx < text.length) {
    nodes.push(text.slice(lastIdx));
  }

  return nodes;
}

function renderMarkdown(
  text: string,
  onInternalNavigate?: () => void,
): ReactNode {
  const lines = text.split("\n");
  const elements: ReactNode[] = [];
  let listItems: string[] = [];
  let listKey = 0;

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`list-${listKey++}`} className="my-2 space-y-1.5">
          {listItems.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-[13px] leading-relaxed text-text-secondary"
            >
              <span
                aria-hidden="true"
                className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-1/75"
              />
              <span className="min-w-0 flex-1">
                {renderInline(item, `li-${listKey}-${i}`, onInternalNavigate)}
              </span>
            </li>
          ))}
        </ul>,
      );
      listItems = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const bulletMatch = line.match(/^[-•*]\s+(.+)/);
    const headingMatch = line.match(/^#{2,3}\s+(.+)/);

    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
    } else if (headingMatch) {
      flushList();
      elements.push(
        <p
          key={`h-${i}`}
          className="mt-2.5 mb-1 font-display text-[13px] font-bold tracking-tight text-text-primary"
        >
          {renderInline(headingMatch[1], `h-${i}`, onInternalNavigate)}
        </p>,
      );
    } else {
      flushList();
      if (line.trim() === "") {
        elements.push(<div key={`sp-${i}`} className="h-1.5" />);
      } else {
        elements.push(
          <p
            key={`p-${i}`}
            className="my-0.5 text-[13px] leading-relaxed text-text-secondary"
          >
            {renderInline(line, `p-${i}`, onInternalNavigate)}
          </p>,
        );
      }
    }
  }
  flushList();
  return <>{elements}</>;
}

/* ═══════════════════════════════════════════════════
   ICONS & SUB-COMPONENTS
   ═══════════════════════════════════════════════════ */

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-1 py-1">
      <span className="font-mono text-[10px] text-text-muted uppercase tracking-wider mr-1">
        Thinking
      </span>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="block w-1.5 h-1.5 rounded-full bg-accent-1 opacity-75"
          style={{
            animation: "typing-dot 1.4s ease-in-out infinite",
            animationDelay: `${i * 0.18}s`,
          }}
        />
      ))}
    </div>
  );
}

function ChatbotEmblem({
  size = 30,
  animated = true,
}: {
  size?: number;
  animated?: boolean;
}) {
  const reactId = useId();
  const safeId = reactId.replace(/:/g, "");
  const bubbleGradId = `bizz-bot-shell-${safeId}`;
  const eyeGradId = `bizz-bot-eye-${safeId}`;
  const sparkGradId = `bizz-bot-spark-${safeId}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="overflow-visible"
    >
      <defs>
        <linearGradient
          id={bubbleGradId}
          x1="5"
          y1="8"
          x2="25"
          y2="27"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dbeafe" />
        </linearGradient>
        <linearGradient
          id={eyeGradId}
          x1="11"
          y1="14"
          x2="19"
          y2="19"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient
          id={sparkGradId}
          x1="21"
          y1="2"
          x2="30"
          y2="11"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>

      {/* Sculpted AI speech-bubble bot chassis */}
      <path
        d="M11 8.5H19C22.59 8.5 25.5 11.41 25.5 15V17.5C25.5 21.09 22.59 24 19 24H11.4L6.5 27.15C5.78 27.6 4.88 26.96 5.08 26.13L6.1 22.1C5.08 20.88 4.5 19.27 4.5 17.5V15C4.5 11.41 7.41 8.5 11 8.5Z"
        fill={`url(#${bubbleGradId})`}
      />

      {/* Recessed dark obsidian optical visor */}
      <rect x="8.25" y="12.75" width="13.5" height="7" rx="3.5" fill="#071329" />
      <rect
        x="8.65"
        y="13.15"
        width="12.7"
        height="6.2"
        rx="3.1"
        stroke="#38bdf8"
        strokeOpacity="0.32"
        strokeWidth="0.6"
      />

      {/* Expressive glowing AI optical eyes */}
      <g className={animated ? "chatbot-eye" : undefined}>
        <rect
          x="11.15"
          y="14.55"
          width="2.5"
          height="3.4"
          rx="1.25"
          fill={`url(#${eyeGradId})`}
        />
        <rect
          x="16.35"
          y="14.55"
          width="2.5"
          height="3.4"
          rx="1.25"
          fill={`url(#${eyeGradId})`}
        />
      </g>

      {/* 4-point neural AI spark hovering off top-right */}
      <g className={animated ? "chatbot-spark" : undefined}>
        <path
          d="M25.5 2.2C25.88 4.65 27.35 6.12 29.8 6.5C27.35 6.88 25.88 8.35 25.5 10.8C25.12 8.35 23.65 6.88 21.2 6.5C23.65 6.12 25.12 4.65 25.5 2.2Z"
          fill={`url(#${sparkGradId})`}
        />
        <circle cx="20.4" cy="4.3" r="0.95" fill="#bae6fd" opacity="0.9" />
      </g>
    </svg>
  );
}

function SystemAvatar({ size = "md" }: { size?: "sm" | "md" }) {
  const dim = size === "sm" ? "w-7 h-7" : "w-9 h-9";
  const iconSize = size === "sm" ? 18 : 23;
  return (
    <div
      className={`${dim} rounded-xl flex items-center justify-center relative shrink-0 bg-gradient-to-br from-[#1d8cf8]/30 via-[#0071e3]/20 to-[#8e7dff]/25 border border-accent-1/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]`}
    >
      <ChatbotEmblem size={iconSize} animated={false} />
    </div>
  );
}

function WhatsAppIcon({ size = 14 }: { size?: number }) {
  return (
    <MessageCircle
      style={{ width: size, height: size }}
      strokeWidth={2}
      aria-hidden="true"
    />
  );
}

function StarterIcon({ kind }: { kind: StarterPrompt["icon"] }) {
  switch (kind) {
    case "pricing":
      return <CreditCard className="h-3.5 w-3.5 text-accent-1" strokeWidth={2} />;
    case "cases":
      return <Briefcase className="h-3.5 w-3.5 text-[#8e7dff]" strokeWidth={2} />;
    case "ai":
      return <Cpu className="h-3.5 w-3.5 text-[#38bdf8]" strokeWidth={2} />;
    case "whatsapp":
      return <MessageCircle className="h-3.5 w-3.5 text-accent-2" strokeWidth={2} />;
  }
}

/* ═══════════════════════════════════════════════════
   MAIN CHATBOT COMPONENT
   ═══════════════════════════════════════════════════ */

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [showScrollBottom, setShowScrollBottom] = useState(false);

  /* ─── Guided Lead Capture & WhatsApp Handoff State ─── */
  const [leadFormOpen, setLeadFormOpen] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadRequirement, setLeadRequirement] = useState("");
  const [leadError, setLeadError] = useState("");
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<SubmittedLead | null>(null);
  const [copiedLead, setCopiedLead] = useState(false);
  const [showMessagePreview, setShowMessagePreview] = useState(false);
  const [autoDetectedNotice, setAutoDetectedNotice] = useState(false);

  const feedRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobile();
  const noMotion = prefersReduced ?? false;

  /* ─── Restore & Persist Chat History in sessionStorage ─── */
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          const valid = parsed
            .filter(
              (m): m is Message =>
                Boolean(m) &&
                typeof m === "object" &&
                typeof (m as Message).id === "string" &&
                ((m as Message).role === "user" ||
                  (m as Message).role === "assistant") &&
                typeof (m as Message).content === "string",
            )
            .slice(-MAX_STORED_MESSAGES);
          if (valid.length > 0) setMessages(valid);
        }
      }
    } catch {
      /* sessionStorage unavailable */
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated || isLoading) return;
    try {
      if (messages.length === 0) {
        window.sessionStorage.removeItem(STORAGE_KEY);
      } else {
        window.sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(messages.slice(-MAX_STORED_MESSAGES)),
        );
      }
    } catch {
      /* ignore quota errors */
    }
  }, [messages, hydrated, isLoading]);

  /* ─── Auto-resize composer textarea ─── */
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  }, [input]);

  const scrollToBottom = useCallback(
    (forceSmooth = false) => {
      messagesEndRef.current?.scrollIntoView({
        behavior: noMotion || !forceSmooth ? "auto" : "smooth",
      });
    },
    [noMotion],
  );

  const handleFeedScroll = useCallback(() => {
    const el = feedRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBottom(distanceFromBottom > 180);
  }, []);

  useEffect(() => {
    if (isOpen && !showScrollBottom) {
      scrollToBottom(!isLoading);
    }
  }, [messages, leadFormOpen, submittedLead, isOpen, isLoading, showScrollBottom, scrollToBottom]);

  useEffect(() => {
    if (isOpen && !leadFormOpen) {
      const id = setTimeout(() => inputRef.current?.focus(), 260);
      return () => clearTimeout(id);
    }
  }, [isOpen, leadFormOpen]);

  useEffect(() => {
    const handler = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const getRecentUserTopic = useCallback(() => {
    const recent = messages
      .filter((m) => m.role === "user")
      .slice(-2)
      .map((m) => m.content.trim())
      .join(" · ");
    return recent.slice(0, 260);
  }, [messages]);

  const openLeadCapture = useCallback(
    (prefillRequirement?: string) => {
      setLeadError("");
      if (!leadRequirement.trim()) {
        const autoTopic = prefillRequirement?.trim() || getRecentUserTopic();
        if (autoTopic) setLeadRequirement(autoTopic);
      }
      setLeadFormOpen(true);
      setShowScrollBottom(false);
    },
    [leadRequirement, getRecentUserTopic],
  );

  const handleResetChat = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsLoading(false);
    setMessages([]);
    setLeadFormOpen(false);
    setSubmittedLead(null);
    setLeadError("");
    setAutoDetectedNotice(false);
    setShowMessagePreview(false);
    setShowScrollBottom(false);
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setTimeout(() => inputRef.current?.focus(), 60);
  }, []);

  const handleStopStreaming = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsLoading(false);
  }, []);

  const handleCopyMessage = useCallback(async (id: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedMsgId(id);
      setTimeout(() => setCopiedMsgId(null), 1800);
    } catch {
      /* clipboard unavailable */
    }
  }, []);

  const handleJumpToSection = useCallback((selector: string) => {
    setIsOpen(false);
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: noMotion ? "auto" : "smooth" });
    }
  }, [noMotion]);

  /* ─── Send Chat Message + Stream Context Reply ─── */
  const sendMessage = useCallback(
    async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed || isLoading) return;

      setShowScrollBottom(false);

      /* Shortcut if user clicks "Connect me with Suhail on WhatsApp" */
      if (/connect me with suhail on whatsapp/i.test(trimmed)) {
        const now = Date.now();
        setMessages((prev) => [
          ...prev,
          { id: `user-${now}`, role: "user", content: trimmed, timestamp: now },
          {
            id: `assistant-${now + 1}`,
            role: "assistant",
            content: `Happy to connect you directly with **Suhail Ahmed** on WhatsApp (**${WHATSAPP_DISPLAY}**). Enter your **email ID** and **phone number** below and I'll prepare your message to send in one tap.`,
            timestamp: now + 1,
            suggestLead: false,
          },
        ]);
        setInput("");
        setLeadFormOpen(true);
        return;
      }

      const userMsg: Message = {
        id: `user-${Date.now()}`,
        role: "user",
        content: trimmed,
        timestamp: Date.now(),
      };

      const updatedMessages = [...messages, userMsg];
      setMessages(updatedMessages);
      setInput("");
      setLeadFormOpen(false);
      setIsLoading(true);

      const assistantId = `assistant-${Date.now() + 1}`;
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: "assistant",
          content: "",
          timestamp: Date.now(),
        },
      ]);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            messages: updatedMessages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(
            (errData as { error?: string }).error || "Failed to get response",
          );
        }

        const reader = res.body?.getReader();
        if (!reader) throw new Error("No response stream");

        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            const cleaned = line.trim();
            if (!cleaned.startsWith("data: ")) continue;
            const data = cleaned.slice(6);
            if (data === "[DONE]") break;

            try {
              const parsed = JSON.parse(data) as {
                text?: string;
                error?: string;
                meta?: {
                  suggestLead?: boolean;
                  detectedEmail?: string;
                  detectedPhone?: string;
                  followUps?: string[];
                };
              };

              if (parsed.error) throw new Error(parsed.error);

              if (parsed.text) {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId
                      ? { ...m, content: m.content + parsed.text }
                      : m,
                  ),
                );
              }

              if (parsed.meta) {
                const { suggestLead, detectedEmail, detectedPhone, followUps } =
                  parsed.meta;

                if (detectedEmail) {
                  setLeadEmail((prev) => prev || detectedEmail);
                }
                if (detectedPhone) {
                  setLeadPhone((prev) => prev || detectedPhone);
                }

                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId
                      ? {
                          ...m,
                          suggestLead: Boolean(suggestLead),
                          followUps:
                            Array.isArray(followUps) && followUps.length > 0
                              ? followUps
                              : m.followUps,
                        }
                      : m,
                  ),
                );

                if (detectedEmail || detectedPhone) {
                  setAutoDetectedNotice(true);
                  setLeadFormOpen(true);
                }
              }
            } catch (err) {
              if (!(err instanceof SyntaxError)) throw err;
            }
          }
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          /* User intentionally stopped streaming; keep streamed text so far */
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId && !m.content.trim()
                ? { ...m, content: "*Response stopped.*" }
                : m,
            ),
          );
        } else {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    content:
                      err instanceof Error
                        ? `Could not reach the assistant (${err.message}). You can still share your details directly to Suhail on WhatsApp (**${WHATSAPP_DISPLAY}**) below.`
                        : `Please share your details directly to Suhail on WhatsApp (**${WHATSAPP_DISPLAY}**) below.`,
                    suggestLead: true,
                  }
                : m,
            ),
          );
        }
      } finally {
        abortRef.current = null;
        setIsLoading(false);
      }
    },
    [messages, isLoading],
  );

  /* ─── Submit Lead Capture -> /api/lead -> WhatsApp Handoff ─── */
  const handleLeadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLeadError("");

    const cleanEmail = leadEmail.trim();
    const cleanPhone = leadPhone.trim();
    const cleanName = leadName.trim();
    const cleanReq =
      leadRequirement.trim() ||
      getRecentUserTopic() ||
      "Project inquiry via bizzzup.com";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setLeadError("Please enter a valid email ID.");
      return;
    }

    const digits = cleanPhone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      setLeadError(
        "Please enter a valid phone / WhatsApp number (include country code if outside India).",
      );
      return;
    }

    setLeadSubmitting(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          requirement: cleanReq,
          recentTopic: getRecentUserTopic(),
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        whatsappUrl?: string;
        formattedMessage?: string;
        channels?: { whatsappCloudApi?: boolean; webhook?: boolean };
      };

      if (!res.ok || !data.ok || !data.whatsappUrl || !data.formattedMessage) {
        throw new Error(
          data.error || "Unable to prepare your WhatsApp details.",
        );
      }

      const leadRecord: SubmittedLead = {
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        requirement: cleanReq,
        whatsappUrl: data.whatsappUrl,
        formattedMessage: data.formattedMessage,
        autoSentViaServer: Boolean(
          data.channels?.whatsappCloudApi || data.channels?.webhook,
        ),
      };

      setSubmittedLead(leadRecord);
      setLeadFormOpen(false);
      setAutoDetectedNotice(false);

      const now = Date.now();
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-lead-${now}`,
          role: "assistant",
          content: `Your details are ready to send to **Suhail (${WHATSAPP_DISPLAY})**:\n- **Email:** \`${cleanEmail}\`\n- **Phone:** \`${cleanPhone}\`${cleanName ? `\n- **Name:** ${cleanName}` : ""}\n\nTap **Open WhatsApp & Send to Suhail** below to open WhatsApp with your details pre-filled.`,
          timestamp: now,
          suggestLead: false,
        },
      ]);
    } catch (err) {
      setLeadError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLeadSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submittedLead) return;
    try {
      await navigator.clipboard.writeText(submittedLead.formattedMessage);
      setCopiedLead(true);
      setTimeout(() => setCopiedLead(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const panelSizeClass = isMobile
    ? "left-[max(0.75rem,env(safe-area-inset-left,0px))] right-[max(0.75rem,env(safe-area-inset-right,0px))] top-[max(0.75rem,env(safe-area-inset-top,0px))] bottom-[max(0.75rem,env(safe-area-inset-bottom,0px))]"
    : isExpanded
      ? "bottom-[max(1.5rem,env(safe-area-inset-bottom,0px))] right-[max(1.5rem,env(safe-area-inset-right,0px))] h-[min(740px,calc(100dvh-3rem))] w-[min(560px,calc(100vw-3rem))]"
      : "bottom-[max(1.5rem,env(safe-area-inset-bottom,0px))] right-[max(1.5rem,env(safe-area-inset-right,0px))] h-[min(640px,calc(100dvh-3rem))] w-[min(436px,calc(100vw-3rem))]";

  return (
    <div data-no-click-spark className="contents">
      {/* Floating Chat Trigger Orb */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="chat-bubble"
            type="button"
            variants={noMotion ? undefined : bubbleVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setIsOpen(true)}
            className="group fixed z-[1050] flex h-14 w-14 min-h-14 min-w-14 items-center justify-center rounded-full cursor-pointer chat-bubble-shadow bottom-[max(1.5rem,env(safe-area-inset-bottom,0px))] right-[max(1.5rem,env(safe-area-inset-right,0px))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-deep"
            whileHover={noMotion ? {} : { scale: 1.07, y: -2 }}
            whileTap={noMotion ? {} : { scale: 0.94 }}
            aria-label="Open Bizzzup AI assistant"
          >
            {/* Ambient pulse halo */}
            <span
              className="pointer-events-none absolute -inset-1 rounded-full bg-accent-1/35"
              style={{
                animation: noMotion
                  ? "none"
                  : "pulse-ring 3.2s ease-out infinite",
              }}
            />

            {/* Rotating prism rim */}
            <span
              className={`pointer-events-none absolute inset-0 rounded-full p-[1.5px] overflow-hidden ${
                noMotion ? "" : "chatbot-orbit"
              }`}
              style={{
                background:
                  "conic-gradient(from 0deg, #38bdf8, #2997ff, #8e7dff, #30d158, #38bdf8)",
              }}
            />

            {/* Deep cobalt-azure glass core */}
            <span
              className="pointer-events-none absolute inset-[1.5px] rounded-full transition-transform duration-300"
              style={{
                background:
                  "radial-gradient(circle at 28% 22%, #38bdf8 0%, #0071e3 46%, #0c2356 100%)",
                boxShadow: "inset 0 1px 1.5px rgba(255, 255, 255, 0.45)",
              }}
            />

            {/* Bespoke AI Bot Emblem */}
            <span className="relative z-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <ChatbotEmblem size={31} animated={!noMotion} />
            </span>

            {/* Live online indicator dot */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-0.5 -right-0.5 z-20 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#03050a]"
            >
              <span className="h-2 w-2 rounded-full bg-accent-2 shadow-[0_0_8px_rgba(48,209,88,0.85)]" />
            </span>

            {/* Desktop hover prompt pill positioned cleanly above the orb */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-full right-0 mb-2.5 hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/14 bg-[#0c111d]/95 px-3 py-1.5 font-mono text-[11px] font-medium text-text-primary shadow-[0_12px_28px_rgba(0,0,0,0.65)] backdrop-blur-xl opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
              <span>
                {messages.length > 0 ? "Resume Bizzzup AI" : "Ask Bizzzup AI"}
              </span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Backdrop Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chat-overlay"
            variants={noMotion ? undefined : overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[1049] bg-black/65 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Chat Interface Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chat-panel"
            role="dialog"
            aria-label="Bizzzup AI Assistant"
            variants={noMotion ? undefined : panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`fixed z-[1050] transition-[width,height] duration-300 ease-out ${panelSizeClass}`}
          >
            <div className="relative flex flex-col h-full rounded-[24px] overflow-hidden bg-[#0b101d] border border-white/14 chat-panel-shadow">
              {/* Header */}
              <div className="relative px-4 py-3 border-b border-white/10 bg-[#0e1526]/95 backdrop-blur-xl">
                <div
                  className="absolute top-0 left-6 right-6 h-px"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #2997ff, #8e7dff, #30d158, transparent)",
                    opacity: 0.65,
                  }}
                />
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <SystemAvatar />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-display font-bold text-[13.5px] text-text-primary tracking-tight truncate">
                          Bizzzup AI
                        </h3>
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full font-mono text-[9px] uppercase tracking-wider bg-accent-2/15 text-accent-2 border border-accent-2/25 shrink-0">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
                          Live
                        </span>
                      </div>
                      <span className="block font-mono text-[10px] text-text-muted tracking-wide truncate">
                        {isLoading ? "Responding..." : "Studio AI assistant"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openLeadCapture()}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 font-mono text-[10px] font-medium transition-colors ${
                        leadFormOpen
                          ? "border-[#25D366]/60 bg-[#25D366]/22 text-[#4ade80]"
                          : "border-accent-2/35 bg-accent-2/12 text-accent-2 hover:bg-accent-2/20"
                      }`}
                    >
                      <WhatsAppIcon size={12} />
                      <span>WhatsApp</span>
                    </button>

                    {(messages.length > 0 || submittedLead) && (
                      <button
                        type="button"
                        onClick={handleResetChat}
                        title="Start new conversation"
                        aria-label="Start new conversation"
                        className="w-8 h-8 flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-text-muted hover:text-text-primary hover:border-white/25 transition-colors"
                      >
                        <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} />
                      </button>
                    )}

                    {!isMobile && (
                      <button
                        type="button"
                        onClick={() => setIsExpanded((prev) => !prev)}
                        title={isExpanded ? "Compact view" : "Expand chat"}
                        aria-label={
                          isExpanded ? "Compact chat panel" : "Expand chat panel"
                        }
                        className="w-8 h-8 flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-text-muted hover:text-text-primary hover:border-white/25 transition-colors"
                      >
                        {isExpanded ? (
                          <Minimize2 className="h-3.5 w-3.5" strokeWidth={2} />
                        ) : (
                          <Maximize2 className="h-3.5 w-3.5" strokeWidth={2} />
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="w-8 h-8 flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-text-muted hover:text-text-primary hover:border-white/25 transition-colors"
                      aria-label="Close chat"
                    >
                      <X className="h-4 w-4" strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Message Feed */}
              <div
                ref={feedRef}
                onScroll={handleFeedScroll}
                className="relative flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-4 bg-[#060911]"
                role="log"
                aria-live="polite"
                aria-label="Conversation messages"
              >
                {/* Concierge Welcome Stage */}
                {messages.length === 0 && !leadFormOpen && (
                  <div className="py-2 space-y-4">
                    {/* Hero Concierge Card */}
                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0f172a]/95 to-[#0a0f1d]/95 p-4">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-12 right-0 h-32 w-40 rounded-full bg-accent-1/18 blur-2xl"
                      />
                      <div className="relative flex items-start gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#38bdf8]/30 via-[#0071e3]/25 to-[#8e7dff]/30 border border-accent-1/35">
                          <ChatbotEmblem size={26} animated={!noMotion} />
                        </div>
                        <div className="min-w-0">
                          <p className="font-display text-[14.5px] font-bold tracking-tight text-text-primary">
                            How can Bizzzup AI help?
                          </p>
                          <p className="mt-1 text-[12.5px] leading-relaxed text-text-secondary">
                            Ask about our 45-day Core MVP pricing, shipped AI
                            platforms, case studies, or technical architecture.
                          </p>
                        </div>
                      </div>

                      <div className="relative mt-3 pt-3 border-t border-white/[0.08] flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-text-muted">
                        <span className="text-text-secondary">Since 2021</span>
                        <span aria-hidden="true" className="text-white/20">
                          ·
                        </span>
                        <span>35+ brands</span>
                        <span aria-hidden="true" className="text-white/20">
                          ·
                        </span>
                        <span>6 global markets</span>
                      </div>
                    </div>

                    {/* 2x2 Tactile Starter Prompt Cards */}
                    <div>
                      <p className="mb-2 px-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                        Suggested topics
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {STARTER_PROMPTS.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => sendMessage(item.prompt)}
                            className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0c1220] p-3 text-left transition-all hover:border-accent-1/40 hover:bg-[#111a2e]"
                          >
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                                <StarterIcon kind={item.icon} />
                              </span>
                              <ArrowRight
                                className="h-3.5 w-3.5 text-text-muted opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-accent-1"
                                strokeWidth={2}
                              />
                            </div>
                            <p className="font-display text-[12.5px] font-semibold text-text-primary leading-snug">
                              {item.label}
                            </p>
                            <p className="mt-0.5 text-[11px] text-text-muted leading-snug">
                              {item.hint}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quick Direct Shortcuts */}
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={DISCOVERY_CALL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-accent-1/28 bg-accent-1/10 px-3 py-2 text-[11.5px] font-medium text-text-primary transition-colors hover:border-accent-1/50 hover:bg-accent-1/18"
                      >
                        <Calendar className="h-3.5 w-3.5 text-accent-1 shrink-0" strokeWidth={2} />
                        <span className="truncate">Book 45-min Call</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0 text-accent-1" strokeWidth={2} />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleJumpToSection("#company-profile")}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[11.5px] font-medium text-text-secondary transition-colors hover:border-white/25 hover:text-text-primary"
                      >
                        <FileText className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                        <span className="truncate">2027 Profile PDF</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Conversation Turns */}
                {messages.map((msg, idx) => {
                  const isLastMessage = idx === messages.length - 1;
                  const isStreamingThis =
                    isLastMessage && msg.role === "assistant" && isLoading;

                  return (
                    <motion.div
                      key={msg.id}
                      variants={noMotion ? undefined : messageFadeUp}
                      initial="hidden"
                      animate="visible"
                      className={`flex flex-col gap-2 ${
                        msg.role === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`flex gap-2.5 max-w-full ${
                          msg.role === "user" ? "justify-end" : "justify-start"
                        }`}
                      >
                        {msg.role === "assistant" && (
                          <div className="mt-0.5">
                            <SystemAvatar size="sm" />
                          </div>
                        )}
                        <div className="flex flex-col max-w-[87%] min-w-0">
                          <div
                            className={`flex items-center gap-2 mb-1 ${
                              msg.role === "user"
                                ? "justify-end"
                                : "justify-between"
                            }`}
                          >
                            <span className="font-mono text-[9px] text-text-muted uppercase tracking-widest">
                              {msg.role === "user" ? "You" : "Bizzzup AI"}
                            </span>
                            {msg.role === "assistant" &&
                              msg.content &&
                              !isStreamingThis && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleCopyMessage(msg.id, msg.content)
                                  }
                                  className="inline-flex items-center gap-1 font-mono text-[9.5px] text-text-muted hover:text-text-primary transition-colors"
                                  aria-label="Copy response"
                                >
                                  {copiedMsgId === msg.id ? (
                                    <>
                                      <Check
                                        className="h-3 w-3 text-accent-2"
                                        strokeWidth={2.2}
                                      />
                                      <span className="text-accent-2">
                                        Copied
                                      </span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="h-3 w-3" strokeWidth={2} />
                                      <span>Copy</span>
                                    </>
                                  )}
                                </button>
                              )}
                          </div>

                          <div
                            className={`px-3.5 py-2.5 text-[13px] leading-relaxed font-body break-words ${
                              msg.role === "user"
                                ? "rounded-2xl rounded-br-sm text-white bg-gradient-to-br from-[#1b82f2] to-[#0066d6] shadow-[0_6px_18px_rgba(0,113,227,0.3)]"
                                : "rounded-2xl rounded-bl-sm text-text-primary bg-[#0f1627] border border-white/10"
                            }`}
                          >
                            {msg.role === "assistant" ? (
                              msg.content ? (
                                <div>
                                  {renderMarkdown(msg.content, () =>
                                    setIsOpen(false),
                                  )}
                                  {isStreamingThis && (
                                    <span
                                      aria-hidden="true"
                                      className="inline-block ml-1 h-3.5 w-1.5 align-middle rounded-sm bg-accent-1 animate-pulse"
                                    />
                                  )}
                                </div>
                              ) : (
                                <TypingIndicator />
                              )
                            ) : (
                              msg.content
                            )}
                          </div>

                          <span
                            className={`font-mono text-[9px] text-text-muted mt-1 px-0.5 ${
                              msg.role === "user" ? "text-right" : "text-left"
                            }`}
                          >
                            {new Date(msg.timestamp).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </div>

                      {/* Dynamic Contextual Follow-up Suggestions */}
                      {msg.role === "assistant" &&
                        isLastMessage &&
                        !isLoading &&
                        !leadFormOpen &&
                        msg.followUps &&
                        msg.followUps.length > 0 && (
                          <div className="ml-9 flex flex-wrap gap-1.5 w-[calc(100%-2.25rem)]">
                            {msg.followUps.map((followUp) => (
                              <button
                                key={followUp}
                                type="button"
                                onClick={() => sendMessage(followUp)}
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#0d1424] px-3 py-1.5 text-[11.5px] text-text-secondary transition-all hover:border-accent-1/45 hover:bg-[#121c33] hover:text-text-primary text-left"
                              >
                                <Sparkles
                                  className="h-3 w-3 shrink-0 text-accent-1"
                                  strokeWidth={2}
                                />
                                <span>{followUp}</span>
                              </button>
                            ))}
                          </div>
                        )}

                      {/* Contextual WhatsApp Handoff Prompt */}
                      {msg.role === "assistant" &&
                        msg.suggestLead &&
                        isLastMessage &&
                        !leadFormOpen &&
                        !submittedLead &&
                        !isLoading && (
                          <div className="ml-9 rounded-2xl border border-accent-2/30 bg-gradient-to-br from-accent-2/[0.09] to-[#0a131f] p-3.5 w-[calc(100%-2.25rem)]">
                            <p className="text-[12px] font-medium text-text-primary mb-2.5">
                              Want a fixed-scope quote or direct founder reply on
                              WhatsApp?
                            </p>
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() => openLeadCapture()}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1.5 text-[11.5px] font-semibold text-[#04180c] transition-opacity hover:opacity-95"
                              >
                                <WhatsAppIcon size={13} />
                                <span>Share Email &amp; Phone to WhatsApp</span>
                              </button>
                              <a
                                href={DISCOVERY_CALL_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 text-[11px] font-medium text-text-primary hover:border-white/30"
                              >
                                <span>Book 45-min Call</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5"
                                  strokeWidth={2}
                                />
                              </a>
                            </div>
                          </div>
                        )}
                    </motion.div>
                  );
                })}

                {/* Inline Guided Lead Capture Form -> WhatsApp */}
                {leadFormOpen && (
                  <div className="rounded-2xl border border-accent-2/35 bg-[#0d1624] p-4 shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#25D366]/18 text-[#25D366]">
                          <WhatsAppIcon size={15} />
                        </span>
                        <div>
                          <p className="font-display text-[13px] font-bold text-text-primary leading-tight">
                            Send Details to WhatsApp
                          </p>
                          <p className="font-mono text-[10px] text-text-muted">
                            Direct to Suhail · {WHATSAPP_DISPLAY}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setLeadFormOpen(false)}
                        className="font-mono text-[10px] text-text-muted hover:text-text-primary px-2 py-1"
                      >
                        Cancel
                      </button>
                    </div>

                    {autoDetectedNotice && (
                      <div className="mb-3 rounded-xl border border-accent-1/25 bg-accent-1/10 px-3 py-1.5 font-mono text-[10.5px] text-accent-1">
                        Pre-filled contact details detected from your message.
                      </div>
                    )}

                    <form onSubmit={handleLeadSubmit} className="space-y-2.5">
                      <div>
                        <label
                          htmlFor="chat-lead-name"
                          className="block font-mono text-[10px] uppercase tracking-wider text-text-muted mb-1"
                        >
                          Name
                        </label>
                        <input
                          id="chat-lead-name"
                          type="text"
                          value={leadName}
                          onChange={(e) => setLeadName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-white/12 bg-[#060911] px-3 py-2 text-[16px] sm:text-[13px] text-text-primary placeholder:text-text-muted focus:border-accent-2 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="chat-lead-email"
                          className="block font-mono text-[10px] uppercase tracking-wider text-text-muted mb-1"
                        >
                          Email ID <span className="text-accent-2">*</span>
                        </label>
                        <input
                          id="chat-lead-email"
                          type="email"
                          required
                          value={leadEmail}
                          onChange={(e) => setLeadEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-white/12 bg-[#060911] px-3 py-2 text-[16px] sm:text-[13px] text-text-primary placeholder:text-text-muted focus:border-accent-2 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="chat-lead-phone"
                          className="block font-mono text-[10px] uppercase tracking-wider text-text-muted mb-1"
                        >
                          Phone / WhatsApp Number{" "}
                          <span className="text-accent-2">*</span>
                        </label>
                        <input
                          id="chat-lead-phone"
                          type="tel"
                          required
                          value={leadPhone}
                          onChange={(e) => setLeadPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-xl border border-white/12 bg-[#060911] px-3 py-2 text-[16px] sm:text-[13px] text-text-primary placeholder:text-text-muted focus:border-accent-2 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="chat-lead-req"
                          className="block font-mono text-[10px] uppercase tracking-wider text-text-muted mb-1"
                        >
                          Project / Query
                        </label>
                        <input
                          id="chat-lead-req"
                          type="text"
                          value={leadRequirement}
                          onChange={(e) => setLeadRequirement(e.target.value)}
                          placeholder="AI MVP, Voice AI, UX redesign, D2C automation..."
                          className="w-full rounded-xl border border-white/12 bg-[#060911] px-3 py-2 text-[16px] sm:text-[13px] text-text-primary placeholder:text-text-muted focus:border-accent-2 focus:outline-none"
                        />
                      </div>

                      {leadError && (
                        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 font-mono text-[11px] text-red-200">
                          {leadError}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={leadSubmitting}
                        className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-[13px] font-semibold text-[#04180c] transition-opacity hover:opacity-95 disabled:opacity-60"
                      >
                        <WhatsAppIcon size={15} />
                        <span>
                          {leadSubmitting
                            ? "Preparing WhatsApp message..."
                            : "Continue to WhatsApp"}
                        </span>
                      </button>
                    </form>
                  </div>
                )}

                {/* Post-Submit WhatsApp Ready Card */}
                {submittedLead && !leadFormOpen && (
                  <div className="rounded-2xl border border-[#25D366]/40 bg-gradient-to-b from-[#0d2219] to-[#081214] p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#25D366]">
                        <span className="h-2 w-2 rounded-full bg-[#25D366]" />
                        {submittedLead.autoSentViaServer
                          ? "Delivered · Open WhatsApp Chat"
                          : "Ready for WhatsApp"}
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setShowMessagePreview((p) => !p)}
                          className="font-mono text-[10px] text-text-muted hover:text-text-primary underline underline-offset-2"
                        >
                          {showMessagePreview ? "Hide preview" : "Preview"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setLeadFormOpen(true)}
                          className="font-mono text-[10px] text-text-muted hover:text-text-primary underline underline-offset-2"
                        >
                          Edit
                        </button>
                      </div>
                    </div>

                    {showMessagePreview && (
                      <pre className="whitespace-pre-wrap rounded-xl border border-white/10 bg-[#050911] p-3 font-mono text-[11px] leading-relaxed text-text-secondary">
                        {submittedLead.formattedMessage}
                      </pre>
                    )}

                    <a
                      href={submittedLead.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-[13px] font-semibold text-[#04180c] transition-opacity hover:opacity-95"
                    >
                      <WhatsAppIcon size={15} />
                      <span>Open WhatsApp &amp; Send to Suhail</span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0"
                        strokeWidth={2.2}
                      />
                    </a>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <a
                        href={DISCOVERY_CALL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-accent-1 hover:underline"
                      >
                        <span>Or book 45-min Call</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-text-secondary hover:text-text-primary"
                      >
                        {copiedLead ? (
                          <>
                            <Check
                              className="h-3.5 w-3.5 text-accent-2"
                              strokeWidth={2.2}
                            />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" strokeWidth={2} />
                            <span>Copy details</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Floating Scroll-to-Bottom Pill when scrolled up */}
              <AnimatePresence>
                {showScrollBottom && (
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    onClick={() => {
                      setShowScrollBottom(false);
                      scrollToBottom(true);
                    }}
                    className="absolute bottom-[98px] left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-[#0e1526]/95 px-3 py-1.5 font-mono text-[10.5px] text-text-primary shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-md hover:border-accent-1/50"
                  >
                    <ArrowDown className="h-3 w-3 text-accent-1" strokeWidth={2.2} />
                    <span>Latest messages</span>
                  </motion.button>
                )}
              </AnimatePresence>

              {/* Composer Area */}
              <div className="bg-[#0e1526] border-t border-white/10 px-3.5 pt-2.5 pb-2.5">
                <form onSubmit={handleSubmit} className="flex items-end gap-2">
                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about pricing, case studies, AI stack..."
                    rows={1}
                    className="flex-1 resize-none rounded-xl px-3.5 py-2.5 text-[16px] sm:text-[13.5px] font-body text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-1/60 transition-colors bg-[#060911] border border-white/12 leading-snug"
                    style={{ maxHeight: "112px", minHeight: "42px" }}
                    aria-label="Ask Bizzzup AI"
                    disabled={isLoading}
                  />

                  {isLoading ? (
                    <button
                      type="button"
                      onClick={handleStopStreaming}
                      className="flex items-center justify-center w-10 h-10 shrink-0 rounded-full border border-white/18 bg-white/[0.08] text-text-primary transition-colors hover:border-red-400/50 hover:bg-red-500/15 hover:text-red-200"
                      aria-label="Stop generating"
                      title="Stop generating"
                    >
                      <Square className="h-3.5 w-3.5 fill-current" strokeWidth={2} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!input.trim()}
                      className="flex items-center justify-center w-10 h-10 shrink-0 rounded-full text-white disabled:opacity-35 transition-all tech-btn-primary"
                      aria-label="Send message"
                    >
                      <Send className="h-4 w-4" strokeWidth={2} />
                    </button>
                  )}
                </form>

                <div className="mt-1.5 flex items-center justify-between px-1 font-mono text-[9.5px] text-text-muted">
                  <span className="hidden sm:inline">
                    Enter to send · Shift+Enter for new line
                  </span>
                  <span className="sm:hidden">Bizzzup AI Concierge</span>
                  <a
                    href={DISCOVERY_CALL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-text-secondary hover:text-accent-1 transition-colors"
                  >
                    <span>Book 1-on-1 Call</span>
                    <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
