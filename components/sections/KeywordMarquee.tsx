import type { CSSProperties } from "react";

const WORDS = [
  "Pure Veg",
  "Chinese",
  "Continental",
  "Italian",
  "South Indian",
  "Shakes & Bites",
  "Books & Coffee",
  "Since 2015",
];

/**
 * Slim decorative band of scrolling keywords (aria-hidden — the same terms
 * appear meaningfully in the menu and copy).
 */
export default function KeywordMarquee() {
  return (
    <div
      aria-hidden
      className="km-marquee relative overflow-hidden border-y border-wood bg-charcoal py-5"
      style={{ "--km-marquee-duration": "32s" } as CSSProperties}
    >
      <div className="km-marquee-track flex w-max">
        {[0, 1].map((group) => (
          <ul key={group} className="flex shrink-0 items-center">
            {WORDS.map((word) => (
              <li
                key={`${group}-${word}`}
                className="flex items-center gap-6 pr-6 font-display text-xl italic text-cream/80 md:text-2xl"
              >
                {word}
                <span className="text-caramel">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
