"use client";

export function FlagIN({ className = "h-3.5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`${className} shrink-0 rounded-[3px] ring-1 ring-white/15`}
      role="img"
      aria-label="India flag"
    >
      <rect width="24" height="5.33" fill="#FF9933" />
      <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
      <rect y="10.67" width="24" height="5.33" fill="#138808" />
      <circle cx="12" cy="8" r="1.8" fill="none" stroke="#000080" strokeWidth="0.7" />
      <circle cx="12" cy="8" r="0.45" fill="#000080" />
    </svg>
  );
}

export function FlagSG({ className = "h-3.5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`${className} shrink-0 rounded-[3px] ring-1 ring-white/15`}
      role="img"
      aria-label="Singapore flag"
    >
      <rect width="24" height="8" fill="#EF3340" />
      <rect y="8" width="24" height="8" fill="#FFFFFF" />
      <circle cx="6.2" cy="4" r="2.3" fill="#FFFFFF" />
      <circle cx="7.1" cy="4" r="2" fill="#EF3340" />
      <circle cx="8.8" cy="2.6" r="0.45" fill="#FFFFFF" />
      <circle cx="9.8" cy="3.6" r="0.45" fill="#FFFFFF" />
      <circle cx="9.4" cy="4.9" r="0.45" fill="#FFFFFF" />
      <circle cx="8.1" cy="4.9" r="0.45" fill="#FFFFFF" />
      <circle cx="7.8" cy="3.6" r="0.45" fill="#FFFFFF" />
    </svg>
  );
}

export function FlagSA({ className = "h-3.5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`${className} shrink-0 rounded-[3px] ring-1 ring-white/15`}
      role="img"
      aria-label="Saudi Arabia flag"
    >
      <rect width="24" height="16" fill="#006C35" />
      <path
        d="M6.5 6.2h11M7.5 8h9"
        stroke="#FFFFFF"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeDasharray="1.8 1.1"
      />
      <path
        d="M6.2 11.2h11.6M16.5 10.3l1.3 0.9-1.3 0.9"
        stroke="#FFFFFF"
        strokeWidth="0.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FlagUS({ className = "h-3.5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`${className} shrink-0 overflow-hidden rounded-[3px] ring-1 ring-white/15`}
      role="img"
      aria-label="United States flag"
    >
      <rect width="24" height="16" fill="#FFFFFF" />
      <rect y="0" width="24" height="1.23" fill="#B22234" />
      <rect y="2.46" width="24" height="1.23" fill="#B22234" />
      <rect y="4.92" width="24" height="1.23" fill="#B22234" />
      <rect y="7.38" width="24" height="1.23" fill="#B22234" />
      <rect y="9.85" width="24" height="1.23" fill="#B22234" />
      <rect y="12.31" width="24" height="1.23" fill="#B22234" />
      <rect y="14.77" width="24" height="1.23" fill="#B22234" />
      <rect width="10.5" height="8.62" fill="#3C3B6E" />
      <g fill="#FFFFFF">
        <circle cx="1.75" cy="1.7" r="0.48" />
        <circle cx="4.15" cy="1.7" r="0.48" />
        <circle cx="6.55" cy="1.7" r="0.48" />
        <circle cx="8.95" cy="1.7" r="0.48" />
        <circle cx="2.95" cy="3.45" r="0.48" />
        <circle cx="5.35" cy="3.45" r="0.48" />
        <circle cx="7.75" cy="3.45" r="0.48" />
        <circle cx="1.75" cy="5.2" r="0.48" />
        <circle cx="4.15" cy="5.2" r="0.48" />
        <circle cx="6.55" cy="5.2" r="0.48" />
        <circle cx="8.95" cy="5.2" r="0.48" />
        <circle cx="2.95" cy="6.95" r="0.48" />
        <circle cx="5.35" cy="6.95" r="0.48" />
        <circle cx="7.75" cy="6.95" r="0.48" />
      </g>
    </svg>
  );
}

export function FlagGB({ className = "h-3.5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`${className} shrink-0 overflow-hidden rounded-[3px] ring-1 ring-white/15`}
      role="img"
      aria-label="United Kingdom flag"
    >
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
      <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="4.6" />
      <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.6" />
    </svg>
  );
}

export function FlagAE({ className = "h-3.5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`${className} shrink-0 overflow-hidden rounded-[3px] ring-1 ring-white/15`}
      role="img"
      aria-label="United Arab Emirates flag"
    >
      <rect x="6" y="0" width="18" height="5.33" fill="#00732F" />
      <rect x="6" y="5.33" width="18" height="5.34" fill="#FFFFFF" />
      <rect x="6" y="10.67" width="18" height="5.33" fill="#111111" />
      <rect x="0" y="0" width="6" height="16" fill="#FF0000" />
    </svg>
  );
}

export function FlagDE({ className = "h-3.5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`${className} shrink-0 rounded-[3px] ring-1 ring-white/15`}
      role="img"
      aria-label="Germany flag"
    >
      <rect width="24" height="5.33" fill="#111111" />
      <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
      <rect y="10.67" width="24" height="5.33" fill="#FFCE00" />
    </svg>
  );
}

export function MarketFlags({
  includeGermany = false,
  compact = false,
  variant = "inline",
}: {
  includeGermany?: boolean;
  compact?: boolean;
  variant?: "inline" | "pills";
}) {
  const isPills = variant === "pills";
  const gap = isPills
    ? "gap-1.5"
    : compact
      ? "gap-x-2.5 gap-y-1.5"
      : "gap-x-3 gap-y-2";
  const textSize = compact ? "text-[0.72rem]" : "text-[0.8rem]";
  const flagSize = compact ? "h-3 w-[18px]" : "h-3.5 w-5";
  const itemClass = isPills
    ? `inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-text-secondary transition-colors hover:border-white/20 hover:text-text-primary ${textSize}`
    : `inline-flex items-center gap-1.5 whitespace-nowrap ${textSize}`;

  const markets = [
    { name: "India", Flag: FlagIN },
    { name: "Singapore", Flag: FlagSG },
    { name: "KSA", Flag: FlagSA },
    { name: "USA", Flag: FlagUS },
    { name: "UK", Flag: FlagGB },
    { name: "UAE", Flag: FlagAE },
    ...(includeGermany ? [{ name: "Germany", Flag: FlagDE }] : []),
  ];

  return (
    <span className={`inline-flex flex-wrap items-center ${gap}`}>
      {markets.map(({ name, Flag }) => (
        <span key={name} className={itemClass}>
          <Flag className={flagSize} />
          <span>{name}</span>
        </span>
      ))}
    </span>
  );
}
