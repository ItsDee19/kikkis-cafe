import { cn } from "@/lib/cn";

/**
 * Standard Indian pure-veg symbol: green-bordered square with a filled
 * green circle. Always visible near the logo and on every dish card.
 */
export default function VegBadge({
  size = 16,
  className,
  label = "Pure vegetarian",
}: {
  size?: number;
  className?: string;
  label?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={cn("shrink-0", className)}
      role="img"
      aria-label={label}
    >
      <rect
        x="1.5"
        y="1.5"
        width="21"
        height="21"
        rx="3"
        fill="none"
        stroke="var(--color-veg)"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="5.5" fill="var(--color-veg)" />
    </svg>
  );
}
