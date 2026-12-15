"use client";

import ArrowUpRight from "@/components/ui/ArrowUpRight";
import { useEffect, useState } from "react";
import { m, useMotionValue, useSpring } from "motion/react";

type Mode = "default" | "link" | "label" | "preview";
type Preview = { title: string; source: string; image?: string };

// Two layers: a tiny dot that follows closely, and a soft ring that drifts behind it.
// The gap between them is what makes the movement feel fluid rather than mechanical.
export default function Cursor() {
  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("");
  const [preview, setPreview] = useState<Preview | null>(null);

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
      const previewEl = el?.closest<HTMLElement>("[data-preview-title]");
      if (previewEl) {
        // The cursor turns into a small preview card for this link.
        setPreview({
          title: previewEl.dataset.previewTitle ?? "",
          source: previewEl.dataset.previewSource ?? "",
          image: previewEl.dataset.previewImage || undefined,
        });
        setMode("preview");
      } else if (labelled) {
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

  const isPreview = mode === "preview" && preview;
  const ringSize = mode === "label" ? 76 : mode === "link" ? 46 : 30;
  // The preview card is anchored just below and right of the pointer (not centred on it, so the
  // link text stays readable).
  const cardW = 340;
  const cardH = preview?.image ? 300 : 168;
  const ease = { type: "spring", stiffness: 220, damping: 26 } as const;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100] hidden [@media(hover:hover)_and_(pointer:fine)]:block"
    >
      {/* Ring: a dark outline with a white halo (visible on light, dark and mid-tone backgrounds alike); over project cards it becomes a solid dark bubble with a label. */}
      <m.div style={{ x: ringX, y: ringY, opacity }} className="absolute left-0 top-0">
        <m.div
          animate={
            isPreview
              ? { width: cardW, height: cardH, x: cardW / 2 + 20, y: cardH / 2 + 20, borderRadius: 6 }
              : { width: ringSize, height: ringSize, x: 0, y: 0, borderRadius: 999 }
          }
          transition={ease}
          className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center overflow-hidden transition-[background-color,border-color,backdrop-filter] duration-500 ${
            isPreview
              ? "border border-ink/15 bg-white text-ink shadow-[0_12px_40px_rgba(0,0,0,0.22)]"
              : mode === "label"
              ? "border border-white bg-ink text-white shadow-[0_0_0_1.5px_rgba(0,0,0,0.35),0_4px_16px_rgba(0,0,0,0.25)]"
              : "border-[1.5px] border-ink shadow-[0_0_0_1.5px_rgba(255,255,255,0.9)]"
          }`}
        >
          {/* Preview content fades in once the card has grown. */}
          <m.div
            animate={{ opacity: isPreview ? 1 : 0 }}
            transition={{ duration: 0.25, delay: isPreview ? 0.12 : 0 }}
            className="absolute inset-0 flex flex-col"
          >
            {preview?.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview.image} alt="" className="h-[58%] w-full object-cover" />
            )}
            <div className="flex flex-1 flex-col justify-between p-5 text-left">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink/60">{preview?.source}</p>
                <p className="mt-2 line-clamp-3 text-[17px] font-normal normal-case leading-snug tracking-normal">{preview?.title}</p>
              </div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink/60">Open <ArrowUpRight /></p>
            </div>
          </m.div>
          <m.span
            animate={{ opacity: mode === "label" ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-[9px] font-normal uppercase tracking-[0.25em]"
          >
            {label}
          </m.span>
        </m.div>
      </m.div>

      {/* Dot: disappears over links and cards so only the ring speaks there, but stays at the pointer while a preview is open so you can always see exactly where you are pointing. */}
      <m.div style={{ x: dotX, y: dotY, opacity }} className="absolute left-0 top-0">
        <m.div
          animate={{ scale: mode === "default" || mode === "preview" ? 1 : 0, opacity: mode === "default" || mode === "preview" ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="-translate-x-1/2 -translate-y-1/2 h-[7px] w-[7px] rounded-full bg-ink shadow-[0_0_0_1.5px_rgba(255,255,255,0.95)]"
        />
      </m.div>
    </div>
  );
}
