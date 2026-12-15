"use client";

import { LazyMotion, domAnimation } from "motion/react";

// Loads only the animation features this site uses (not the full Motion library), which keeps the
// JavaScript download smaller. Components use `m.div` etc. instead of `motion.div`; `strict` makes
// any leftover `motion.*` component an error so it can't quietly add weight back.
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
