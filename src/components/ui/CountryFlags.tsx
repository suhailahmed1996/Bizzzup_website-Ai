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
}: {
  includeGermany?: boolean;
  compact?: boolean;
}) {
  const gap = compact ? "gap-1.5" : "gap-2";
  const textSize = compact ? "text-[0.72rem]" : "text-[0.8rem]";

  return (
    <span className={`inline-flex flex-wrap items-center ${gap}`}>
      <span className={`inline-flex items-center gap-1.5 ${textSize}`}>
        <FlagIN className={compact ? "h-3 w-[18px]" : "h-3.5 w-5"} />
        <span>India</span>
      </span>
      <span className="text-white/25" aria-hidden="true">·</span>
      <span className={`inline-flex items-center gap-1.5 ${textSize}`}>
        <FlagSG className={compact ? "h-3 w-[18px]" : "h-3.5 w-5"} />
        <span>Singapore</span>
      </span>
      <span className="text-white/25" aria-hidden="true">·</span>
      <span className={`inline-flex items-center gap-1.5 ${textSize}`}>
        <FlagSA className={compact ? "h-3 w-[18px]" : "h-3.5 w-5"} />
        <span>KSA</span>
      </span>
      {includeGermany && (
        <>
          <span className="text-white/25" aria-hidden="true">·</span>
          <span className={`inline-flex items-center gap-1.5 ${textSize}`}>
            <FlagDE className={compact ? "h-3 w-[18px]" : "h-3.5 w-5"} />
            <span>Germany</span>
          </span>
        </>
      )}
    </span>
  );
}
