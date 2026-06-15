"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CoffeeCupMotif from "@/components/ui/CoffeeCupMotif";

/**
 * Brief (~1.5s) branded loader: the line-art coffee cup draws itself in and
 * steam rises, then it fades into the hero. Return visitors skip it
 * (sessionStorage), and there's a manual Skip control.
 */
export default function Loader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem("kikkis_loaded")) {
      setShow(false);
      return;
    }
    const t = setTimeout(() => {
      sessionStorage.setItem("kikkis_loaded", "1");
      setShow(false);
    }, 1100);
    return () => clearTimeout(t);
  }, []);

  const dismiss = () => {
    sessionStorage.setItem("kikkis_loaded", "1");
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-void"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="km-loader text-gold">
            <CoffeeCupMotif size={96} />
          </div>
          <motion.span
            className="font-display text-2xl italic text-cream"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            Kikki&apos;s Cafe
          </motion.span>
          <button
            onClick={dismiss}
            className="absolute bottom-8 font-body text-[11px] uppercase tracking-[0.3em] text-mist/70 transition-colors hover:text-amber"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
