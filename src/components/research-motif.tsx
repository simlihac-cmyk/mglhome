import { cn } from "@/lib/utils";

type ResearchMotifProps = {
  title?: string;
  caption?: string;
  compact?: boolean;
};

export function ResearchMotif({ title, caption, compact = false }: ResearchMotifProps) {
  return (
    <div
      className={cn(
        "surface-card-soft relative overflow-hidden rounded-[2rem]",
        compact ? "p-4 sm:p-5" : "p-6",
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(164,16,52,0.08),transparent_40%)]" />
      <svg viewBox="0 0 480 320" className="relative z-10 h-auto w-full text-[var(--color-crimson)]" aria-hidden="true">
        <defs>
          <linearGradient id="rna-line" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A41034" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#2C3E50" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <rect x="28" y="28" width="424" height="264" rx="28" fill="rgba(255,255,255,0.72)" stroke="rgba(44,62,80,0.10)" />
        <g stroke="url(#rna-line)" strokeWidth="2">
          <path d="M84 188C124 120 162 110 204 160C240 205 276 210 318 150C348 108 382 98 414 138" fill="none" />
          <path d="M82 118C112 164 152 174 188 138C224 102 266 98 304 136C346 178 382 180 416 142" fill="none" opacity="0.68" />
          <path d="M120 78L360 248" opacity="0.18" />
          <path d="M118 248L360 80" opacity="0.18" />
        </g>
        <g fill="#A41034">
          <circle cx="102" cy="120" r="8" />
          <circle cx="164" cy="170" r="6" />
          <circle cx="236" cy="112" r="10" />
          <circle cx="314" cy="162" r="7" />
          <circle cx="390" cy="126" r="9" />
        </g>
        <g fill="#2C3E50" opacity="0.9">
          <circle cx="122" cy="226" r="6" />
          <circle cx="212" cy="210" r="8" />
          <circle cx="282" cy="226" r="9" />
          <circle cx="360" cy="208" r="7" />
        </g>
      </svg>
      {title ? (
        <p
          className={cn(
            "relative z-10 font-semibold tracking-[-0.01em] text-[var(--color-ink)]",
            compact ? "mt-4 text-[1rem]" : "mt-6 text-lg",
          )}
        >
          {title}
        </p>
      ) : null}
      {caption ? (
        <p className={cn("relative z-10 text-[color:var(--color-muted-ink)]", compact ? "mt-2 text-[0.85rem] leading-6" : "mt-2 text-sm leading-6")}>
          {caption}
        </p>
      ) : null}
    </div>
  );
}
