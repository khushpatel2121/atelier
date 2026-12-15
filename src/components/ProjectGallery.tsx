"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { ProjectImage } from "@/data/projects";

// ---- Layout ---------------------------------------------------------------------------------
// A "justified" grid: images keep their true proportions (nothing is cropped), and each row is
// scaled so all its images share one height and the row fills the width exactly. Row targets cycle
// so the page has a rhythm: a full-width wide shot, then rows of two or three, and so on.
const PATTERN = [1, 2.7, 3.3, 2.4]; // target width/height sum per row (1 = one big wide image)

function buildRows(images: ProjectImage[]): { items: { img: ProjectImage; index: number }[]; sum: number }[] {
  const rows: { items: { img: ProjectImage; index: number }[]; sum: number }[] = [];
  let i = 0;
  let r = 0;
  while (i < images.length) {
    const target = PATTERN[r % PATTERN.length];
    const ar = images[i].w / images[i].h;
    if (target === 1 && ar >= 1.3) {
      rows.push({ items: [{ img: images[i], index: i }], sum: ar });
      i++;
      r++;
      continue;
    }
    const items: { img: ProjectImage; index: number }[] = [];
    let sum = 0;
    while (i < images.length && (items.length === 0 || sum < Math.max(target, 2))) {
      items.push({ img: images[i], index: i });
      sum += images[i].w / images[i].h;
      i++;
    }
    rows.push({ items, sum });
    r++;
  }
  return rows;
}

// ---- Component -------------------------------------------------------------------------------
export default function ProjectGallery({ images, title }: { images: ProjectImage[]; title: string }) {
  const rows = buildRows(images);
  const [open, setOpen] = useState<number | null>(null);

  const count = images.length;
  const step = (d: 1 | -1) => setOpen((o) => (o === null ? o : (o + d + count) % count));

  // Lightbox: Escape closes, arrows move, and the page behind stays still.
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % count));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + count) % count));
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, count]);

  return (
    <>
      {/* Phones: a two-column grid. Wide photos span both columns at their true shape; upright photos
          sit in pairs (gently cropped to one shape so the pairs line up). */}
      <div className="grid grid-cols-2 gap-2 md:hidden">
        {images.map((img, index) => {
          const wide = img.w / img.h >= 1.15;
          return (
            <button
              key={img.src}
              type="button"
              onClick={() => setOpen(index)}
              aria-label={`Open image ${index + 1} of ${title}`}
              style={wide ? { aspectRatio: `${img.w} / ${img.h}` } : undefined}
              className={`relative block w-full overflow-hidden bg-ink/5 ${wide ? "col-span-2" : "aspect-[4/5]"}`}
            >
              <Image
                src={img.src}
                alt={`${title}, image ${index + 1}`}
                fill
                sizes={wide ? "100vw" : "50vw"}
                className="object-cover"
              />
            </button>
          );
        })}
      </div>

      {/* Desktop: justified rows. */}
      <div className="hidden flex-col gap-4 md:flex">
        {rows.map((row, ri) => {
          // An under-filled last row keeps the same image scale by leaving empty space at the end.
          const isLast = ri === rows.length - 1;
          const spacer = isLast && row.items.length > 1 && row.sum < 2.2 ? 2.2 - row.sum : 0;
          return (
            <div key={ri} className="flex flex-row gap-4">
              {row.items.map(({ img, index }) => {
                const ar = img.w / img.h;
                return (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setOpen(index)}
                    aria-label={`Open image ${index + 1} of ${title}`}
                    data-cursor="View"
                    style={{ aspectRatio: `${img.w} / ${img.h}`, ["--ar" as string]: ar }}
                    className="group relative block w-auto overflow-hidden bg-ink/5 [flex:var(--ar)_1_0]"
                  >
                    <Image
                      src={img.src}
                      alt={`${title}, image ${index + 1}`}
                      fill
                      sizes={`${Math.max(20, Math.round((ar / Math.max(row.sum, 2.2)) * 92))}vw`}
                      className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </button>
                );
              })}
              {spacer > 0 && <div aria-hidden style={{ flex: `${spacer} 1 0` }} />}
            </div>
          );
        })}
      </div>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={`${title} images`} className="fixed inset-0 z-[100] bg-black" onClick={() => setOpen(null)}>
          <div className="absolute inset-0 p-4 md:p-14">
            <div className="relative h-full w-full">
              <Image
                key={images[open].src}
                src={images[open].src}
                alt={`${title}, image ${open + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
          <button type="button" aria-label="Close" onClick={() => setOpen(null)} className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center text-3xl font-light text-white/80 transition-colors hover:text-white md:right-6 md:top-5">
            ×
          </button>
          {images.length > 1 && (
            <>
              <button type="button" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-1 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center text-3xl font-light text-white/70 transition-colors hover:text-white md:left-4">
                ‹
              </button>
              <button type="button" aria-label="Next image" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-1 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center text-3xl font-light text-white/70 transition-colors hover:text-white md:right-4">
                ›
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
