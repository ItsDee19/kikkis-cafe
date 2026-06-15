"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FilterTabs from "@/components/ui/FilterTabs";
import DishCard from "@/components/ui/DishCard";
import Button from "@/components/ui/Button";
import { MENU, CUISINES } from "@/lib/menu-data";

const TABS = ["All", ...CUISINES];

/** Homepage menu explorer — filter by cuisine with a graceful crossfade. */
export default function MenuExplorer() {
  const [active, setActive] = useState<string>("All");
  const dishes = active === "All" ? MENU : MENU.filter((d) => d.cuisine === active);

  return (
    <section id="menu" className="bg-charcoal px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 max-w-2xl">
          <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-caramel">
            The Menu
          </p>
          <h2 className="font-display text-3xl italic leading-tight text-cream md:text-5xl">
            Five cuisines. One pure-veg kitchen.
          </h2>
        </div>

        <FilterTabs
          tabs={TABS}
          active={active}
          onChange={setActive}
          layoutId="menu-explorer-pill"
          className="mb-10"
        />

        <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {dishes.map((dish) => (
              <motion.li
                key={dish.name}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <DishCard dish={dish} className="h-full" />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="mt-12 text-center">
          <Button href="/menu" variant="secondary">
            See the full menu
          </Button>
        </div>
      </div>
    </section>
  );
}
