"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import TestimonialCard from "@/components/TestimonialCard";
import type { Testimonial } from "@/sanity/types";

// A slider of quote cards: swipe on a phone, or use the arrows. Three cards show at once on a
// desktop, about one and a bit on a phone (the next card peeks in so it is obvious you can swipe).
export default function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  };
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li")?.getBoundingClientRect().width ?? 320;
    el.scrollBy({ left: dir * (card + 16), behavior: "smooth" });
  };

  const btn =
    "flex h-11 w-11 items-center justify-center border border-ink/25 text-lg transition-colors hover:bg-ink hover:text-sand disabled:pointer-events-none disabled:opacity-30";

  return (
    <section id="testimonials" className="relative z-10 bg-sand pb-12 pt-8 md:pb-20 md:pt-16">
      <div className="wrap">
        <Reveal className="mb-8 flex items-end justify-between gap-6 md:mb-12">
          <div>
            <h2 className="text-sm font-normal uppercase tracking-[0.2em] md:text-base md:tracking-[0.3em]">Testimonials</h2>
            <p className="mt-3 text-2xl font-light md:text-4xl">What our clients say</p>
          </div>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous testimonials" onClick={() => step(-1)} disabled={edge.start} className={btn}>←</button>
            <button type="button" aria-label="Next testimonials" onClick={() => step(1)} disabled={edge.end} className={btn}>→</button>
          </div>
        </Reveal>

        {/* Negative margins let the cards run to the screen edge on phones while the first card still lines up with the page. */}
        <Reveal delay={0.1}>
          <ul
            ref={track}
            onScroll={measure}
            aria-label="Testimonials"
            className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:-mx-11 md:px-11 [&::-webkit-scrollbar]:hidden"
            style={{ scrollPaddingInline: "1.5rem" }}
          >
            {testimonials.map((t) => (
              <li key={t.key} className="w-[82%] shrink-0 snap-start list-none sm:w-[46%] lg:w-[calc((100%-2rem)/3)]">
                <TestimonialCard t={t} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
