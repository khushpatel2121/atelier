"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Slide } from "@/sanity/types";

const AUTOPLAY_MS = 5000;

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const count = slides.length;

  const next = () => setIndex((i) => (i + 1) % count);
  const prev = () => setIndex((i) => (i - 1 + count) % count);

  // Autoplay. Because `index` is a dependency, any change (auto or manual click)
  // clears the old timer and starts a fresh 5s one.
  useEffect(() => {
    const id = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, count]);

  const slide = slides[index];

  // Swipe support: remember where the finger went down, compare when it lifts.
  // A swipe must be mostly horizontal, so normal vertical page scrolling still works.
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) next();
      else prev();
    }
  };

  return (
    <section
      // Tells the navbar (via CSS, see `on-photo` in globals.css) to switch to its white version.
      data-nav-light
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative h-svh w-full touch-pan-y overflow-hidden bg-ink text-white"
    >
      {/* Track: all slides side by side; we slide it left by index * 100%. */}
      <div
        className="flex h-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((s, i) => (
          <div key={s.href} className="relative h-full w-full shrink-0">
            <Image
              src={s.image.src}
              alt={s.image.alt ?? s.title}
              fill
              sizes="100vw"
              priority={i === 0}
              style={{ objectPosition: s.image.position }}
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Dark gradient so white text stays readable on any photo. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/50" />

      <button
        type="button"
        aria-label="Previous slide"
        onClick={prev}
        className="absolute left-5 top-1/2 -translate-y-1/2 p-2 opacity-80 transition-opacity hover:opacity-100"
      >
        <Chevron direction="left" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={next}
        className="absolute right-5 top-1/2 -translate-y-1/2 p-2 opacity-80 transition-opacity hover:opacity-100"
      >
        <Chevron direction="right" />
      </button>

      {/* Caption, bottom-left: location above title. `key` remounts it per slide to replay the fade. */}
      <div className="wrap pointer-events-none absolute inset-x-0 bottom-36 md:bottom-40">
        <div key={index} className="max-w-md animate-fade-in">
          <p className="text-[11px] font-light uppercase tracking-[0.3em] text-white/70">
            {slide.location}
          </p>
          <h2 className="mt-2 text-2xl tracking-wide sm:text-3xl">{slide.title}</h2>
          <Link
            href={slide.href}
            className="pointer-events-auto mt-5 inline-block border-b border-white/60 pb-1 text-xs font-light uppercase tracking-[0.25em] text-white transition-colors hover:border-white"
          >
            View project
          </Link>
        </div>
      </div>

      {/* Hairline indicators: the active one fills over the autoplay duration. */}
      <div className="wrap absolute inset-x-0 bottom-20 flex justify-start gap-3 md:bottom-24 md:justify-end">
        {slides.map((s, i) => (
          <button
            key={s.href}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className="group py-3"
          >
            <span className="relative block h-px w-10 overflow-hidden bg-white/35 transition-colors group-hover:bg-white/60 md:w-14">
              {i === index && (
                <span
                  key={index}
                  className="absolute inset-0 origin-left animate-fill bg-white"
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="14" height="24" viewBox="0 0 14 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d={direction === "left" ? "M12 2 2 12l10 10" : "M2 2l10 10L2 22"} />
    </svg>
  );
}
