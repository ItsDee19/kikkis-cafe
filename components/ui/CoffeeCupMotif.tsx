import { cn } from "@/lib/cn";

/**
 * Line-art steaming coffee cup — the Kikki's brand motif.
 * Uses `currentColor` so it inherits text colour (cream by default).
 *
 * Draw paths carry `pathLength={1}` so the Loader can animate them with a
 * stroke-dashoffset draw-in. Steam paths are tagged `.km-steam` for drift.
 *
 * TODO: replace with the actual Kikki's Cafe logo when provided.
 */
export default function CoffeeCupMotif({
  size = 48,
  className,
  steam = true,
  strokeWidth = 2.2,
}: {
  size?: number;
  className?: string;
  steam?: boolean;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("text-cream", className)}
      aria-hidden="true"
      focusable="false"
    >
      {steam && (
        <g className="km-steam" opacity={0.85}>
          <path d="M26 21 C23 17 29 15 26 11 C23 7 29 5 26 2" />
          <path d="M32 21 C29 17 35 15 32 11 C29 7 35 5 32 2" />
          <path d="M38 21 C35 17 41 15 38 11 C35 7 41 5 38 2" />
        </g>
      )}
      <path className="km-draw" pathLength={1} d="M18 26 L20 48 C20 51 22 53 25 53 L39 53 C42 53 44 51 44 48 L46 26 Z" />
      <path className="km-draw" pathLength={1} d="M18 27 Q31 32 46 27" />
      <path className="km-draw" pathLength={1} d="M46 30 C53 30 56 34 56 38 C56 43 52 45 46 45" />
      <path className="km-draw" pathLength={1} d="M13 57 Q32 62 51 57" />
    </svg>
  );
}
