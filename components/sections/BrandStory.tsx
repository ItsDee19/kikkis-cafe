"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";

// Warm book spines for the ambient bookshelf [height%, width, color].
const SPINES: [number, number, string][] = [
  [86, 16, "#7a4a1e"],
  [70, 13, "#c4722a"],
  [92, 18, "#5c3317"],
  [64, 12, "#a85f24"],
  [80, 15, "#3d2b1a"],
  [74, 14, "#e8943a"],
  [88, 17, "#6b4a23"],
  [68, 12, "#8a4f1f"],
];

function Bookshelf() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-wood bg-surface p-6 shadow-[var(--shadow-amber)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(242,184,75,0.10),transparent_60%)]" />
      {[0, 1].map((shelf) => (
        <div key={shelf} className="relative mb-4 last:mb-0">
          <div className="flex h-44 items-end justify-center gap-1.5">
            {SPINES.map(([h, w, color], i) => (
              <motion.div
                key={`${shelf}-${i}`}
                className="rounded-t-sm"
                style={{ height: `${h}%`, width: w, backgroundColor: color }}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 4 + ((i * 7 + shelf * 3) % 5) * 0.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: (i % 4) * 0.4,
                }}
              >
                <span className="mt-2 block h-px w-full bg-cream/20" />
              </motion.div>
            ))}
          </div>
          {/* wooden shelf line */}
          <div className="h-2 w-full rounded-sm bg-wood shadow-[0_6px_14px_rgba(0,0,0,0.4)]" />
        </div>
      ))}
      <p className="mt-4 text-center font-accent text-sm italic text-mist">
        There are always books on the shelves, if you want to stay a little longer.
      </p>
    </div>
  );
}

export default function BrandStory() {
  return (
    <SectionWrapper
      id="story"
      className="relative bg-charcoal px-6 py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-caramel">
            Our Story
          </p>
          <h2 className="font-display text-3xl italic leading-tight text-cream md:text-5xl">
            A decade of locally sourced goodness.
          </h2>
          <div className="mt-6 space-y-5 font-body text-base leading-relaxed text-mist md:text-lg">
            <p>
              We opened in 2015 with one simple idea: that good food, warm light,
              and a shelf of books could make any day better. A decade later,
              Raipur still agrees.
            </p>
            <p>
              Tucked just off GE Road near the Vivekananda Ashram, Kikki&apos;s has
              quietly become the neighbourhood&apos;s living room — the kind of place
              where the cold coffee is perfectly balanced, the Chinese sizzler
              feeds four, and the music stays low.
            </p>
            <p className="font-accent text-xl italic text-gold md:text-2xl">
              Honest food. Beautiful interiors. Pure vegetarian, always.
            </p>
          </div>
        </div>

        <Bookshelf />
      </div>
    </SectionWrapper>
  );
}
