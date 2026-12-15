"use client";

import { m } from "motion/react";
import { EASE_OUT } from "@/lib/motion";

// Fades and lifts its children into place the first time they scroll into view.
// Every section uses this, so the page enters with one consistent rhythm.
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.1, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </m.div>
  );
}
