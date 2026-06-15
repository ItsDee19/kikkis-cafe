"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import FilterTabs from "@/components/ui/FilterTabs";
import DishCard from "@/components/ui/DishCard";
import { MENU, CUISINES } from "@/lib/menu-data";

const TABS = ["All", ...CUISINES];

/** Full menu for the /menu route — grouped by cuisine, narrowable by filter. */
export default function MenuFull() {
  const [active, setActive] = useState<string>("All");
  const groups = active === "All" ? [...CUISINES] : [active];

  return (
    <div>
      <FilterTabs
        tabs={TABS}
        active={active}
        onChange={setActive}
        layoutId="menu-full-pill"
        className="mb-14 justify-start sm:justify-center"
      />

      <div className="space-y-16">
        {groups.map((cuisine) => {
          const dishes = MENU.filter((d) => d.cuisine === cuisine);
          return (
            <motion.section
              key={cuisine}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="mb-6 flex items-baseline gap-4">
                <h2 className="font-display text-2xl italic text-cream md:text-3xl">
                  {cuisine}
                </h2>
                <span className="h-px flex-1 bg-wood" />
                <span className="font-accent text-sm text-mist">
                  {dishes.length} dishes
                </span>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {dishes.map((dish) => (
                  <DishCard key={dish.name} dish={dish} className="h-full" />
                ))}
              </div>
            </motion.section>
          );
        })}
      </div>
    </div>
  );
}
