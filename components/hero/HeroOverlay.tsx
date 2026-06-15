"use client";

import { motion } from "framer-motion";
import { useHeroProgress } from "@/lib/store/heroProgress";

const EASE = [0.25, 0.1, 0.25, 1] as const;
const TAGLINE = ["Raipur's", "favourite", "comfort", "café."];

/**
 * 2D text over the canvas. Subscribes to the hero store via boolean
 * selectors so it only re-renders at the 40% / 80% / start thresholds.
 * The hero <h1> lives here — the single page-level H1.
 */
export default function HeroOverlay() {
  const showTagline = useHeroProgress((s) => s.progress >= 0.4);
  const showFounded = useHeroProgress((s) => s.progress >= 0.8);
  const showHint = useHeroProgress((s) => s.progress < 0.06);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
      <p className="mb-5 font-body text-xs uppercase tracking-[0.35em] text-mist/80">
        Pure Veg · Raipur · Since 2015
      </p>

      <h1 className="font-display text-4xl italic leading-tight text-cream md:text-6xl lg:text-7xl">
        {TAGLINE.map((word, i) => (
          <motion.span
            key={word}
            className="mr-[0.25em] inline-block"
            initial={{ opacity: 0, y: 22 }}
            animate={showTagline ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{
              duration: 0.5,
              ease: EASE,
              delay: showTagline ? i * 0.12 : 0,
            }}
          >
            {word === "café." ? <span className="text-gold">{word}</span> : word}
          </motion.span>
        ))}
      </h1>

      <motion.p
        className="mt-5 font-accent text-xl text-mist md:text-2xl"
        initial={{ opacity: 0, y: 14 }}
        animate={showFounded ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        Founded with love in 2015.
      </motion.p>

      {/* Scroll-to-pour hint, fades out once the pour begins. */}
      <motion.div
        className="absolute bottom-10 flex flex-col items-center gap-2 text-mist"
        initial={{ opacity: 0 }}
        animate={{ opacity: showHint ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="font-body text-[11px] uppercase tracking-[0.3em]">
          Scroll to pour
        </span>
        <motion.span
          aria-hidden
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="text-lg"
        >
          ↓
        </motion.span>
      </motion.div>
    </div>
  );
}
