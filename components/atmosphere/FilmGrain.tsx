"use client";

/**
 * FilmGrain — subtle SVG-noise overlay.
 *
 * Adds a faint analog film texture on top of the entire page. Pure SVG
 * filter — no JS, no canvas, no performance impact. The mix-blend-mode
 * keeps it from washing out colors on dark sections.
 */
export default function FilmGrain() {
  return (
    <div
      aria-hidden
      className="fixed inset-0 pointer-events-none z-[4] opacity-[0.05]"
      style={{ mixBlendMode: "overlay" }}
    >
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <filter id="btelaya-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0
                    0 0 0 0 0
                    0 0 0 0 0
                    0 0 0 1 0"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#btelaya-grain)" />
      </svg>
    </div>
  );
}
