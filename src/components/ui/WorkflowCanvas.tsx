"use client";

import {
  useState,
  useEffect,
  useCallback,
  useRef,
  type TouchEvent,
} from "react";
import { motion, type MotionValue, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EXPO_OUT } from "@/lib/animations";

/* ------------------------------------------------------------------ */
/*  Workflow Step Data                                                 */
/* ------------------------------------------------------------------ */

interface WorkflowStep {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sublabel: string;
  icon: string;
  accent: 1 | 2 | 3;
  delay: number;
  detail: string;
  metrics: readonly [string, string];
}

const STEPS: WorkflowStep[] = [
  {
    id: "trigger",
    x: 20,
    y: 164,
    w: 122,
    h: 74,
    label: "Trigger",
    sublabel: "Webhook / Schedule",
    icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
    accent: 1,
    delay: 0,
    detail:
      "Ingress events from schedulers or signed HTTP hooks with idempotency keys.",
    metrics: ["Stage 01", "Idempotent"],
  },
  {
    id: "enrich",
    x: 190,
    y: 96,
    w: 122,
    h: 74,
    label: "Enrich Data",
    sublabel: "RAG + Context",
    icon: "M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7M9 12h6M12 9v6M1 4h22",
    accent: 2,
    delay: 0.06,
    detail:
      "Retrieval augments the working set before scoring so agents operate on grounded context.",
    metrics: ["Stage 02", "Grounded RAG"],
  },
  {
    id: "analyze",
    x: 190,
    y: 234,
    w: 122,
    h: 74,
    label: "AI Analysis",
    sublabel: "Multi-Model",
    icon: "M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9 10l2 2 4-4",
    accent: 3,
    delay: 0.1,
    detail:
      "Parallel model calls with structured extraction and calibrated confidence checks.",
    metrics: ["Stage 03", "Multi-LLM"],
  },
  {
    id: "decide",
    x: 360,
    y: 164,
    w: 122,
    h: 74,
    label: "Decision",
    sublabel: "Agent Router",
    icon: "M12 3v18M3 12h18M7.5 7.5l9 9M16.5 7.5l-9 9",
    accent: 1,
    delay: 0.16,
    detail:
      "Policy router selects the next action branch using business rules and model outputs.",
    metrics: ["Stage 04", "Policy Router"],
  },
  {
    id: "execute",
    x: 530,
    y: 102,
    w: 122,
    h: 74,
    label: "Execute",
    sublabel: "API / Workflow",
    icon: "M13 2L3 14h9l-1 10 10-12h-9l1-10z",
    accent: 2,
    delay: 0.22,
    detail:
      "Durable execution with retries, backoff, and circuit breaking on downstream APIs.",
    metrics: ["Stage 05", "Durable API"],
  },
  {
    id: "store",
    x: 530,
    y: 226,
    w: 122,
    h: 74,
    label: "Store",
    sublabel: "Vector DB",
    icon: "M12 2C6.5 2 2 4.5 2 7v10c0 2.5 4.5 5 10 5s10-2.5 10-5V7c0-2.5-4.5-5-10-5zM2 12c0 2.5 4.5 5 10 5s10-2.5 10-5",
    accent: 3,
    delay: 0.26,
    detail:
      "Embeddings, audit logs, and metadata persist in versioned indices for downstream queries.",
    metrics: ["Stage 06", "Audit Index"],
  },
];

interface Connector {
  path: string;
  delay: number;
  fromId: string;
  toId: string;
}

const CONNECTORS: Connector[] = [
  {
    path: "M142 201 Q166 201 166 165 Q166 133 190 133",
    delay: 0.2,
    fromId: "trigger",
    toId: "enrich",
  },
  {
    path: "M142 201 Q166 201 166 237 Q166 271 190 271",
    delay: 0.24,
    fromId: "trigger",
    toId: "analyze",
  },
  {
    path: "M312 133 Q336 133 336 169 Q336 201 360 201",
    delay: 0.3,
    fromId: "enrich",
    toId: "decide",
  },
  {
    path: "M312 271 Q336 271 336 235 Q336 201 360 201",
    delay: 0.34,
    fromId: "analyze",
    toId: "decide",
  },
  {
    path: "M482 201 Q506 201 506 171 Q506 139 530 139",
    delay: 0.4,
    fromId: "decide",
    toId: "execute",
  },
  {
    path: "M482 201 Q506 201 506 231 Q506 263 530 263",
    delay: 0.44,
    fromId: "decide",
    toId: "store",
  },
];

function connectorTouchesStep(c: Connector, stepId: string | null): boolean {
  if (!stepId) return false;
  return c.fromId === stepId || c.toId === stepId;
}

const STEP_ORDER_IDS = STEPS.map((s) => s.id);
const SVG_VIEW_Y = 58;
const SVG_VIEW_H = 290;

/* ------------------------------------------------------------------ */
/*  Animated data particle along a path                                */
/* ------------------------------------------------------------------ */

function DataParticle({
  path,
  delay,
  variant,
  reduced,
  inView,
}: {
  path: string;
  delay: number;
  variant: number;
  reduced: boolean;
  inView: boolean;
}) {
  if (reduced || !inView) return null;

  const dur = 2.6 + (variant % 6) * 0.14;
  const begin = 0.8 + delay * 1.6;

  return (
    <g style={{ pointerEvents: "none" }}>
      <circle r={3} opacity={0} style={{ fill: "var(--color-accent-1)" }}>
        <animate
          attributeName="opacity"
          values="0;0.85;0.85;0"
          dur={`${dur}s`}
          begin={`${begin}s`}
          repeatCount="indefinite"
        />
        <animateMotion
          dur={`${dur}s`}
          begin={`${begin}s`}
          repeatCount="indefinite"
          path={path}
        />
      </circle>
      <circle r={2} opacity={0} style={{ fill: "var(--color-accent-2)" }}>
        <animate
          attributeName="opacity"
          values="0;0.45;0.45;0"
          dur={`${dur}s`}
          begin={`${begin + 0.15}s`}
          repeatCount="indefinite"
        />
        <animateMotion
          dur={`${dur}s`}
          begin={`${begin + 0.15}s`}
          repeatCount="indefinite"
          path={path}
        />
      </circle>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Step Card                                                          */
/* ------------------------------------------------------------------ */

function StepCard({
  step,
  inView,
  reduced,
  isHovered,
  isSelected,
  isDimmed,
  onHoverChange,
  onSelect,
}: {
  step: WorkflowStep;
  inView: boolean;
  reduced: boolean;
  isHovered: boolean;
  isSelected: boolean;
  isDimmed: boolean;
  onHoverChange: (id: string | null) => void;
  onSelect: (id: string) => void;
}) {
  const accentVar = `var(--color-accent-${step.accent})`;
  const baseDelay = 0.12 + step.delay;
  const cx = step.x + step.w / 2;
  const cy = step.y + step.h / 2;
  const lift = (isHovered || isSelected) && !reduced;

  return (
    <motion.g
      initial={reduced ? {} : { opacity: 0, y: 12 }}
      animate={
        inView
          ? {
              opacity: isDimmed ? 0.36 : 1,
              y: 0,
            }
          : undefined
      }
      transition={{ duration: 0.45, delay: baseDelay, ease: EXPO_OUT }}
    >
      <motion.g
        animate={{ scale: lift ? 1.035 : 1 }}
        transition={{ type: "spring", stiffness: 420, damping: 32 }}
        style={{
          transformOrigin: `${cx}px ${cy}px`,
          transformBox: "fill-box" as const,
        }}
      >
        <title>
          {`${step.label}: ${step.sublabel}. Select to inspect.`}
        </title>

        {/* Shadow */}
        <rect
          x={step.x + 1}
          y={step.y + 3}
          width={step.w}
          height={step.h}
          rx={11}
          fill="#000000"
          opacity={lift ? 0.65 : 0.45}
        />

        {/* Card body */}
        <motion.rect
          x={step.x}
          y={step.y}
          width={step.w}
          height={step.h}
          rx={11}
          animate={{
            strokeWidth: isSelected ? 2 : lift ? 1.6 : 1,
          }}
          transition={{ duration: 0.2 }}
          style={{
            fill: isSelected ? "#121b2e" : "#0d1321",
            stroke: isSelected || lift ? accentVar : "rgba(255,255,255,0.12)",
          }}
        />

        {isSelected && (
          <rect
            x={step.x - 2}
            y={step.y - 2}
            width={step.w + 4}
            height={step.h + 4}
            rx={13}
            fill="none"
            stroke={accentVar}
            strokeWidth={0.8}
            opacity={0.45}
            style={{ pointerEvents: "none" }}
          />
        )}

        {/* Top luminous hairline */}
        <rect
          x={step.x + 1}
          y={step.y}
          width={step.w - 2}
          height={2.5}
          rx={1.5}
          style={{ fill: accentVar }}
          opacity={lift || isSelected ? 1 : 0.65}
        />

        {/* Icon chip */}
        <rect
          x={step.x + 8}
          y={step.y + 18}
          width={22}
          height={22}
          rx={6}
          style={{ fill: accentVar }}
          opacity={0.95}
        />

        <g transform={`translate(${step.x + 9}, ${step.y + 19}) scale(0.8)`}>
          <path
            d={step.icon}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              stroke: "#ffffff",
              strokeWidth: 1.8,
            }}
          />
        </g>

        {/* Label */}
        <text
          x={step.x + 36}
          y={step.y + 27}
          style={{
            fill: "var(--color-text-primary)",
            fontFamily: "var(--font-display)",
            fontSize: 10.5,
            fontWeight: 700,
          }}
        >
          {step.label}
        </text>

        {/* Sublabel */}
        <text
          x={step.x + 36}
          y={step.y + 40}
          style={{
            fill: "var(--color-text-secondary)",
            fontFamily: "var(--font-mono)",
            fontSize: 7.2,
            letterSpacing: "0.02em",
          }}
        >
          {step.sublabel}
        </text>

        {/* Status dot */}
        <g>
          <circle
            cx={step.x + step.w - 14}
            cy={step.y + 59}
            r={3}
            style={{ fill: accentVar }}
            opacity={0.85}
          />
          {!reduced && (
            <circle
              cx={step.x + step.w - 14}
              cy={step.y + 59}
              r={3}
              style={{ fill: accentVar }}
              opacity={0}
            >
              <animate
                attributeName="r"
                values="3;6.5;3"
                dur="3s"
                begin={`${1 + step.delay}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.35;0;0.35"
                dur="3s"
                begin={`${1 + step.delay}s`}
                repeatCount="indefinite"
              />
            </circle>
          )}
          <text
            x={step.x + step.w - 23}
            y={step.y + 62}
            textAnchor="end"
            style={{
              fill: isSelected ? accentVar : "var(--color-text-muted)",
              fontFamily: "var(--font-mono)",
              fontSize: 6.8,
              fontWeight: isSelected ? 600 : 400,
            }}
          >
            {isSelected ? "Inspecting" : "Ready"}
          </text>
        </g>

        {/* Hit area */}
        <rect
          x={step.x}
          y={step.y}
          width={step.w}
          height={step.h}
          rx={11}
          fill="none"
          pointerEvents="all"
          style={{ cursor: "pointer" }}
          role="button"
          tabIndex={0}
          aria-label={`${step.label}, ${step.sublabel}. Select to inspect.`}
          onPointerEnter={() => onHoverChange(step.id)}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(step.id);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect(step.id);
            }
          }}
        />
      </motion.g>
    </motion.g>
  );
}

/* ------------------------------------------------------------------ */
/*  Connector Line                                                     */
/* ------------------------------------------------------------------ */

function ConnectorLine({
  connector,
  inView,
  reduced,
  highlighted,
  muted,
}: {
  connector: Connector;
  inView: boolean;
  reduced: boolean;
  highlighted: boolean;
  muted: boolean;
}) {
  const baseStroke = "rgba(148, 163, 184, 0.34)";
  const hiStroke = "var(--color-accent-1)";
  const baseOpacity = muted ? 0.14 : 0.6;
  const hiOpacity = highlighted ? 0.95 : baseOpacity;

  return (
    <g style={{ pointerEvents: "none" }}>
      {highlighted && (
        <path
          d={connector.path}
          stroke={hiStroke}
          strokeWidth={4.5}
          fill="none"
          opacity={0.16}
          strokeLinecap="round"
        />
      )}
      <motion.path
        d={connector.path}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={200}
        initial={
          reduced
            ? {
                strokeDashoffset: 0,
                opacity: 0.6,
                stroke: baseStroke,
                strokeWidth: 1.5,
              }
            : {
                strokeDashoffset: 200,
                opacity: 0,
                stroke: baseStroke,
                strokeWidth: 1.5,
              }
        }
        animate={
          inView
            ? {
                strokeDashoffset: 0,
                opacity: hiOpacity,
                stroke: highlighted ? hiStroke : baseStroke,
                strokeWidth: highlighted ? 2.25 : 1.5,
              }
            : undefined
        }
        transition={{ duration: 0.65, delay: 0.25 + connector.delay, ease: EXPO_OUT }}
      />
      {highlighted && inView && !reduced && (
        <path
          d={connector.path}
          fill="none"
          stroke="var(--color-accent-2)"
          strokeWidth={2}
          strokeLinecap="round"
          strokeDasharray="6 14"
          opacity={0.9}
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-40"
            dur="1.1s"
            repeatCount="indefinite"
          />
        </path>
      )}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Branch diamond                                                     */
/* ------------------------------------------------------------------ */

function BranchDiamond({
  cx,
  cy,
  delay,
  inView,
  reduced,
  active,
  dimmed,
}: {
  cx: number;
  cy: number;
  delay: number;
  inView: boolean;
  reduced: boolean;
  active: boolean;
  dimmed: boolean;
}) {
  return (
    <motion.g
      initial={reduced ? {} : { opacity: 0, scale: 0.5 }}
      animate={
        inView
          ? {
              opacity: dimmed ? 0.3 : 1,
              scale: active && !reduced ? 1.12 : 1,
            }
          : undefined
      }
      transition={{ duration: 0.35, delay: 0.35 + delay, ease: EXPO_OUT }}
      style={{
        pointerEvents: "none",
        transformOrigin: `${cx}px ${cy}px`,
        transformBox: "fill-box",
      }}
    >
      <rect
        x={cx - 6}
        y={cy - 6}
        width={12}
        height={12}
        rx={2}
        transform={`rotate(45 ${cx} ${cy})`}
        style={{
          fill: "#0d1321",
          stroke: "var(--color-accent-1)",
        }}
        strokeWidth={active ? 2 : 1}
        opacity={active ? 1 : 0.85}
      />
      <circle
        cx={cx}
        cy={cy}
        r={active ? 3 : 2}
        style={{ fill: "var(--color-accent-1)" }}
        opacity={active ? 0.9 : 0.55}
      />
    </motion.g>
  );
}

function ScrollFade({
  children,
  scrollProgress,
}: {
  children: React.ReactNode;
  scrollProgress: MotionValue<number>;
}) {
  const opacity = useTransform(scrollProgress, [0, 0.45, 1], [1, 0.92, 0.84]);
  const scale = useTransform(scrollProgress, [0, 1], [1, 0.96]);
  const y = useTransform(scrollProgress, [0, 1], [0, -12]);

  return (
    <motion.g style={{ opacity, scale, y, transformOrigin: "340px 201px" }}>
      {children}
    </motion.g>
  );
}

/* ------------------------------------------------------------------ */
/*  Main WorkflowCanvas                                                */
/* ------------------------------------------------------------------ */

interface WorkflowCanvasProps {
  mode: "entrance" | "scroll";
  inView: boolean;
  reduced: boolean;
  scrollProgress?: MotionValue<number>;
}

export default function WorkflowCanvas({
  mode,
  inView,
  reduced,
  scrollProgress,
}: WorkflowCanvasProps) {
  const isScroll = mode === "scroll" && scrollProgress && !reduced;
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string>("decide");
  const [hoverGraph, setHoverGraph] = useState(false);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const apply = () => setHoverGraph(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const focusId = hoverGraph && hoveredId ? hoveredId : selectedId;
  const focusStep = STEPS.find((s) => s.id === focusId) ?? STEPS[0];
  const focusIdx = STEP_ORDER_IDS.indexOf(focusStep.id);

  const onSelectStep = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  const goNext = useCallback(() => {
    setSelectedId((prev) => {
      const idx = STEP_ORDER_IDS.indexOf(prev);
      return STEPS[(idx + 1) % STEPS.length].id;
    });
  }, []);

  const goPrev = useCallback(() => {
    setSelectedId((prev) => {
      const idx = STEP_ORDER_IDS.indexOf(prev);
      return STEPS[(idx - 1 + STEPS.length) % STEPS.length].id;
    });
  }, []);

  const diamondActive = [
    ["trigger", "enrich", "analyze"].includes(focusId),
    ["enrich", "analyze", "decide"].includes(focusId),
    ["decide", "execute", "store"].includes(focusId),
  ] as const;

  const content = (
    <>
      <defs>
        <pattern
          id="wf-grid"
          width={24}
          height={24}
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M24 0H0v24"
            fill="none"
            stroke="rgba(148,163,184,0.12)"
            strokeWidth={0.45}
          />
        </pattern>
      </defs>
      <rect
        pointerEvents="none"
        x={0}
        y={60}
        width={680}
        height={284}
        rx={14}
        fill="url(#wf-grid)"
      />
      <rect
        pointerEvents="none"
        x={4}
        y={64}
        width={672}
        height={276}
        rx={12}
        fill="none"
        stroke="rgba(148,163,184,0.16)"
        strokeWidth={0.6}
        strokeDasharray="4 4"
      />

      {CONNECTORS.map((c, i) => {
        const hi = connectorTouchesStep(c, focusId);
        return (
          <ConnectorLine
            key={`conn-${i}`}
            connector={c}
            inView={inView}
            reduced={reduced}
            highlighted={hi}
            muted={!hi}
          />
        );
      })}

      <BranchDiamond
        cx={156}
        cy={201}
        delay={0}
        inView={inView}
        reduced={reduced}
        active={diamondActive[0]}
        dimmed={!diamondActive[0]}
      />
      <BranchDiamond
        cx={346}
        cy={201}
        delay={0.1}
        inView={inView}
        reduced={reduced}
        active={diamondActive[1]}
        dimmed={!diamondActive[1]}
      />
      <BranchDiamond
        cx={516}
        cy={201}
        delay={0.2}
        inView={inView}
        reduced={reduced}
        active={diamondActive[2]}
        dimmed={!diamondActive[2]}
      />

      {CONNECTORS.map((c, i) => (
        <DataParticle
          key={`particle-${i}`}
          path={c.path}
          delay={c.delay}
          variant={i}
          reduced={reduced}
          inView={inView}
        />
      ))}

      {STEPS.map((step) => (
        <StepCard
          key={step.id}
          step={step}
          inView={inView}
          reduced={reduced}
          isHovered={hoveredId === step.id}
          isSelected={focusId === step.id}
          isDimmed={false}
          onHoverChange={setHoveredId}
          onSelect={onSelectStep}
        />
      ))}

      {/* Top status bar inside SVG */}
      <g style={{ pointerEvents: "none" }}>
        <rect
          x={14}
          y={72}
          width={58}
          height={20}
          rx={10}
          fill="rgba(48, 209, 88, 0.14)"
          stroke="rgba(48, 209, 88, 0.35)"
          strokeWidth={0.7}
        />
        <circle cx={27} cy={82} r={3} style={{ fill: "var(--color-accent-2)" }}>
          {!reduced && (
            <animate
              attributeName="opacity"
              values="0.35;1;0.35"
              dur="2s"
              repeatCount="indefinite"
            />
          )}
        </circle>
        <text
          x={36}
          y={85.5}
          style={{
            fill: "var(--color-accent-2)",
            fontFamily: "var(--font-mono)",
            fontSize: 7.5,
            fontWeight: 600,
            letterSpacing: "0.08em",
          }}
        >
          LIVE
        </text>
        <text
          x={664}
          y={85.5}
          textAnchor="end"
          style={{
            fill: "var(--color-text-muted)",
            fontFamily: "var(--font-mono)",
            fontSize: 7.8,
            letterSpacing: "0.05em",
          }}
        >
          6-STAGE ORCHESTRATION PIPELINE
        </text>
      </g>
    </>
  );

  const onSwipeTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    swipeStart.current = { x: t.clientX, y: t.clientY };
  };

  const onSwipeTouchEnd = (e: TouchEvent) => {
    if (!swipeStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - swipeStart.current.x;
    const dy = t.clientY - swipeStart.current.y;
    swipeStart.current = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy)) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  return (
    <div className="space-y-3">
      <svg
        viewBox={`-6 ${SVG_VIEW_Y} 692 ${SVG_VIEW_H}`}
        fill="none"
        role="img"
        aria-label="Interactive 6-step AI workflow architecture diagram. Select any node to inspect its function."
        className="w-full max-w-full mx-auto select-none touch-manipulation"
        onPointerLeave={() => hoverGraph && setHoveredId(null)}
        onTouchStartCapture={onSwipeTouchStart}
        onTouchEndCapture={onSwipeTouchEnd}
      >
        {isScroll ? (
          <ScrollFade scrollProgress={scrollProgress}>{content}</ScrollFade>
        ) : (
          content
        )}
      </svg>

      {/* Responsive native HTML Node Inspector Bar — crisp at every viewport width */}
      <div className="rounded-2xl border border-white/10 bg-[#070b14]/90 px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-md border border-accent-1/30 bg-accent-1/10 px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-accent-1">
              {focusStep.metrics[0]}
            </span>
            <span className="font-display text-sm font-semibold text-text-primary">
              {focusStep.label}
            </span>
            <span className="font-mono text-[0.7rem] text-text-muted">
              · {focusStep.sublabel}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[0.68rem] text-text-muted mr-1">
              {String(focusIdx + 1).padStart(2, "0")}/{String(STEPS.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous workflow stage"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-text-secondary transition-colors hover:border-white/25 hover:text-text-primary"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.9} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next workflow stage"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-text-secondary transition-colors hover:border-white/25 hover:text-text-primary"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
            </button>
          </div>
        </div>

        <p className="text-[0.84rem] leading-relaxed text-text-secondary">
          {focusStep.detail}
        </p>
      </div>
    </div>
  );
}
