import SectionWrapper from "@/components/ui/SectionWrapper";
import Button from "@/components/ui/Button";
import { SITE } from "@/lib/site";

function MapPlaceholder() {
  // Styled dark stand-in until NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY is set.
  return (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#2e2215,#0f0a05)]">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-wood) 1px, transparent 1px), linear-gradient(90deg, var(--color-wood) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
        <span className="text-3xl" aria-hidden>
          📍
        </span>
        <p className="font-display text-xl italic text-cream">
          Near Vivekananda Ashram
        </p>
        <p className="font-body text-sm text-mist">GE Road, Raipur</p>
        <a
          href={SITE.mapsSearch}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 font-body text-sm font-medium text-amber transition-colors hover:text-gold"
        >
          View on Google Maps →
        </a>
      </div>
    </div>
  );
}

export default function FindUs() {
  const embedKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY;
  // TODO: for a dark-themed map tile, render via the Maps JS API with a custom
  // mapId instead of the Embed API (the Embed API can't apply custom styles).
  const mapSrc = embedKey
    ? `https://www.google.com/maps/embed/v1/place?key=${embedKey}&q=${encodeURIComponent(
        "Kikki's Cafe GE Road Vivekananda Ashram Raipur",
      )}`
    : null;

  return (
    <SectionWrapper id="find-us" className="bg-void px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-caramel">
            Find Us
          </p>
          <h2 className="font-display text-3xl italic leading-tight text-cream md:text-5xl">
            We&apos;re right off GE Road.
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-wood md:aspect-auto md:min-h-[440px]">
            {mapSrc ? (
              <iframe
                src={mapSrc}
                title="Map to Kikki's Cafe, GE Road, Raipur"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full"
              />
            ) : (
              <MapPlaceholder />
            )}
          </div>

          <div className="flex flex-col justify-center rounded-2xl border border-wood bg-surface p-8 md:p-10">
            <div>
              <h3 className="font-body text-xs uppercase tracking-[0.25em] text-caramel">
                Address
              </h3>
              <address className="mt-3 font-body not-italic leading-relaxed text-cream">
                {SITE.address.line1}
                <br />
                {SITE.address.line2}
                <br />
                {SITE.address.city}, {SITE.address.state} {SITE.address.pin}
              </address>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-6">
              <div>
                <h3 className="font-body text-xs uppercase tracking-[0.25em] text-caramel">
                  Hours
                </h3>
                <p className="mt-3 font-body text-cream">Mon – Sun</p>
                <p className="font-body text-mist">{SITE.hours}</p>
              </div>
              <div>
                <h3 className="font-body text-xs uppercase tracking-[0.25em] text-caramel">
                  Call
                </h3>
                <a
                  href={SITE.phoneHref}
                  className="mt-3 block font-body text-cream transition-colors hover:text-amber"
                >
                  {SITE.phone}
                </a>
                <p className="font-body text-sm text-mist">
                  On-street parking (limited)
                </p>
              </div>
            </div>

            <p className="mt-7 border-l-2 border-caramel/60 pl-4 font-accent text-base italic text-mist">
              Best visited on weekdays for a quieter, more personal experience.
            </p>

            <div className="mt-8">
              <Button href={SITE.mapsDirections} external>
                Get Directions
              </Button>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
