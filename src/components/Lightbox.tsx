"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, m } from "motion/react";
import { EASE_OUT } from "@/lib/motion";
import { sanityLoader } from "@/sanity/image-loader";
import type { ProjectImage } from "@/sanity/types";

type Props = {
  images: ProjectImage[];
  title: string;
  index: number | null; // null = closed
  onChange: (index: number) => void;
  onClose: () => void;
};

// Thumbnails and the instant blurred preview share this size, so the preview is already cached.
const THUMB_SIZES = "96px";

// Full-screen photo viewer for a project.
// - Calm, dark "gallery wall" in the site's ink colour, the photo at its true shape.
// - Click the left or right half of the photo (the cursor reads "Prev" / "Next"), use the arrows,
//   the keyboard (← → Esc), swipe on a phone, or pick a thumbnail.
// - Fast: the photos either side are loaded in advance, and each photo first shows a blurred copy
//   of its (already loaded) thumbnail, then the sharp version fades in.
// Rendered into <body> through a portal: the project page's <main> is its own stacking layer
// (relative z-10), which would otherwise trap the viewer underneath the navbar (z-30).
export default function Lightbox(props: Props) {
  // false during the server render, true in the browser (where document.body exists).
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>{props.index !== null && <Viewer key="lightbox" {...props} index={props.index} />}</AnimatePresence>,
    document.body,
  );
}

function Viewer({ images, title, index, onChange, onClose }: Props & { index: number }) {
  const count = images.length;
  const go = (d: 1 | -1) => onChange((index + d + count) % count);
  const [loaded, setLoaded] = useState<Set<string>>(() => new Set());
  const closeRef = useRef<HTMLButtonElement>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);

  // Keyboard, focus and scroll lock while open; focus returns to the clicked photo on close.
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      previousFocus?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % count);
      if (e.key === "ArrowLeft") onChange((index - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, count, onChange, onClose]);

  // Keep the active thumbnail in view.
  useEffect(() => {
    thumbs.current[index]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [index]);

  // Swipe (mostly horizontal, so it never fights vertical gestures).
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY });
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
  };

  // Mount the current photo plus its neighbours, so the next click is instant.
  const layers = [...new Set([index, (index + 1) % count, (index - 1 + count) % count])];
  const current = images[index];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <m.div
      role="dialog"
      aria-modal="true"
      aria-label={`${title}: photo ${index + 1} of ${count}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
      // Below the custom cursor (z-100) so it stays visible on top.
      className="fixed inset-0 z-[90] flex flex-col bg-ink text-sand"
    >
      {/* Top bar: project name, close */}
      <div className="wrap flex shrink-0 items-center justify-between py-4 md:py-6">
        <p className="truncate pr-6 text-[0.65rem] font-light uppercase tracking-[0.3em] text-sand/60 md:text-xs">{title}</p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="group -mr-2 flex items-center gap-3 p-2 text-[0.65rem] font-light uppercase tracking-[0.3em] text-sand/70 transition-colors hover:text-sand md:text-xs"
        >
          Close
          <span aria-hidden className="relative block h-3 w-3">
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 rotate-45 bg-current" />
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 -rotate-45 bg-current" />
          </span>
        </button>
      </div>

      {/* Stage: the photo, at its true shape, as large as fits */}
      <m.div
        initial={{ scale: 0.985 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="relative min-h-0 flex-1 touch-pan-y px-4 md:px-16"
      >
        <div className="relative h-full w-full">
          {/* Instant, lightly softened preview from the cached thumbnail, only while the sharp photo
              loads; it fades out once the sharp one is in, so it never leaves a haze around it. */}
          <Image
            key={`preview-${current.src}`}
            loader={sanityLoader}
            src={current.src}
            alt=""
            aria-hidden
            fill
            sizes={THUMB_SIZES}
            className={`object-contain blur-[2px] transition-opacity duration-500 ${loaded.has(current.src) ? "opacity-0" : "opacity-100"}`}
          />
          {layers.map((i) => {
            const img = images[i];
            const active = i === index;
            return (
              <Image
                key={img.src}
                loader={sanityLoader}
                src={img.src}
                alt={active ? (img.alt ?? `${title}, photo ${i + 1}`) : ""}
                aria-hidden={!active}
                fill
                sizes="(min-width: 768px) 90vw, 100vw"
                priority={active}
                onLoad={() => setLoaded((s) => (s.has(img.src) ? s : new Set(s).add(img.src)))}
                className={`object-contain transition-opacity duration-500 ease-out ${active && loaded.has(img.src) ? "opacity-100" : "opacity-0"}`}
              />
            );
          })}
        </div>

        {/* Click halves: left = previous, right = next. The custom cursor shows the word. */}
        {count > 1 && (
          <>
            <button type="button" aria-label="Previous photo" data-cursor="Prev" onClick={() => go(-1)} className="absolute inset-y-0 left-0 w-1/2 cursor-pointer focus-visible:outline-none" />
            <button type="button" aria-label="Next photo" data-cursor="Next" onClick={() => go(1)} className="absolute inset-y-0 right-0 w-1/2 cursor-pointer focus-visible:outline-none" />
          </>
        )}
      </m.div>

      {/* Bottom bar: counter + caption, arrows, thumbnails */}
      <div className="wrap shrink-0 pb-4 pt-4 md:pb-6 md:pt-5">
        <div className="flex items-center justify-between gap-6">
          <div className="flex min-w-0 items-baseline gap-5">
            <p className="shrink-0 text-xs font-light tabular-nums tracking-[0.2em] text-sand/80" aria-live="polite">
              {pad(index + 1)} <span className="text-sand/35">/ {pad(count)}</span>
            </p>
            {current.alt && <p className="truncate text-xs font-light text-sand/50">{current.alt}</p>}
          </div>
          {count > 1 && (
            <div className="flex shrink-0 gap-1">
              <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className="flex h-10 w-10 items-center justify-center text-sand/60 transition-colors hover:text-sand">
                <Chevron direction="left" />
              </button>
              <button type="button" aria-label="Next photo" onClick={() => go(1)} className="flex h-10 w-10 items-center justify-center text-sand/60 transition-colors hover:text-sand">
                <Chevron direction="right" />
              </button>
            </div>
          )}
        </div>

        {count > 1 && (
          <div className="-mx-6 mt-3 flex gap-2 overflow-x-auto px-6 [scrollbar-width:none] md:-mx-11 md:px-11 [&::-webkit-scrollbar]:hidden">
            {images.map((img, i) => (
              <button
                key={img.src}
                ref={(el) => {
                  thumbs.current[i] = el;
                }}
                type="button"
                onClick={() => onChange(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                className={`relative h-12 w-16 shrink-0 overflow-hidden transition-opacity duration-300 md:h-14 md:w-20 ${
                  i === index ? "opacity-100 outline outline-1 outline-offset-2 outline-sand/80" : "opacity-40 hover:opacity-75"
                }`}
              >
                <Image loader={sanityLoader} src={img.src} alt="" fill sizes={THUMB_SIZES} style={{ objectPosition: img.position }} className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </m.div>
  );
}

function noop() {
  return () => {};
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="10" height="18" viewBox="0 0 14 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d={direction === "left" ? "M12 2 2 12l10 10" : "M2 2l10 10L2 22"} />
    </svg>
  );
}
