"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { EASE_WIPE } from "@/lib/motion";

const STORAGE_KEY = "atelier-loaded";
const MIN_DURATION_MS = 3000;

// A building elevation, drawn stroke by stroke. Each entry is [path, delay in seconds].
const DRAWING: [string, number][] = [
  ["M10 180H290", 0], // ground line
  ["M60 180V92H175V180", 0.25], // main volume
  ["M175 180V58H235V180", 0.6], // tower
  ["M48 92H187M163 58H247", 0.95], // roof slabs
  ["M92 180V152A16 16 0 0 1 124 152V180", 1.2], // arched doorway
  ["M80 114H108M132 114H160M192 80H218M192 110H218M192 140H218", 1.5], // windows
  ["M60 194H235M60 189V199M235 189V199", 1.85], // dimension line
];

export default function Loader() {
  const [done, setDone] = useState(false);

  // Counter 0 -> 100, driven alongside the drawing.
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toString().padStart(2, "0"));

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {}

    // Seen this session: drop the loader straight away (CSS already hid it).
    if (alreadySeen) {
      Promise.resolve().then(() => setDone(true));
      return;
    }

    document.body.style.overflow = "hidden";
    const controls = animate(count, 100, { duration: (MIN_DURATION_MS - 300) / 1000, ease: "easeInOut" });

    // Finish when BOTH the minimum time has passed AND the page has fully loaded.
    const minTime = new Promise<void>((resolve) => setTimeout(resolve, MIN_DURATION_MS));
    const pageLoaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });

    Promise.all([minTime, pageLoaded]).then(() => {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {}
      document.body.style.overflow = "";
      setDone(true);
    });

    return () => {
      controls.stop();
      document.body.style.overflow = "";
    };
  }, [count]);

  return (
    <AnimatePresence>
      {!done && (
        // `site-loader` lets globals.css hide us instantly for repeat visits.
        // AnimatePresence waits for every child's `exit` below before removing this wrapper.
        <motion.div className="site-loader fixed inset-0 z-50" exit={{ opacity: 1 }}>
          {/* Two door panels. On exit they slide apart, revealing the page. */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 bg-ink"
            exit={{ x: "-100%", transition: { duration: 1.1, ease: EASE_WIPE, delay: 0.45 } }}
          />
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 bg-ink"
            exit={{ x: "100%", transition: { duration: 1.1, ease: EASE_WIPE, delay: 0.45 } }}
          />

          {/* Content sits above the panels and fades out first. */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center text-white"
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
          >
            <svg
              viewBox="0 0 300 205"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-[min(78vw,420px)]"
              aria-hidden
            >
              {DRAWING.map(([d, delay]) => (
                <motion.path
                  key={d}
                  d={d}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.9, delay, ease: "easeInOut" }}
                />
              ))}
              {/* A small sun that rises behind the tower. */}
              <motion.circle
                cx="262"
                cy="44"
                r="10"
                initial={{ opacity: 0, cy: 70 }}
                animate={{ opacity: 0.8, cy: 44 }}
                transition={{ duration: 1.4, delay: 1.2, ease: "easeOut" }}
              />
            </svg>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.6, ease: "easeOut" }}
              className="mt-12"
            >
              <Image src="/brand/logo-white.png" alt="Atelier X Architects" width={900} height={280} priority className="h-12 w-auto sm:h-14" />
            </motion.div>

            <div className="absolute inset-x-0 bottom-8 flex items-end justify-between px-6 md:px-11">
              <span className="text-[11px] font-light uppercase tracking-[0.3em] text-white/40">Loading</span>
              <span className="font-serif text-5xl font-light leading-none tabular-nums text-white/80 md:text-7xl">
                <motion.span>{rounded}</motion.span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
