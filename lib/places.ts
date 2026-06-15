import { REVIEWS_FALLBACK, type PlaceData, type Review } from "./reviews-fallback";

// NOTE: server-only. Reads GOOGLE_PLACES_API_KEY (no NEXT_PUBLIC_ prefix) so it
// can never leak to the client. Only call from Server Components / route handlers.

interface GoogleReview {
  author_name?: string;
  rating?: number;
  text?: string;
  relative_time_description?: string;
}
interface GooglePlaceResult {
  name?: string;
  rating?: number;
  user_ratings_total?: number;
  formatted_address?: string;
  formatted_phone_number?: string;
  opening_hours?: { weekday_text?: string[] };
  reviews?: GoogleReview[];
}

export type PlaceDetails = PlaceData & { source: "google" | "fallback" };

/**
 * Live Google Place Details with ISR (revalidate hourly). Degrades to bundled
 * fallback data when the key/Place ID are missing or the request fails — so
 * the site always renders something real.
 *
 * TODO: paste the Place ID into GOOGLE_PLACE_ID. Resolve it by searching
 * Google Maps for "Kikki's Cafe, GE Road, Raipur" and copying the Place ID,
 * or via the Place ID Finder.
 */
export async function getPlaceDetails(): Promise<PlaceDetails> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!key || !placeId) {
    return { ...REVIEWS_FALLBACK, source: "fallback" };
  }

  try {
    const fields = [
      "name",
      "rating",
      "user_ratings_total",
      "formatted_address",
      "formatted_phone_number",
      "opening_hours",
      "reviews",
    ].join(",");
    const url =
      `https://maps.googleapis.com/maps/api/place/details/json` +
      `?place_id=${encodeURIComponent(placeId)}&fields=${fields}&key=${key}`;

    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error(`Places API HTTP ${res.status}`);

    const json = (await res.json()) as { result?: GooglePlaceResult };
    const r = json.result;
    if (!r) throw new Error("Places API returned no result");

    const reviews: Review[] = (r.reviews ?? []).slice(0, 6).map((rv) => ({
      author: rv.author_name ?? "Guest",
      rating: rv.rating ?? 5,
      text: rv.text ?? "",
      time: rv.relative_time_description ?? "Recent",
    }));

    return {
      name: r.name ?? REVIEWS_FALLBACK.name,
      rating: r.rating ?? REVIEWS_FALLBACK.rating,
      user_ratings_total: r.user_ratings_total ?? REVIEWS_FALLBACK.user_ratings_total,
      address: r.formatted_address ?? REVIEWS_FALLBACK.address,
      phone: r.formatted_phone_number ?? REVIEWS_FALLBACK.phone,
      hours: r.opening_hours?.weekday_text?.join(" · ") ?? REVIEWS_FALLBACK.hours,
      price_for_two: REVIEWS_FALLBACK.price_for_two,
      reviews: reviews.length ? reviews : REVIEWS_FALLBACK.reviews,
      source: "google",
    };
  } catch (err) {
    console.error("[places] using fallback data:", err);
    return { ...REVIEWS_FALLBACK, source: "fallback" };
  }
}
