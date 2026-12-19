"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "@/components/Lightbox";
import { sanityLoader } from "@/sanity/image-loader";
import type { ProjectImage } from "@/sanity/types";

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

// Photos at least this much wider than tall span the full width on phones.
const WIDE = 1.15;

// ---- Component -------------------------------------------------------------------------------
export default function ProjectGallery({ images, title }: { images: ProjectImage[]; title: string }) {
  const rows = buildRows(images);
  const [open, setOpen] = useState<number | null>(null);
  // Phones pair upright photos side by side. With an odd number of them the last one would sit alone
  // in half a row, so it takes the full width at its true shape instead.
  const uprights = images.filter((img) => img.w / img.h < WIDE).map((img) => img.src);
  const loneUpright = uprights.length % 2 === 1 ? uprights[uprights.length - 1] : null;

  return (
    <>
      {/* One set of images that re-flows by screen size (no duplicate copies to download).
          Phones: a two-column grid: wide photos span both columns at their true shape, upright photos
          sit in pairs (gently cropped to one shape so pairs line up). Each row wrapper uses `contents`,
          so on phones its images join the grid directly.
          Desktop: the wrappers become flex rows (justified: one height per row, nothing cropped). */}
      {/* `grid-flow-row-dense` lets the next upright photo fill the empty half beside an upright that
          falls between two wide shots, so phones never show a half-empty row. */}
      <div className="grid grid-flow-row-dense grid-cols-2 gap-2 md:flex md:flex-col md:gap-4">
        {rows.map((row, ri) => {
          // An under-filled last row keeps the same image scale by leaving empty space at the end.
          const isLast = ri === rows.length - 1;
          const spacer = isLast && row.items.length > 1 && row.sum < 2.2 ? 2.2 - row.sum : 0;
          return (
            <div key={ri} className="contents md:flex md:flex-row md:gap-4">
              {row.items.map(({ img, index }) => {
                const ar = img.w / img.h;
                const wide = ar >= WIDE;
                const full = wide || img.src === loneUpright;
                const pct = Math.max(20, Math.round((ar / Math.max(row.sum, 2.2)) * 92));
                return (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setOpen(index)}
                    aria-label={`Open image ${index + 1} of ${title}`}
                    data-cursor="View"
                    style={{ ["--ar" as string]: ar }}
                    className={`group relative block w-full overflow-hidden bg-ink/5 md:w-auto md:aspect-[var(--ar)] md:[flex:var(--ar)_1_0] ${
                      full ? "col-span-2 aspect-[var(--ar)]" : "aspect-[4/5]"
                    }`}
                  >
                    <Image
                      loader={sanityLoader}
                      src={img.src}
                      alt={img.alt ?? `${title}, image ${index + 1}`}
                      fill
                      priority={index === 0}
                      style={{ objectPosition: img.position }}
                      sizes={`(min-width: 768px) ${pct}vw, ${full ? "100vw" : "50vw"}`}
                      className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </button>
                );
              })}
              {spacer > 0 && <div aria-hidden className="hidden md:block" style={{ flex: `${spacer} 1 0` }} />}
            </div>
          );
        })}
      </div>

      <Lightbox images={images} title={title} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </>
  );
}
