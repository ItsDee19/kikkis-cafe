import SectionWrapper from "@/components/ui/SectionWrapper";
import { SITE } from "@/lib/site";

// TODO: paste the real order URLs in lib/site.ts, and swap the bag icon for
// each platform's official logo.
const PLATFORMS: { name: string; href: string; accent: string; blurb: string }[] =
  [
    { name: "Zomato", href: SITE.order.zomato, accent: "#e23744", blurb: "Order in minutes" },
    { name: "Swiggy", href: SITE.order.swiggy, accent: "#fc8019", blurb: "Fast doorstep delivery" },
    { name: "magicpin", href: SITE.order.magicpin, accent: "#d6328f", blurb: "Deals & cashback" },
  ];

function BagIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M6 8h12l-1 12.5H7L6 8z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function OrderOnline() {
  return (
    <SectionWrapper
      id="order"
      className="relative overflow-hidden bg-void px-6 py-24 md:py-28"
    >
      {/* warm decorative glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[460px] w-[760px] max-w-[90vw] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(206,122,27,0.12),transparent_70%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-5xl text-center">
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

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {PLATFORMS.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Order from ${p.name}`}
              className="group relative flex flex-col items-center gap-4 overflow-hidden rounded-2xl border border-wood bg-surface px-6 py-9 transition-all duration-400 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:-translate-y-1.5 hover:border-transparent hover:shadow-[var(--shadow-amber-lift)]"
            >
              {/* glow on hover, tinted to the brand colour */}
              <span
                aria-hidden
                className="pointer-events-none absolute -inset-6 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25"
                style={{ background: p.accent }}
              />
              {/* top accent bar */}
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-100"
                style={{ background: p.accent }}
              />
              <span
                className="relative flex h-16 w-16 items-center justify-center rounded-full text-white shadow-md transition-transform duration-400 group-hover:scale-110"
                style={{ background: p.accent }}
              >
                <BagIcon className="h-8 w-8" />
              </span>
              <span className="relative font-display text-2xl italic text-cream">
                {p.name}
              </span>
              <span className="relative font-body text-sm text-mist">
                {p.blurb}
              </span>
              <span className="relative mt-1 inline-flex items-center gap-1 font-body text-sm font-medium text-caramel transition-colors group-hover:text-amber">
                Order now
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </a>
          ))}
        </div>

        {/* Reserve-a-table callout — prominent, legible phone number */}
        <div className="mx-auto mt-12 flex max-w-2xl flex-col items-center justify-center gap-3 rounded-2xl border border-wood bg-surface px-6 py-7 shadow-[var(--shadow-amber)] sm:flex-row sm:gap-5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-caramel/12 text-caramel">
            <PhoneIcon className="h-6 w-6" />
          </span>
          <p className="font-body text-base text-cream">
            Prefer to dine in? Reserve a table —
          </p>
          <a
            href={SITE.phoneHref}
            className="font-display text-2xl italic text-caramel transition-colors hover:text-amber md:text-3xl"
          >
            {SITE.phone}
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}
