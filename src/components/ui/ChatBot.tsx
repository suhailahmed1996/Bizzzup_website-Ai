"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  type ReactNode,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import { useIsMobile } from "@/hooks/useIsMobile";
import { QUICK_REPLIES } from "@/data/chatContext";
import { EXPO_OUT } from "@/lib/animations";
import { DISCOVERY_CALL_URL, WHATSAPP_DISPLAY } from "@/lib/links";

/* ─── types ─── */
interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  suggestLead?: boolean;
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
    transition: { duration: 0.28, ease: EXPO_OUT },
  },
};

const bubbleVariants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 300, damping: 22, delay: 0.5 },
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
  /(\[[^\]]+\]\((?:https?:\/\/|\/)[^)\s]+\)|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|https?:\/\/[^\s)]+)/g;

function renderInline(text: string, keyPrefix: string): ReactNode[] {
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
        const external = href.startsWith("http");
        nodes.push(
          <a
            key={key}
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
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
          className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.82em] text-text-primary"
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

function renderMarkdown(text: string): ReactNode {
  const lines = text.split("\n");
  const elements: ReactNode[] = [];
  let listItems: string[] = [];
  let listKey = 0;

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`list-${listKey++}`} className="my-2 space-y-1.5 pl-4">
          {listItems.map((item, i) => (
            <li key={i} className="list-disc text-[13px] leading-relaxed text-text-secondary">
              {renderInline(item, `li-${listKey}-${i}`)}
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

    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
    } else {
      flushList();
      if (line.trim() === "") {
        elements.push(<div key={`sp-${i}`} className="h-1.5" />);
      } else {
        elements.push(
          <p key={`p-${i}`} className="my-0.5 text-[13px] leading-relaxed text-text-secondary">
            {renderInline(line, `p-${i}`)}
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
    <div className="flex items-center gap-1.5 px-3.5 py-2.5">
      <span className="font-mono text-[10px] text-text-muted uppercase tracking-wider mr-1">
        Thinking
      </span>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="block w-1.5 h-1.5 rounded-full bg-accent-1 opacity-70"
          style={{
            animation: "typing-dot 1.4s ease-in-out infinite",
            animationDelay: `${i * 0.18}s`,
          }}
        />
      ))}
    </div>
  );
}

function SystemNodeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="text-accent-1">
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
      <circle cx="12" cy="4" r="1.5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="4" cy="16" r="1.5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="20" cy="16" r="1.5" stroke="currentColor" strokeWidth="1.3" />
      <line x1="12" y1="9" x2="12" y2="5.5" stroke="currentColor" strokeWidth="1.1" opacity="0.55" />
      <line x1="9.5" y1="13.5" x2="5.5" y2="15" stroke="currentColor" strokeWidth="1.1" opacity="0.55" />
      <line x1="14.5" y1="13.5" x2="18.5" y2="15" stroke="currentColor" strokeWidth="1.1" opacity="0.55" />
    </svg>
  );
}

function SystemAvatar({ size = "md" }: { size?: "sm" | "md" }) {
  const dim = size === "sm" ? "w-7 h-7" : "w-9 h-9";
  const iconSize = size === "sm" ? 14 : 18;
  return (
    <div
      className={`${dim} rounded-xl flex items-center justify-center relative shrink-0 bg-accent-1/12 border border-accent-1/25`}
    >
      <SystemNodeIcon size={iconSize} />
    </div>
  );
}

function WhatsAppIcon({ size = 14 }: { size?: number }) {
  return <MessageCircle style={{ width: size, height: size }} strokeWidth={2} aria-hidden="true" />;
}

function BubbleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="12" cy="5" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="5.5" cy="16" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="18.5" cy="16" r="1.5" fill="currentColor" stroke="none" />
      <line x1="12" y1="8.5" x2="12" y2="6.5" opacity="0.65" />
      <line x1="9" y1="14" x2="7" y2="15" opacity="0.65" />
      <line x1="15" y1="14" x2="17" y2="15" opacity="0.65" />
    </svg>
  );
}

function CloseIcon() {
  return <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />;
}

function SendIcon() {
  return <Send className="h-4 w-4" strokeWidth={2} aria-hidden="true" />;
}

/* ═══════════════════════════════════════════════════
   MAIN CHATBOT COMPONENT
   ═══════════════════════════════════════════════════ */

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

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

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobile();
  const noMotion = prefersReduced ?? false;

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: noMotion ? "auto" : "smooth" });
  }, [noMotion]);

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, leadFormOpen, submittedLead, isOpen, scrollToBottom]);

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
    },
    [leadRequirement, getRecentUserTopic],
  );

  /* ─── Send Chat Message + Stream Context Reply ─── */
  const sendMessage = useCallback(
    async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed || isLoading) return;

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
      setIsLoading(true);

      const assistantId = `assistant-${Date.now() + 1}`;
      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: "assistant", content: "", timestamp: Date.now() },
      ]);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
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
                if (parsed.meta.detectedEmail) {
                  setLeadEmail((prev) => prev || parsed.meta?.detectedEmail || "");
                }
                if (parsed.meta.detectedPhone) {
                  setLeadPhone((prev) => prev || parsed.meta?.detectedPhone || "");
                }
                if (parsed.meta.suggestLead) {
                  setMessages((prev) =>
                    prev.map((m) =>
                      m.id === assistantId ? { ...m, suggestLead: true } : m,
                    ),
                  );
                }
                if (parsed.meta.detectedEmail || parsed.meta.detectedPhone) {
                  setLeadFormOpen(true);
                }
              }
            } catch (err) {
              if (!(err instanceof SyntaxError)) throw err;
            }
          }
        }
      } catch (err) {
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
      } finally {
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
    const cleanReq = leadRequirement.trim() || getRecentUserTopic() || "Project inquiry via bizzzup.com";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setLeadError("Please enter a valid email ID.");
      return;
    }

    const digits = cleanPhone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      setLeadError("Please enter a valid phone / WhatsApp number (include country code if outside India).");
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
        throw new Error(data.error || "Unable to prepare your WhatsApp details.");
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

      const now = Date.now();
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-lead-${now}`,
          role: "assistant",
          content: `Your details are ready to send to **Suhail (${WHATSAPP_DISPLAY})**:\n- **Email:** \`${cleanEmail}\`\n- **Phone:** \`${cleanPhone}\`${cleanName ? `\n- **Name:** ${cleanName}` : ""}\n\nTap **Send on WhatsApp** below to open WhatsApp with your details pre-filled.`,
          timestamp: now,
          suggestLead: false,
        },
      ]);
    } catch (err) {
      setLeadError(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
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

  return (
    <div data-no-click-spark className="contents">
      {/* Floating Chat Trigger Bubble */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="chat-bubble"
            variants={noMotion ? undefined : bubbleVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setIsOpen(true)}
            className="fixed z-[1050] flex h-12 w-12 min-h-12 min-w-12 items-center justify-center rounded-full cursor-pointer bg-[#0071e3] chat-bubble-shadow bottom-[max(1.5rem,env(safe-area-inset-bottom,0px))] right-[max(1.5rem,env(safe-area-inset-right,0px))] transition-colors hover:bg-[#0077ed]"
            whileHover={noMotion ? {} : { scale: 1.07, y: -2 }}
            whileTap={noMotion ? {} : { scale: 0.94 }}
            aria-label="Open Bizzzup AI assistant"
          >
            <span
              className="absolute -inset-1 rounded-full bg-accent-1 opacity-25"
              style={{
                animation: noMotion ? "none" : "pulse-ring 3s ease-out infinite",
              }}
            />
            <span className="relative z-10 text-white">
              <BubbleIcon />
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
            className={`fixed z-[1050] ${
              isMobile
                ? "left-[max(0.75rem,env(safe-area-inset-left,0px))] right-[max(0.75rem,env(safe-area-inset-right,0px))] top-[max(0.75rem,env(safe-area-inset-top,0px))] bottom-[max(0.75rem,env(safe-area-inset-bottom,0px))]"
                : "bottom-[max(1.5rem,env(safe-area-inset-bottom,0px))] right-[max(1.5rem,env(safe-area-inset-right,0px))] h-[min(620px,calc(100dvh-3rem))] w-[min(430px,calc(100vw-3rem))]"
            }`}
          >
            <div className="flex flex-col h-full rounded-[24px] overflow-hidden bg-[#0c111d] border border-white/14 chat-panel-shadow">
              {/* Header */}
              <div className="relative px-4 py-3 border-b border-white/10 bg-[#0e1526]">
                <div
                  className="absolute top-0 left-4 right-4 h-px"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #2997ff, #30d158, transparent)",
                    opacity: 0.55,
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
                        {isLoading
                          ? "Searching studio context..."
                          : "Ask anything · Direct WhatsApp handoff"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openLeadCapture()}
                      className="inline-flex items-center gap-1.5 rounded-full border border-accent-2/35 bg-accent-2/14 px-2.5 py-1.5 font-mono text-[10px] font-medium text-accent-2 transition-colors hover:bg-accent-2/22"
                    >
                      <WhatsAppIcon size={12} />
                      <span>WhatsApp</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="w-8 h-8 flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-text-muted hover:text-text-primary hover:border-white/25 transition-colors"
                      aria-label="Close chat"
                    >
                      <CloseIcon />
                    </button>
                  </div>
                </div>
              </div>

              {/* Message Feed */}
              <div
                className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-4 bg-[#060911]"
                role="log"
                aria-live="polite"
                aria-label="Conversation messages"
              >
                {/* Welcome Card */}
                {messages.length === 0 && (
                  <div className="py-1 space-y-3.5">
                    <div className="rounded-2xl px-4 py-3.5 bg-[#0d1322] border border-white/10">
                      <p className="text-[13.5px] text-text-primary font-semibold mb-2">
                        Hi — I&apos;m the Bizzzup AI Labs assistant.
                      </p>
                      <p className="text-[12.5px] leading-relaxed text-text-secondary mb-2.5">
                        Ask me anything about our 2021–present track record, 45-day Core MVP pricing, shipped AI products, case studies, or tech stack.
                      </p>
                      <p className="text-[12px] leading-relaxed text-text-muted">
                        Ready to discuss your project? Share your <strong className="text-text-primary font-medium">email &amp; phone number</strong> anytime and I&apos;ll route it straight to Suhail on WhatsApp ({WHATSAPP_DISPLAY}).
                      </p>
                    </div>
                  </div>
                )}

                {/* Conversation Turns */}
                {messages.map((msg, idx) => {
                  const isLastMessage = idx === messages.length - 1;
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
                        <div className="flex flex-col max-w-[85%] min-w-0">
                          <span
                            className={`font-mono text-[9px] text-text-muted uppercase tracking-widest mb-1 ${
                              msg.role === "user" ? "text-right" : "text-left"
                            }`}
                          >
                            {msg.role === "user" ? "You" : "Bizzzup AI"}
                          </span>
                          <div
                            className={`px-3.5 py-2.5 text-[13px] leading-relaxed font-body break-words ${
                              msg.role === "user"
                                ? "rounded-2xl rounded-br-sm text-white bg-[#0071e3]"
                                : "rounded-2xl rounded-bl-sm text-text-primary bg-[#101627] border border-white/10"
                            }`}
                          >
                            {msg.role === "assistant"
                              ? msg.content
                                ? renderMarkdown(msg.content)
                                : <TypingIndicator />
                              : msg.content}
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

                      {/* Contextual WhatsApp Handoff Prompt */}
                      {msg.role === "assistant" &&
                        msg.suggestLead &&
                        isLastMessage &&
                        !leadFormOpen &&
                        !submittedLead &&
                        !isLoading && (
                          <div className="ml-9 rounded-2xl border border-accent-2/30 bg-accent-2/[0.08] p-3 w-[calc(100%-2.25rem)]">
                            <p className="text-[12px] font-medium text-text-primary mb-2">
                              Want a tailored scope or direct reply on WhatsApp?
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
                                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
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

                    <form onSubmit={handleLeadSubmit} className="space-y-2.5">
                      <div>
                        <label htmlFor="chat-lead-name" className="block font-mono text-[10px] uppercase tracking-wider text-text-muted mb-1">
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
                        <label htmlFor="chat-lead-email" className="block font-mono text-[10px] uppercase tracking-wider text-text-muted mb-1">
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
                        <label htmlFor="chat-lead-phone" className="block font-mono text-[10px] uppercase tracking-wider text-text-muted mb-1">
                          Phone / WhatsApp Number <span className="text-accent-2">*</span>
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
                        <label htmlFor="chat-lead-req" className="block font-mono text-[10px] uppercase tracking-wider text-text-muted mb-1">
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
                      <button
                        type="button"
                        onClick={() => setLeadFormOpen(true)}
                        className="font-mono text-[10px] text-text-muted hover:text-text-primary underline underline-offset-2"
                      >
                        Edit details
                      </button>
                    </div>

                    <a
                      href={submittedLead.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-[13px] font-semibold text-[#04180c] transition-opacity hover:opacity-95"
                    >
                      <WhatsAppIcon size={15} />
                      <span>Open WhatsApp &amp; Send to Suhail</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2.2} />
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
                            <Check className="h-3.5 w-3.5 text-accent-2" strokeWidth={2.2} />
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

              {/* Quick Replies (shown on welcome state) */}
              {messages.length === 0 && !leadFormOpen && (
                <div className="px-4 py-2.5 bg-[#060911] border-t border-white/8">
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_REPLIES.map((reply) => (
                      <button
                        key={reply}
                        type="button"
                        onClick={() => sendMessage(reply)}
                        className="px-2.5 py-1.5 rounded-xl font-mono text-[10.5px] text-text-secondary transition-colors bg-[#0d1322] border border-white/10 hover:border-accent-1/40 hover:text-text-primary text-left"
                      >
                        {reply}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Area */}
              <form
                onSubmit={handleSubmit}
                className="flex items-end gap-2 px-3.5 py-2.5 bg-[#0e1526] border-t border-white/10"
              >
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about pricing, case studies, AI stack..."
                  rows={1}
                  className="flex-1 resize-none rounded-xl px-3.5 py-2 text-[16px] sm:text-[13.5px] font-body text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-1/60 transition-colors bg-[#060911] border border-white/12"
                  style={{ maxHeight: "96px", minHeight: "40px" }}
                  aria-label="Ask Bizzzup AI"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="flex items-center justify-center w-10 h-10 shrink-0 rounded-full text-white disabled:opacity-35 transition-opacity bg-[#0071e3] hover:bg-[#0077ed]"
                  aria-label="Send message"
                >
                  <SendIcon />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
