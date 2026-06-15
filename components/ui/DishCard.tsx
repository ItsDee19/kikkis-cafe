import { cn } from "@/lib/cn";
import VegBadge from "./VegBadge";
import PlaceholderImage from "./PlaceholderImage";

export interface Dish {
  name: string;
  cuisine: string;
  price?: string;
  note?: string;
  /** Optional real photo; falls back to a warm placeholder. */
  image?: string;
  featured?: boolean;
}

export default function DishCard({
  dish,
  className,
  priority,
}: {
  dish: Dish;
  className?: string;
  priority?: boolean;
}) {
  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-wood bg-surface",
        "shadow-[var(--shadow-amber)] transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]",
        "hover:-translate-y-1 hover:shadow-[var(--shadow-amber-lift)]",
        className,
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <PlaceholderImage
          label={dish.name}
          src={dish.image}
          alt={dish.name}
          priority={priority}
          className="transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/65 via-transparent to-transparent" />
        {dish.featured && (
          <span className="absolute right-3 top-3 rounded-full bg-caramel px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-void">
            Signature
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full border border-wood px-2.5 py-0.5 text-[10px] uppercase tracking-[0.16em] text-mist">
            {dish.cuisine}
          </span>
          <VegBadge size={16} />
        </div>
        <h3 className="font-display text-xl italic text-cream">{dish.name}</h3>
        {dish.note && (
          <p className="text-sm leading-relaxed text-mist">{dish.note}</p>
        )}
        {dish.price && (
          <p className="mt-auto pt-1 font-accent text-lg text-gold">{dish.price}</p>
        )}
      </div>
    </article>
  );
}
