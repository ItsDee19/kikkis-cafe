import Image from "next/image";
import { cn } from "@/lib/cn";
import CoffeeCupMotif from "./CoffeeCupMotif";

/**
 * Warm-graded placeholder that fills its (positioned) parent. When a real
 * `src` is supplied it renders an optimised next/image instead — so swapping
 * in licensed photography later is a one-line change per call site.
 *
 * TODO: replace placeholders with actual Kikki's licensed photos.
 */
const GRADIENTS = [
  "linear-gradient(135deg, #f3e3c8, #e7d2ae)",
  "linear-gradient(135deg, #f0e0c0, #e2cfa8)",
  "linear-gradient(150deg, #ecdcbb, #f5ead4)",
  "linear-gradient(160deg, #f2e2c4, #e9d3a8)",
  "linear-gradient(135deg, #efe0c2, #e0cb9f)",
  "linear-gradient(150deg, #f4e6cb, #e6d0a6)",
];

function pickGradient(seed: string): string {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return GRADIENTS[h % GRADIENTS.length];
}

export default function PlaceholderImage({
  label,
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority,
  showLabel = true,
}: {
  label: string;
  src?: string;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  showLabel?: boolean;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt ?? label}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", className)}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt ?? `${label} — placeholder image`}
      className={cn("relative h-full w-full overflow-hidden", className)}
      style={{ backgroundImage: pickGradient(label) }}
    >
      <div className="absolute inset-0 grid place-items-center text-cream opacity-[0.10]">
        <CoffeeCupMotif size={88} steam={false} />
      </div>
      {showLabel && (
        <span className="absolute bottom-3 left-3 rounded-full border border-wood/60 bg-void/40 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-mist backdrop-blur-sm">
          {label}
        </span>
      )}
    </div>
  );
}
