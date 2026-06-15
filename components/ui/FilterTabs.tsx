"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * Horizontal-scrollable pill filter tabs. The active pill is a single
 * shared layout element (`layoutId`) so it glides between tabs.
 */
export default function FilterTabs({
  tabs,
  active,
  onChange,
  className,
  layoutId = "filter-pill",
}: {
  tabs: string[];
  active: string;
  onChange: (tab: string) => void;
  className?: string;
  layoutId?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label="Filter by cuisine"
      className={cn("no-scrollbar flex gap-2 overflow-x-auto py-1", className)}
    >
      {tabs.map((tab) => {
        const isActive = tab === active;
        return (
          <button
            key={tab}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab)}
            className={cn(
              "relative whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors duration-300",
              isActive
                ? "border-transparent text-void"
                : "border-wood text-mist hover:border-amber/60 hover:text-amber",
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-full bg-amber"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{tab}</span>
          </button>
        );
      })}
    </div>
  );
}
