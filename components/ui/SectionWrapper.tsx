"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

/**
 * Section reveal: fades up from translateY(30px) over 0.7s with the café
 * ease, once, when scrolled into view. Honours reduced motion (no offset).
 */
export default function SectionWrapper({
  children,
  className,
  id,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  const variants: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay },
    },
  };

  return (
    <motion.section
      id={id}
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px 0px" }}
    >
      {children}
    </motion.section>
  );
}
