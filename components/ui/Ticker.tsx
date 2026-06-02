"use client";

interface TickerProps {
  items: readonly string[];
  /** Visual style */
  variant?: "light" | "dark";
  /** Speed: seconds for one full pass. Default 40. */
  duration?: number;
  /** Separator between items */
  separator?: string;
}

/**
 * Horizontal infinite-scroll text ticker.
 * Items duplicate so the scroll is seamless.
 */
export default function Ticker({
  items,
  variant = "light",
  duration = 40,
  separator = "·",
}: TickerProps) {
  const textColor =
    variant === "dark" ? "text-charcoal/35" : "text-cream/30";

  // Join into a single long string; duplicating creates the seamless loop
  const text = items.map((t) => t.toUpperCase()).join(` ${separator} `) + ` ${separator} `;

  return (
    <div
      className={`overflow-hidden whitespace-nowrap select-none ${textColor}`}
      aria-hidden
    >
      <div
        className="inline-flex"
        style={{ animation: `ticker ${duration}s linear infinite` }}
      >
        {/* Two copies — second picks up exactly where first ends */}
        {[text, text].map((t, i) => (
          <span
            key={i}
            className="font-sans font-light tracking-[0.38em] text-[10px]"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
