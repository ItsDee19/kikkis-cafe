"use client";

import { motion, useReducedMotion } from "framer-motion";
import VegBadge from "@/components/ui/VegBadge";

/**
 * Full-width pure-veg strip. Text slides in from the sides toward the badge.
 */
export default function VegPromise() {
  const reduced = useReducedMotion();
  const fromLeft = reduced ? {} : { x: -40 };
  const fromRight = reduced ? {} : { x: 40 };

  return (
    <section
      aria-label="100% pure vegetarian"
      className="relative overflow-hidden bg-veg px-6 py-16 text-center"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-5 md:flex-row md:gap-8">
        <motion.p
          className="font-display text-2xl italic text-cream md:text-4xl"
          initial={{ opacity: 0, ...fromLeft }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          100% Pure Vegetarian.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: reduced ? 1 : 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
          className="rounded-xl bg-void/20 p-2.5"
        >
          <VegBadge size={48} label="100% pure vegetarian" />
        </motion.div>

        <motion.p
          className="font-display text-2xl italic text-cream md:text-4xl"
          initial={{ opacity: 0, ...fromRight }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Every dish. Every day. Always.
        </motion.p>
      </div>
    </section>
  );
}
