import { cn } from "@/lib/cn";

/**
 * Five-star rating with fractional fill (gold over wood) via a clipped
 * overlay layer — supports values like 3.9.
 */
export default function StarRating({
  rating,
  size = 16,
  className,
  ariaLabel,
}: {
  rating: number;
  size?: number;
  className?: string;
  ariaLabel?: string;
}) {
  const clamped = Math.max(0, Math.min(5, rating));
  const pct = (clamped / 5) * 100;

  return (
    <span
      className={cn("relative inline-block whitespace-nowrap leading-none", className)}
      style={{ fontSize: size, letterSpacing: "0.08em" }}
      role="img"
      aria-label={ariaLabel ?? `${clamped} out of 5 stars`}
    >
      <span className="text-wood" aria-hidden>
        ★★★★★
      </span>
      <span
        className="absolute inset-0 overflow-hidden text-gold"
        style={{ width: `${pct}%`, letterSpacing: "0.08em" }}
        aria-hidden
      >
        ★★★★★
      </span>
    </span>
  );
}
