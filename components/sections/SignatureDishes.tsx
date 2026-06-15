"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import DishCard from "@/components/ui/DishCard";
import { SIGNATURE_DISHES } from "@/lib/menu-data";

export default function SignatureDishes() {
  const reduced = useReducedMotion();

  const container: Variants = {
    show: { transition: { staggerChildren: 0.08 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  return (
    <section id="signatures" className="bg-void px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-caramel">
            The Favourites
          </p>
          <h2 className="font-display text-3xl italic leading-tight text-cream md:text-5xl">
            Dishes Raipur keeps coming back for.
          </h2>
          <p className="mt-4 font-body text-mist">
            A decade of regulars can&apos;t be wrong. Here&apos;s where to start.
          </p>
        </div>

        <motion.ul
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {SIGNATURE_DISHES.map((dish, i) => (
            <motion.li
              key={dish.name}
              variants={item}
              className="min-w-[78%] snap-center sm:min-w-[60%] md:min-w-0"
            >
              <DishCard dish={dish} priority={i < 4} className="h-full" />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
