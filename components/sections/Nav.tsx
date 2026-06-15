"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import CoffeeCupMotif from "@/components/ui/CoffeeCupMotif";
import VegBadge from "@/components/ui/VegBadge";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const LINKS = [
  { label: "Menu", href: "/menu" },
  { label: "Story", href: "/#story" },
  { label: "Dishes", href: "/#signatures" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Find Us", href: "/#find-us" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500",
        scrolled || open
          ? "border-wood/60 bg-void/85 backdrop-blur-md"
          : "border-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="Kikki's Cafe — home"
          onClick={() => setOpen(false)}
        >
          <CoffeeCupMotif size={30} steam={false} className="text-gold" />
          <span className="font-display text-xl italic text-cream">Kikki&apos;s</span>
          <VegBadge size={15} />
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="relative font-body text-sm text-mist transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-amber after:transition-all after:duration-300 hover:text-amber hover:after:w-full"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Button href="/#order" className="!px-5 !py-2 text-sm">
            Order
          </Button>
          <button
            className="flex h-9 w-9 items-center justify-center text-cream md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="text-xl leading-none">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            className="flex flex-col gap-1 border-t border-wood/40 px-6 pb-5 pt-2 md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 font-body text-base text-mist transition-colors hover:text-amber"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
