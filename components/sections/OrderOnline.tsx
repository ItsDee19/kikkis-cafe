import SectionWrapper from "@/components/ui/SectionWrapper";
import { SITE } from "@/lib/site";

// TODO: paste the real order URLs in lib/site.ts, and swap the wordmarks for
// the platforms' official logos.
const PLATFORMS: { name: string; href: string; accent: string }[] = [
  { name: "Zomato", href: SITE.order.zomato, accent: "#e23744" },
  { name: "Swiggy", href: SITE.order.swiggy, accent: "#fc8019" },
  { name: "magicpin", href: SITE.order.magicpin, accent: "#e23aa0" },
];

export default function OrderOnline() {
  return (
    <SectionWrapper id="order" className="bg-void px-6 py-24 md:py-28">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-caramel">
          Order In
        </p>
        <h2 className="font-display text-3xl italic leading-tight text-cream md:text-5xl">
          Can&apos;t make it in? We&apos;ll come to you.
        </h2>
        <p className="mx-auto mt-4 max-w-xl font-body text-mist">
          Get the sizzler, the cold coffee, and the pasta delivered — order from
          your favourite platform.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {PLATFORMS.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 rounded-2xl border border-wood bg-surface px-6 py-6 transition-all duration-400 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:-translate-y-1 hover:shadow-[var(--shadow-amber-lift)]"
            >
              <span
                className="h-2.5 w-2.5 rounded-full transition-transform duration-400 group-hover:scale-125"
                style={{ backgroundColor: p.accent }}
                aria-hidden
              />
              <span className="font-body text-lg font-medium text-cream transition-colors group-hover:text-amber">
                {p.name}
              </span>
            </a>
          ))}
        </div>
        <p className="mt-6 font-accent text-sm italic text-mist/70">
          Or call us to reserve a table — {SITE.phone}.
        </p>
      </div>
    </SectionWrapper>
  );
}
