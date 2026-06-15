import PlaceholderImage from "@/components/ui/PlaceholderImage";

/**
 * Shown when WebGL is unavailable or prefers-reduced-motion is set (and during
 * SSR / WebGL detection). A still cold-coffee shot with the brand + tagline —
 * keeps a real <h1> in the initial HTML.
 *
 * TODO: replace the placeholder with an actual Kikki's cold coffee photo.
 */
export default function StaticHeroFallback() {
  return (
    <section className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#f9ecd2,#e7cda1_70%,#d6b787)]">
      <div className="absolute inset-0 opacity-70">
        <PlaceholderImage
          label="Cold Coffee"
          alt="Kikki's Cafe signature cold coffee"
          sizes="100vw"
          showLabel={false}
          priority
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-void/40 via-transparent to-void/55" />

      <div className="relative z-10 max-w-3xl px-6 text-center">
        <p className="mb-5 font-body text-xs uppercase tracking-[0.35em] text-caramel">
          Pure Veg · Raipur · Since 2015
        </p>
        <h1 className="font-display text-5xl italic leading-tight text-cream md:text-7xl">
          Kikki&apos;s <span className="text-gold">Cafe</span>
        </h1>
        <p className="mt-5 font-display text-2xl italic text-cream/85 md:text-3xl">
          Raipur&apos;s favourite comfort <span className="text-gold">café.</span>
        </p>
      </div>
    </section>
  );
}
