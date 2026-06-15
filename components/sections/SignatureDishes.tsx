"use client";

import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import DishCard from "@/components/ui/DishCard";
import { SIGNATURE_DISHES } from "@/lib/menu-data";

export default function SignatureDishes() {
  const reduced = useReducedMotion();

  return (
    <section id="signatures" className="overflow-hidden bg-void py-24 md:py-32">
      <motion.div
        className="mx-auto mb-12 max-w-6xl px-6"
        initial={{ opacity: 0, y: reduced ? 0 : 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-caramel">
          The Favourites
        </p>
        <h2 className="font-display text-3xl italic leading-tight text-cream md:text-5xl">
          Dishes Raipur keeps coming back for.
        </h2>
        <p className="mt-4 font-body text-mist">
          A decade of regulars can&apos;t be wrong — hover to pause and take a look.
        </p>
      </motion.div>

      {/* Continuously scrolling marquee (two identical groups → seamless loop). */}
      <div
        className="km-marquee relative"
        style={{ "--km-marquee-duration": "60s" } as CSSProperties}
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-void to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-void to-transparent md:w-32" />

        <div className="km-marquee-track flex w-max">
          {[0, 1].map((group) => (
            <ul
              key={group}
              className="flex shrink-0 gap-5 pr-5"
              aria-hidden={group === 1 || undefined}
            >
              {SIGNATURE_DISHES.map((dish) => (
                <li
                  key={`${group}-${dish.name}`}
                  className="w-[260px] shrink-0 sm:w-[300px]"
                >
                  <DishCard dish={dish} className="h-full" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
