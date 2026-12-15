"use client";

import { useEffect, useRef, useState } from "react";

// A looping, silent video that only starts downloading when it is about to scroll into view,
// and pauses again when it leaves. Saves bandwidth for visitors who never reach it.
//
// Two things keep the layout steady before the video arrives:
//  - a fixed aspect ratio (so the box has its final height from the first paint), and
//  - a poster image (so the box shows a picture, not a blank, until the video starts).
export default function LazyVideo({
  src,
  poster,
  ratio,
  className,
  label,
}: {
  src: string;
  poster: string;
  ratio: string; // e.g. "720 / 804": the video's width / height
  className?: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true); // attaches the source; `autoPlay` then starts it once it has loaded
          if (el.getAttribute("src")) el.play().catch(() => {}); // resume if it was paused off-screen
        } else {
          el.pause();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      style={{ aspectRatio: ratio }}
      className={className}
    />
  );
}
