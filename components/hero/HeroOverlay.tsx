"use client";

import { motion } from "framer-motion";
import { useHeroProgress } from "@/lib/store/heroProgress";

const EASE = [0.25, 0.1, 0.25, 1] as const;

/**
 * 2D text over the canvas. Subscribes to the hero store via boolean
 * selectors so it only re-renders at thresholds.
 *
 *   empty glass  → "Kikki's Cafe"      (the brand, our single <h1>)
 *   filling      → "Raipur's favourite comfort café."
 */
export default function HeroOverlay() {
  const empty = useHeroProgress((s) => s.progress < 0.3);
  const filling = useHeroProgress((s) => s.progress >= 0.45);
  const showHint = useHeroProgress((s) => s.progress < 0.06);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
      {/* Soft light halo keeps text legible over both the light backdrop
          and the dark coffee once the glass fills. */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[42%] w-[85%] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgba(249,236,210,0.72),rgba(249,236,210,0.25)_45%,transparent_72%)] blur-2xl"
      />

      <p className="relative mb-6 font-body text-[0.7rem] uppercase tracking-[0.35em] text-caramel sm:text-xs">
        Pure Veg · Raipur · Since 2015
      </p>

      <div className="relative flex min-h-[9rem] w-full max-w-4xl items-center justify-center md:min-h-[11rem]">
        {/* Brand name — while the glass is empty */}
        <motion.h1
          className="absolute inset-0 flex items-center justify-center font-display text-5xl italic text-cream md:text-7xl lg:text-8xl"
          initial={{ opacity: 0, y: 12 }}
          animate={{
            opacity: empty ? 1 : 0,
            y: empty ? 0 : -24,
            filter: empty ? "blur(0px)" : "blur(6px)",
          }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          Kikki&apos;s&nbsp;<span className="text-shimmer">Cafe</span>
        </motion.h1>

        {/* Tagline — as the glass fills */}
        <motion.p
          className="absolute inset-0 flex items-center justify-center font-display text-3xl italic leading-tight text-cream md:text-5xl lg:text-6xl"
          initial={{ opacity: 0, y: 28 }}
          animate={{
            opacity: filling ? 1 : 0,
            y: filling ? 0 : 28,
            filter: filling ? "blur(0px)" : "blur(6px)",
          }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span>
            Raipur&apos;s favourite comfort{" "}
            <span className="text-shimmer">café.</span>
          </span>
        </motion.p>
      </div>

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
