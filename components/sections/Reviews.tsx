import StarRating from "@/components/ui/StarRating";
import CountUp from "@/components/ui/CountUp";
import ReviewsCarousel from "./ReviewsCarousel";
import { getPlaceDetails } from "@/lib/places";
import { SITE } from "@/lib/site";

/**
 * Server Component — fetches live Google data (ISR, hourly) with fallback,
 * then hands the reviews to a client carousel.
 */
export default async function Reviews() {
  const data = await getPlaceDetails();

  return (
    <section id="reviews" className="bg-charcoal px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-caramel">
              Reviews
            </p>
            <h2 className="font-display text-3xl italic leading-tight text-cream md:text-5xl">
              What Raipur says.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <CountUp
              to={data.rating}
              decimals={1}
              className="font-display text-4xl text-gold"
            />
            <div>
              <StarRating rating={data.rating} size={18} />
              <p className="mt-1 font-body text-sm text-mist">
                <CountUp to={data.user_ratings_total} /> Google reviews
              </p>
            </div>
          </div>
        </div>

        <ReviewsCarousel reviews={data.reviews} />

        <div className="mt-8 text-center md:text-left">
          <a
            href={SITE.mapsSearch}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm font-medium text-amber transition-colors hover:text-gold"
          >
            Read all reviews on Google →
          </a>
        </div>
      </div>
    </section>
  );
}
