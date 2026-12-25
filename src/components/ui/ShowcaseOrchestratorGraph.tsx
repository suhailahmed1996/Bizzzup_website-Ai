"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  Cpu,
  Database,
  Mic,
  FileSearch,
  ShoppingBag,
  Zap,
  ShieldCheck,
  Activity,
  type LucideIcon,
} from "lucide-react";
import { EXPO_OUT } from "@/lib/animations";

type NodeId = "ingest" | "orchestrator" | "reason" | "store" | "execute";

interface ScenarioNodeMeta {
  title: string;
  tag: string;
  stack: string[];
  detail: string;
}

interface Scenario {
  id: string;
  label: string;
  system: string;
  icon: LucideIcon;
  nodes: Record<NodeId, ScenarioNodeMeta>;
}

const SCENARIOS: readonly Scenario[] = [
  {
    id: "voice-ai",
    label: "Voice AI",
    system: "MediConsult · Cogniverse",
    icon: Mic,
    nodes: {
      ingest: {
        title: "INGEST",
        tag: "VAPI + Deepgram",
        stack: ["VAPI", "Deepgram STT", "Twilio"],
        detail: "Streams live patient calls into real-time speech transcripts with caller identity verification.",
      },
      orchestrator: {
        title: "ORCHESTRATOR",
        tag: "CrewAI Router",
        stack: ["CrewAI", "Flask Gateway", "Socket.IO"],
        detail: "Coordinates triage, doctor availability checks, and asynchronous SOAP drafting without blocking call latency.",
      },
      reason: {
        title: "REASON",
        tag: "Gemini Clinical",
        stack: ["Google Gemini", "Structured SOAP", "Guardrails"],
        detail: "Extracts vitals, symptoms, and prescription drafts for mandatory clinician sign-off.",
      },
      store: {
        title: "STORE",
        tag: "MongoDB + GridFS",
        stack: ["MongoDB", "GridFS", "Role-Scoped RBAC"],
        detail: "Persists encrypted patient records, visit history, and signed clinical PDFs.",
      },
      execute: {
        title: "EXECUTE",
        tag: "Outlook + Rx Sync",
        stack: ["Microsoft Graph", "PDF Rx", "SMS/Email"],
        detail: "Books verified calendar slots and delivers doctor-approved prescriptions to the patient.",
      },
    },
  },
  {
    id: "legal-agents",
    label: "Multi-Agent",
    system: "Legal Assistant · 4+ Crews",
    icon: FileSearch,
    nodes: {
      ingest: {
        title: "INGEST",
        tag: "Mistral OCR",
        stack: ["Mistral OCR", "PDF + Scans", "Multilingual"],
        detail: "Converts scanned regional contracts and PDFs into clean, structured clauses.",
      },
      orchestrator: {
        title: "ORCHESTRATOR",
        tag: "4+ CrewAI Teams",
        stack: ["CrewAI", "LangChain", "Policy Router"],
        detail: "Dispatches parallel specialist crews for diffing, clause listing, risk flagging, and legal lookup.",
      },
      reason: {
        title: "REASON",
        tag: "Gemini + Perplexity",
        stack: ["Google Gemini", "Perplexity", "Indian Kanoon"],
        detail: "Synthesizes clause risks alongside verifiable Indian Kanoon case-law precedents.",
      },
      store: {
        title: "STORE",
        tag: "Clause Vector Index",
        stack: ["PostgreSQL", "Embeddings", "Audit Logs"],
        detail: "Indexes contract revisions with citation anchors for instant side-by-side comparison.",
      },
      execute: {
        title: "EXECUTE",
        tag: "Cited Legal Brief",
        stack: ["Redline Diff", "Risk Matrix", "Workspace UI"],
        detail: "Surfaces actionable contract comparisons and traceable precedents in the counsel workspace.",
      },
    },
  },
  {
    id: "commerce-ops",
    label: "Commerce Ops",
    system: "MERIDIAN · Multi-Country",
    icon: ShoppingBag,
    nodes: {
      ingest: {
        title: "INGEST",
        tag: "Store + Vendor APIs",
        stack: ["Next.js 14", "12 Modules", "Webhooks"],
        detail: "Captures storefront orders, vendor catalog feeds, and live inventory updates across ~111 endpoints.",
      },
      orchestrator: {
        title: "ORCHESTRATOR",
        tag: "9 State Machines",
        stack: ["NestJS 10", "EventEmitter2", "BullMQ"],
        detail: "Enforces deterministic order, payment, stock reservation, and shipment transitions across 9 queues.",
      },
      reason: {
        title: "REASON",
        tag: "OpenSearch + Rules",
        stack: ["OpenSearch 2.13", "Pricing Snapshot", "RBAC"],
        detail: "Computes per-country search rankings, verified-purchase eligibility, and offer pricing at checkout.",
      },
      store: {
        title: "STORE",
        tag: "Postgres + Redis 7",
        stack: ["PostgreSQL", "Redis 7", "S3 Storage"],
        detail: "Maintains 30 normalized commerce entities with idempotent ledgers and derived read models.",
      },
      execute: {
        title: "EXECUTE",
        tag: "Fulfilment & Alerts",
        stack: ["Port/Adapter", "Shipping Sync", "Email Queue"],
        detail: "Triggers payment capture, merchant fulfillment handoffs, and automated customer notifications.",
      },
    },
  },
];

interface NodeLayout {
  id: NodeId;
  x: number; // % in 600x400 canvas
  y: number;
  cx: number;
  cy: number;
  accent: string;
  icon: LucideIcon;
  isHub?: boolean;
}

const NODE_LAYOUTS: readonly NodeLayout[] = [
  { id: "ingest", x: 20, y: 24, cx: 120, cy: 96, accent: "#30d158", icon: Activity },
  { id: "reason", x: 80, y: 24, cx: 480, cy: 96, accent: "#8e7dff", icon: BrainCircuit },
  { id: "orchestrator", x: 50, y: 50, cx: 300, cy: 200, accent: "#2997ff", icon: Cpu, isHub: true },
  { id: "store", x: 20, y: 78, cx: 120, cy: 312, accent: "#38bdf8", icon: Database },
  { id: "execute", x: 80, y: 78, cx: 480, cy: 312, accent: "#30d158", icon: Zap },
];

interface CurvedEdge {
  id: string;
  a: NodeId;
  b: NodeId;
  path: string;
  accent: string;
  dur: number;
}

const EDGES: readonly CurvedEdge[] = [
  { id: "in-orch", a: "ingest", b: "orchestrator", path: "M120 96 Q210 112 300 200", accent: "#30d158", dur: 2.3 },
  { id: "orch-reason", a: "orchestrator", b: "reason", path: "M300 200 Q390 112 480 96", accent: "#8e7dff", dur: 2.5 },
  { id: "orch-store", a: "orchestrator", b: "store", path: "M300 200 Q210 288 120 312", accent: "#38bdf8", dur: 2.7 },
  { id: "orch-exec", a: "orchestrator", b: "execute", path: "M300 200 Q390 288 480 312", accent: "#2997ff", dur: 2.2 },
  { id: "reason-exec", a: "reason", b: "execute", path: "M480 96 Q522 204 480 312", accent: "#8e7dff", dur: 3.1 },
  { id: "store-exec", a: "store", b: "execute", path: "M120 312 Q300 356 480 312", accent: "#38bdf8", dur: 2.9 },
];

interface ShowcaseOrchestratorGraphProps {
  prefersReduced: boolean | null;
  inView: boolean;
}

export default function ShowcaseOrchestratorGraph({
  prefersReduced,
  inView,
}: ShowcaseOrchestratorGraphProps) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [activeNodeId, setActiveNodeId] = useState<NodeId>("orchestrator");
  const [hoveredNodeId, setHoveredNodeId] = useState<NodeId | null>(null);
  const systemReduced = useReducedMotion() ?? false;
  const reduced = !!prefersReduced || systemReduced;

  const scenario = SCENARIOS[scenarioIdx];
  const focusId = hoveredNodeId ?? activeNodeId;
  const focusMeta = scenario.nodes[focusId];
  const focusLayout = NODE_LAYOUTS.find((n) => n.id === focusId) ?? NODE_LAYOUTS[2];

  return (
    <div className="space-y-3">
      {/* Interactive Production Scenario Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div
          role="tablist"
          aria-label="Architecture topology scenario"
          className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/10 bg-[#060911] p-1"
        >
          {SCENARIOS.map((sc, idx) => {
            const Icon = sc.icon;
            const selected = idx === scenarioIdx;
            return (
              <button
                key={sc.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setScenarioIdx(idx)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[0.67rem] transition-all ${
                  selected
                    ? "bg-[#0071e3] text-white shadow-[0_2px_12px_rgba(0,113,227,0.45)]"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                <Icon className="h-3 w-3" strokeWidth={2} />
                <span>{sc.label}</span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[0.66rem] text-accent-2 inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.9} />
          <span>{scenario.system}</span>
        </span>
      </div>

      {/* Main Interactive Topology Canvas */}
      <div
        className="relative aspect-[16/11] sm:aspect-[15/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050811]"
        onPointerLeave={() => setHoveredNodeId(null)}
      >
        {/* Blueprint grid + radial core glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tech-grid-bg opacity-65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle 42% at 50% 50%, rgba(41, 151, 255, 0.16) 0%, rgba(142, 125, 255, 0.06) 48%, transparent 78%)",
          }}
        />

        {/* SVG Curved Data Buses, Orbital Telemetry Rings, & Signal Packets */}
        <svg
          viewBox="0 0 600 400"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <filter id="mesh-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Concentric orbital radar rings around central orchestrator */}
          <circle
            cx="300"
            cy="200"
            r="74"
            fill="none"
            stroke="rgba(41,151,255,0.2)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="300"
            cy="200"
            r="128"
            fill="none"
            stroke="rgba(148,163,184,0.1)"
            strokeWidth="0.9"
            strokeDasharray="2 8"
          />

          {/* Curved edges + glowing active buses + animated packets */}
          {EDGES.map((edge, idx) => {
            const connected = edge.a === focusId || edge.b === focusId;
            return (
              <g key={edge.id}>
                {connected && (
                  <path
                    d={edge.path}
                    fill="none"
                    stroke={edge.accent}
                    strokeWidth={6}
                    opacity={0.18}
                    strokeLinecap="round"
                    style={{ filter: "url(#mesh-glow)" }}
                  />
                )}
                <path
                  d={edge.path}
                  fill="none"
                  stroke={connected ? edge.accent : "rgba(148,163,184,0.22)"}
                  strokeWidth={connected ? 2 : 1.15}
                  strokeLinecap="round"
                  opacity={connected ? 0.95 : 0.65}
                  style={{ transition: "stroke 250ms ease, opacity 250ms ease" }}
                />

                {/* Animated data packet traveling along edge */}
                {!reduced && inView && (
                  <circle
                    r={connected ? 3.5 : 2.2}
                    fill={connected ? "#ffffff" : edge.accent}
                    opacity={connected ? 0.95 : 0.45}
                  >
                    <animateMotion
                      dur={`${edge.dur}s`}
                      begin={`${idx * 0.35}s`}
                      repeatCount="indefinite"
                      path={edge.path}
                    />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {/* Interactive Machined Node Chips positioned precisely over SVG endpoints */}
        {NODE_LAYOUTS.map((node) => {
          const Icon = node.icon;
          const meta = scenario.nodes[node.id];
          const isFocused = focusId === node.id;

          return (
            <div
              key={node.id}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            >
              <motion.button
                type="button"
                onPointerEnter={() => setHoveredNodeId(node.id)}
                onClick={() => setActiveNodeId(node.id)}
                aria-pressed={activeNodeId === node.id}
                style={{
                  borderColor: isFocused
                    ? node.accent
                    : "rgba(255,255,255,0.12)",
                  boxShadow: isFocused
                    ? `0 0 28px ${node.accent}35, inset 0 1px 0 rgba(255,255,255,0.22)`
                    : "0 10px 26px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.08)",
                }}
                whileHover={reduced ? undefined : { scale: 1.05 }}
                whileTap={reduced ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.2, ease: EXPO_OUT }}
                className={`flex flex-col items-center justify-center rounded-2xl border backdrop-blur-md transition-colors cursor-pointer ${
                  node.isHub
                    ? "min-w-[106px] sm:min-w-[136px] px-2.5 py-2 sm:px-4 sm:py-3 bg-[#0f1c38]/95"
                    : "min-w-[88px] sm:min-w-[116px] px-2 py-1.5 sm:px-3.5 sm:py-2.5 bg-[#0c1324]/92"
                }`}
              >
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span
                    className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: `${node.accent}22`,
                      color: node.accent,
                    }}
                  >
                    <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={2} />
                  </span>
                  <span className="font-mono text-[0.56rem] sm:text-[0.66rem] font-semibold tracking-[0.1em] sm:tracking-[0.12em] text-text-primary">
                    {meta.title}
                  </span>
                </div>
                <span className="font-mono text-[0.5rem] sm:text-[0.6rem] text-text-secondary truncate max-w-[82px] sm:max-w-[122px]">
                  {meta.tag}
                </span>
              </motion.button>
            </div>
          );
        })}
      </div>

      {/* Live Selected Node Inspector Strip */}
      <div className="rounded-2xl border border-white/10 bg-[#070b14]/92 px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: focusLayout.accent }}
            />
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-text-primary font-semibold">
              {focusMeta.title}
            </span>
            <span className="font-mono text-[0.68rem] text-accent-1">
              · {focusMeta.tag}
            </span>
          </div>

          <div className="flex flex-wrap gap-1">
            {focusMeta.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[0.6rem] text-text-secondary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <p className="text-[0.83rem] leading-relaxed text-text-secondary">
          {focusMeta.detail}
        </p>
      </div>
    </div>
  );
}
