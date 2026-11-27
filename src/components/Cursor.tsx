"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

type Mode = "default" | "link" | "label";

// Two layers: a tiny dot that follows closely, and a soft ring that drifts behind it.
// The gap between them is what makes the movement feel fluid rather than mechanical.
export default function Cursor() {
  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("");

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const opacity = useMotionValue(0);

  // Dot: quick but eased. Ring: slow and floaty (low stiffness, higher mass).
  const dotX = useSpring(mx, { stiffness: 380, damping: 36, mass: 0.35 });
  const dotY = useSpring(my, { stiffness: 380, damping: 36, mass: 0.35 });
  const ringX = useSpring(mx, { stiffness: 110, damping: 20, mass: 0.7 });
  const ringY = useSpring(my, { stiffness: 110, damping: 20, mass: 0.7 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;
    document.documentElement.classList.add("has-custom-cursor");

    const move = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      opacity.set(1);
    };
    const over = (e: MouseEvent) => {
      const el = e.target as Element | null;
      const labelled = el?.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        setLabel(labelled.dataset.cursor ?? "");
        setMode("label");
      } else if (el?.closest("a, button")) {
        setMode("link");
      } else {
        setMode("default");
      }
    };
    const leave = () => opacity.set(0);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [mx, my, opacity]);

  const ringSize = mode === "label" ? 76 : mode === "link" ? 46 : 30;
  const ease = { type: "spring", stiffness: 220, damping: 26 } as const;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100] hidden [@media(hover:hover)_and_(pointer:fine)]:block"
    >
      {/* Ring: thin outline by default, a soft frosted bubble with a label over project cards. */}
      <motion.div style={{ x: ringX, y: ringY, opacity }} className="absolute left-0 top-0">
        <motion.div
          animate={{ width: ringSize, height: ringSize }}
          transition={ease}
          className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-[background-color,border-color,backdrop-filter] duration-500 ${
            mode === "label"
              ? "border border-white/50 bg-black/35 text-white backdrop-blur-[3px]"
              : "border border-white/70 mix-blend-difference"
          }`}
        >
          <motion.span
            animate={{ opacity: mode === "label" ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-[9px] font-light uppercase tracking-[0.25em]"
          >
            {label}
          </motion.span>
        </motion.div>
      </motion.div>

      {/* Dot: disappears over links and cards so only the ring speaks there. */}
      <motion.div style={{ x: dotX, y: dotY, opacity }} className="absolute left-0 top-0">
        <motion.div
          animate={{ scale: mode === "default" ? 1 : 0, opacity: mode === "default" ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="-translate-x-1/2 -translate-y-1/2 h-[5px] w-[5px] rounded-full bg-white mix-blend-difference"
        />
      </motion.div>
    </div>
  );
}
