import PlaceholderImage from "@/components/ui/PlaceholderImage";

/**
 * Shown when WebGL is unavailable or prefers-reduced-motion is set.
 * A still cold-coffee shot with the tagline overlaid as text — no canvas,
 * no scroll choreography.
 *
 * TODO: replace the placeholder with an actual Kikki's cold coffee photo.
 */
export default function StaticHeroFallback() {
  return (
    <section className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-depth">
      <div className="absolute inset-0">
        <PlaceholderImage
          label="Cold Coffee"
          alt="Kikki's Cafe signature cold coffee"
          sizes="100vw"
          showLabel={false}
          priority
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-void/70 via-void/40 to-void/80" />

      <div className="relative z-10 max-w-3xl px-6 text-center">
        <p className="mb-5 font-body text-xs uppercase tracking-[0.35em] text-mist">
          Pure Veg · Raipur · Since 2015
        </p>
        <h1 className="font-display text-4xl italic leading-tight text-cream md:text-6xl lg:text-7xl">
          Raipur&apos;s favourite comfort <span className="text-gold">café.</span>
        </h1>
        <p className="mt-5 font-accent text-xl text-mist md:text-2xl">
          Founded with love in 2015.
        </p>
      </div>
    </section>
  );
}
