"use client";

import { useState, useEffect, type FormEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Download, ExternalLink, X } from "lucide-react";
import { PROFILE_DECKS, type ProfileDeck } from "@/data/companyProfile";
import { EXPO_OUT } from "@/lib/animations";
import { DISCOVERY_CALL_URL } from "@/lib/links";

export const OPEN_PROFILE_DOWNLOAD_EVENT = "bizzzup:open-profile-download";

export function triggerProfileDownloadModal(deckId = "bizzzup-company-profile") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_PROFILE_DOWNLOAD_EVENT, { detail: { deckId } }),
  );
}

function triggerBrowserDownload(url: string, filename: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export default function ProfileDownloadModal() {
  const [open, setOpen] = useState(false);
  const [deck, setDeck] = useState<ProfileDeck>(PROFILE_DECKS[0]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [downloadMeta, setDownloadMeta] = useState<{
    url: string;
    filename: string;
    title: string;
    slidesUrl?: string | null;
  } | null>(null);

  const prefersReduced = useReducedMotion();
  const noMotion = !!prefersReduced;

  useEffect(() => {
    const onOpen = (e: Event) => {
      const custom = e as CustomEvent<{ deckId?: string }>;
      const targetId = custom.detail?.deckId || "bizzzup-company-profile";
      const found = PROFILE_DECKS.find((d) => d.id === targetId) ?? PROFILE_DECKS[0];
      setDeck(found);
      setErrorMsg("");
      setStatus("idle");
      setDownloadMeta(null);
      setOpen(true);
    };

    window.addEventListener(OPEN_PROFILE_DOWNLOAD_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_PROFILE_DOWNLOAD_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const cleanCompany = company.trim();

    if (!cleanName) {
      setErrorMsg("Please enter your full name.");
      setStatus("error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg("Please enter a valid work email address.");
      setStatus("error");
      return;
    }
    const digits = cleanPhone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      setErrorMsg("Please enter a valid phone / WhatsApp number.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/profile-download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          company: cleanCompany,
          deckId: deck.id,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        downloadUrl?: string;
        downloadName?: string;
        slidesUrl?: string | null;
        deckTitle?: string;
      };

      if (!res.ok || !data.ok || !data.downloadUrl || !data.downloadName) {
        throw new Error(data.error || "Unable to unlock the PDF. Please try again.");
      }

      setDownloadMeta({
        url: data.downloadUrl,
        filename: data.downloadName,
        title: data.deckTitle || deck.title,
        slidesUrl: data.slidesUrl ?? deck.slidesUrl ?? null,
      });
      setStatus("success");
      triggerBrowserDownload(data.downloadUrl, data.downloadName);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
      setStatus("error");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="profile-download-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-download-title"
          className="fixed inset-0 z-[2100] flex items-center justify-center overflow-y-auto overscroll-contain px-4 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={() => setOpen(false)}
        >
          <div
            className="fixed inset-0 bg-black/82 backdrop-blur-2xl"
            aria-hidden="true"
          />

          <motion.div
            className="relative z-10 w-full max-w-[520px] rounded-[26px] border border-white/14 bg-[#0c111d] shadow-[0_32px_100px_rgba(0,0,0,0.9)] overflow-hidden"
            initial={noMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={noMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EXPO_OUT }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top luminous hairline */}
            <div
              className="h-px w-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #2997ff, #38bdf8, #30d158, transparent)",
              }}
            />

            {/* Header */}
            <div className="relative px-6 pt-7 pb-5 sm:px-8 border-b border-white/10">
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close download form"
                className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-text-secondary transition-colors hover:border-white/25 hover:text-text-primary"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>

              <div className="pr-12 mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-1/14 border border-accent-1/30 px-3 py-1 font-mono text-[0.64rem] uppercase tracking-[0.11em] text-accent-1">
                  Official Deck · {deck.meta}
                </span>
              </div>

              <h2
                id="profile-download-title"
                className="font-display text-2xl font-bold tracking-tight text-text-primary pr-10 mb-1.5"
              >
                {status === "success"
                  ? "Company Profile Unlocked"
                  : `Download ${deck.title}`}
              </h2>
              <p className="text-[0.9rem] leading-relaxed text-text-secondary">
                {status === "success"
                  ? "Your PDF download has started automatically and your details have been shared with our team."
                  : "Fill in your contact details to unlock the instant PDF download."}
              </p>
            </div>

            {/* Body */}
            <div className="px-6 py-6 sm:px-8 sm:py-7">
              {status === "success" && downloadMeta ? (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-accent-2/35 bg-accent-2/[0.08] p-4 flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-2 text-[#04180c]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-text-primary">
                        {downloadMeta.title}
                      </p>
                      <p className="font-mono text-[0.72rem] text-text-secondary mt-0.5">
                        Details logged for suhail@bizzzup.com · PDF ready below
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <a
                      href={downloadMeta.url}
                      download={downloadMeta.filename}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full tech-btn-primary px-6 py-3 text-[0.92rem] font-semibold text-white transition-all"
                    >
                      <span>Download PDF Again</span>
                      <ArrowDown className="h-4 w-4" strokeWidth={2} />
                    </a>

                    <a
                      href={downloadMeta.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-[0.9rem] font-medium text-text-primary hover:border-white/30 transition-colors"
                    >
                      <span>Open Full PDF in New Tab</span>
                      <ExternalLink className="h-4 w-4" strokeWidth={1.9} />
                    </a>

                    {downloadMeta.slidesUrl && (
                      <a
                        href={downloadMeta.slidesUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.02] px-6 py-2.5 text-[0.86rem] font-medium text-text-secondary hover:border-white/25 hover:text-text-primary transition-colors"
                      >
                        <span>View in Google Slides</span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
                      </a>
                    )}
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={DISCOVERY_CALL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[0.76rem] text-accent-1 hover:underline"
                    >
                      <span>Book a 45-min 1-on-1 Discovery Call</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </a>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="font-mono text-[0.76rem] text-text-muted hover:text-text-primary"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="profile-dl-name"
                      className="block font-mono text-[0.68rem] uppercase tracking-[0.11em] text-text-muted mb-1.5"
                    >
                      Full Name <span className="text-accent-1">*</span>
                    </label>
                    <input
                      id="profile-dl-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      disabled={status === "submitting"}
                      className="w-full rounded-xl border border-white/12 bg-[#060911] px-4 py-3 text-[16px] sm:text-[0.94rem] text-text-primary placeholder:text-text-muted outline-none transition-all focus:border-accent-1 focus:ring-2 focus:ring-accent-1/25"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="profile-dl-email"
                        className="block font-mono text-[0.68rem] uppercase tracking-[0.11em] text-text-muted mb-1.5"
                      >
                        Work Email <span className="text-accent-1">*</span>
                      </label>
                      <input
                        id="profile-dl-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        disabled={status === "submitting"}
                        className="w-full rounded-xl border border-white/12 bg-[#060911] px-4 py-3 text-[16px] sm:text-[0.94rem] text-text-primary placeholder:text-text-muted outline-none transition-all focus:border-accent-1 focus:ring-2 focus:ring-accent-1/25"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="profile-dl-phone"
                        className="block font-mono text-[0.68rem] uppercase tracking-[0.11em] text-text-muted mb-1.5"
                      >
                        Phone / WhatsApp <span className="text-accent-1">*</span>
                      </label>
                      <input
                        id="profile-dl-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        disabled={status === "submitting"}
                        className="w-full rounded-xl border border-white/12 bg-[#060911] px-4 py-3 text-[16px] sm:text-[0.94rem] text-text-primary placeholder:text-text-muted outline-none transition-all focus:border-accent-1 focus:ring-2 focus:ring-accent-1/25"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="profile-dl-company"
                      className="block font-mono text-[0.68rem] uppercase tracking-[0.11em] text-text-muted mb-1.5"
                    >
                      Company / Brand (Optional)
                    </label>
                    <input
                      id="profile-dl-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your company or startup"
                      disabled={status === "submitting"}
                      className="w-full rounded-xl border border-white/12 bg-[#060911] px-4 py-3 text-[16px] sm:text-[0.94rem] text-text-primary placeholder:text-text-muted outline-none transition-all focus:border-accent-1 focus:ring-2 focus:ring-accent-1/25"
                    />
                  </div>

                  {status === "error" && errorMsg && (
                    <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 font-mono text-[0.76rem] text-red-200">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full tech-btn-primary px-6 py-3.5 text-[0.94rem] font-semibold text-white transition-all active:scale-[0.99] disabled:opacity-60"
                  >
                    <Download className="h-4 w-4 shrink-0" strokeWidth={2} />
                    <span>
                      {status === "submitting"
                        ? "Unlocking PDF..."
                        : "Unlock & Download PDF"}
                    </span>
                  </button>

                  <p className="text-center font-mono text-[0.68rem] text-text-muted">
                    Instant PDF download · Sent directly to our founder (suhail@bizzzup.com)
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
