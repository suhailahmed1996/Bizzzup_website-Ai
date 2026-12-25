"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Calendar, Mail, MapPin, Phone } from "lucide-react";
import { EXPO_OUT } from "@/lib/animations";
import { DISCOVERY_CALL_URL } from "@/lib/links";

const ROTATING_WORDS = ["real", "scalable", "bold", "intelligent"];

const OFFICE_ADDRESS =
  "105, ECR Road, Panaiyur, Chennai 600119, Tamil Nadu, India";

function RotatingContactWord() {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReduced) return;
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % ROTATING_WORDS.length);
        setVisible(true);
      }, 260);
    }, 2400);
    return () => clearInterval(id);
  }, [prefersReduced]);

  return (
    <span
      className="font-bold gradient-text transition-opacity duration-300 ease-out"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {ROTATING_WORDS[index]}
    </span>
  );
}

const CONTACT_ITEMS = [
  {
    featured: true,
    icon: <Calendar className="h-[18px] w-[18px]" strokeWidth={1.8} />,
    label: "1-on-1 Discovery Call · 45 Min",
    value: "Schedule directly on Calendly",
    href: DISCOVERY_CALL_URL,
  },
  {
    featured: false,
    icon: <Mail className="h-[18px] w-[18px]" strokeWidth={1.8} />,
    label: "Email",
    value: "hello@bizzzup.com",
    href: "mailto:hello@bizzzup.com",
  },
  {
    featured: false,
    icon: <Phone className="h-[18px] w-[18px]" strokeWidth={1.8} />,
    label: "Phone / WhatsApp",
    value: "+91 9003 020 030",
    href: "tel:+919003020030",
  },
  {
    featured: false,
    icon: <MapPin className="h-[18px] w-[18px]" strokeWidth={1.8} />,
    label: "Studio Office",
    value: OFFICE_ADDRESS,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE_ADDRESS)}`,
  },
] as const;

type FormStatus = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const prefersReduced = useReducedMotion();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please fill in your name, email, and project brief.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to send message.");
      }
      setStatus("success");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="relative bg-bg-deep py-16 sm:py-22 lg:py-28 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.02, margin: "80px 0px" }}
            transition={{ duration: 0.35, ease: EXPO_OUT }}
            className="lg:col-span-5 flex flex-col gap-7"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="block h-px w-6 bg-accent-1" />
                <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.14em] text-accent-1">
                  Get in Touch
                </span>
              </div>

              <h2
                className="font-display font-bold leading-[1.08] tracking-[-0.028em] text-text-primary mb-4"
                style={{ fontSize: "clamp(2rem, 4.4vw, 3.3rem)" }}
              >
                Let&apos;s build something{" "}
                <RotatingContactWord />.
              </h2>

              <p className="text-[1rem] leading-relaxed text-text-secondary">
                Book a 45-minute 1-on-1 discovery call directly on Calendly, or
                share your brief below and we&apos;ll reply with clear options.
              </p>
            </div>

            <div className="space-y-3">
              {CONTACT_ITEMS.map((item) => {
                const external = item.href.startsWith("http");
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`group flex items-start gap-4 rounded-2xl border p-4 transition-all duration-200 ${
                      item.featured
                        ? "border-accent-1/40 bg-gradient-to-r from-accent-1/[0.12] to-[#0c111d] hover:border-accent-1/70"
                        : "border-white/10 bg-[#0c111d] hover:border-accent-1/35 hover:bg-[#111829]"
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        item.featured
                          ? "border-accent-1/45 bg-[#0071e3] text-white"
                          : "border-accent-1/25 bg-accent-1/10 text-accent-1 group-hover:bg-[#0071e3] group-hover:text-white"
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <span
                        className={`font-mono text-[0.68rem] uppercase tracking-[0.12em] block mb-0.5 ${
                          item.featured ? "text-accent-1" : "text-text-muted"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[0.94rem] font-medium text-text-primary group-hover:text-accent-1 transition-colors break-words">
                        <span>{item.value}</span>
                        {item.featured && (
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-accent-1 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
                        )}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <span className="h-2 w-2 rounded-full bg-accent-2 shrink-0" />
              <span className="font-mono text-[0.74rem] text-text-secondary">
                Typically respond within 24 hours
              </span>
            </div>
          </motion.div>

          {/* Right Column: Contact Form Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.02, margin: "80px 0px" }}
            transition={{ duration: 0.35, delay: 0.05, ease: EXPO_OUT }}
            className="lg:col-span-7 apple-card rounded-[26px] sm:rounded-[28px] p-5 sm:p-8 lg:p-9"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[0.7rem] uppercase tracking-[0.1em] text-text-muted mb-2" htmlFor="contact-name">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={status === "loading" || status === "success"}
                    className="w-full rounded-xl border border-white/12 bg-[#060911] px-4 py-3.5 text-[16px] sm:text-[0.96rem] text-text-primary placeholder:text-text-muted outline-none transition-all focus:border-accent-1 focus:ring-2 focus:ring-accent-1/25 disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[0.7rem] uppercase tracking-[0.1em] text-text-muted mb-2" htmlFor="contact-email">
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@company.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === "loading" || status === "success"}
                    className="w-full rounded-xl border border-white/12 bg-[#060911] px-4 py-3.5 text-[16px] sm:text-[0.96rem] text-text-primary placeholder:text-text-muted outline-none transition-all focus:border-accent-1 focus:ring-2 focus:ring-accent-1/25 disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[0.7rem] uppercase tracking-[0.1em] text-text-muted mb-2" htmlFor="contact-subject">
                  Project Focus
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="AI Agents, Voice/RAG, Custom MVP, UX..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  disabled={status === "loading" || status === "success"}
                  className="w-full rounded-xl border border-white/12 bg-[#060911] px-4 py-3.5 text-[16px] sm:text-[0.96rem] text-text-primary placeholder:text-text-muted outline-none transition-all focus:border-accent-1 focus:ring-2 focus:ring-accent-1/25 disabled:opacity-60"
                />
              </div>

              <div>
                <label className="block font-mono text-[0.7rem] uppercase tracking-[0.1em] text-text-muted mb-2" htmlFor="contact-message">
                  Project Brief
                </label>
                <textarea
                  id="contact-message"
                  placeholder="Tell us about your goals, timeline, and current bottlenecks..."
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={status === "loading" || status === "success"}
                  className="w-full rounded-xl border border-white/12 bg-[#060911] px-4 py-3.5 text-[16px] sm:text-[0.96rem] text-text-primary placeholder:text-text-muted outline-none transition-all resize-y min-h-[130px] focus:border-accent-1 focus:ring-2 focus:ring-accent-1/25 disabled:opacity-60"
                />
              </div>

              {status === "success" && (
                <div className="flex items-center gap-3 rounded-xl border border-accent-2/30 bg-accent-2/10 px-4 py-3">
                  <span className="h-2 w-2 rounded-full bg-accent-2 shrink-0" />
                  <span className="font-mono text-[0.8rem] text-text-primary">
                    Message sent! We&apos;ll get back to you within 24 hours.
                  </span>
                </div>
              )}

              {status === "error" && errorMsg && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3">
                  <span className="font-mono text-[0.8rem] text-red-200">
                    {errorMsg}
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className="mt-2 inline-flex w-full items-center justify-center gap-2.5 rounded-full tech-btn-primary px-8 py-3.5 text-[0.96rem] font-medium text-white transition-all duration-200 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span>
                  {status === "loading"
                    ? "Sending…"
                    : status === "success"
                      ? "Message Sent"
                      : "Send Message"}
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
