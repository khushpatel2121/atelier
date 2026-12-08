"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import { EASE_OUT } from "@/lib/motion";
import { testimonials } from "@/data/testimonials";

const ROTATE_MS = 7000;

// One quote at a time that fades to the next. Hover pauses it; the dots jump to a quote.
export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Restarts whenever `index` changes, so choosing a dot also resets the countdown.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % testimonials.length), ROTATE_MS);
    return () => clearTimeout(id);
  }, [index, paused]);

  const t = testimonials[index];

  return (
    <section id="testimonials" className="relative z-10 bg-sand py-16 md:py-32">
      <div className="wrap">
        <Reveal className="mb-10 flex items-end justify-between gap-6 md:mb-16">
          <h2 className="text-sm font-normal uppercase tracking-[0.2em] md:text-base md:tracking-[0.3em]">Testimonials</h2>
          <Link
            href="/testimonials"
            className="text-[0.65rem] font-light uppercase tracking-[0.25em] text-ink/60 transition-colors hover:text-ink md:text-xs"
          >
            Read more ↗
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="grid gap-10 md:grid-cols-4">
            {/* Fixed minimum height so the page doesn't jump when a longer quote appears. */}
            <div className="min-h-[15rem] md:col-span-3 md:min-h-[17rem]">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={index}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.7, ease: EASE_OUT }}
                >
                  <blockquote className="text-xl font-light leading-snug md:text-3xl md:leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-8 text-xs font-light uppercase tracking-[0.2em]">
                    <span className="block">{t.name}</span>
                    <span className="mt-1 block text-ink/55">{t.project}</span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="flex items-end gap-3 md:justify-end" role="group" aria-label="Choose testimonial">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show testimonial ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                  className="group py-3"
                >
                  <span className={`block h-px transition-all duration-700 ${i === index ? "w-10 bg-ink" : "w-5 bg-ink/30 group-hover:bg-ink/60"}`} />
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
