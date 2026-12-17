"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";

const STORAGE_KEY = "atelier-loaded";
const PEEK_AT_MS = 250; // the window frame appears
const MIN_DURATION_MS = 1550; // the view stays framed at least until here before opening
const MAX_WAIT_MS = 4500; // never wait longer than this for the page's "load" event
const OPEN_MS = 1250; // the wall sliding away
const EASE_REVEAL = "cubic-bezier(0.65, 0, 0.35, 1)"; // smooth and even: no slow start then rush
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

// "The window": architecture is about framing views, so the loader frames one.
//  1. intro: the logo fades in on the ink wall.
//  2. peek:  a modern window appears (slim frame, off-centre mullion, sill). Its glass slides
//            open from the middle, showing the real page behind it (on the home page, the first
//            hero photo), and a glint of light crosses the glass.
//  3. open:  once the page has loaded, the wall slides away in every direction and the frame
//            drifts forward and fades, as if you stepped through the window into the page.
//
// Smoothness: everything moves with CSS transitions/animations on `transform` and `opacity` only,
// which the browser runs on its compositor thread, so page work (hydration, images, the slider)
// can't make it stutter. The wall is four ink panels (top, bottom, left, right); in the
// server-rendered state they overlap, so the screen is covered before JavaScript runs.
// Reliability: the loader always leaves on a timer (it never depends on an animation reporting
// back), and never waits more than MAX_WAIT_MS for slow images.
// Shown once per browser tab session; with "reduce motion" turned on it simply fades out.
type Phase = "intro" | "peek" | "open";
type Size = { w: number; h: number };

const FRAME = "rgba(241, 236, 229, 0.92)"; // warm off-white profile (the site's sand colour)
const LOGO_H = 64; // matches md:h-16; close enough on phones (h-14) for spacing
const SILL = 7;

export default function Loader() {
  const [done, setDone] = useState(false);
  const [phase, setPhase] = useState<Phase>("intro");
  const [peek, setPeek] = useState<Size>({ w: 0, h: 0 });
  const [screen, setScreen] = useState<Size>({ w: 0, h: 0 });
  const reduce = useReducedMotion();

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

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.style.overflow = "hidden";
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms));
    let cancelled = false;

    // A landscape window sized to the screen: wider on phones, capped on large screens.
    later(() => {
      const vw = window.innerWidth;
      const w = Math.round(vw < 768 ? vw * 0.66 : Math.min(vw * 0.32, 460));
      setPeek({ w, h: Math.round(w * 0.64) });
      setPhase("peek");
    }, PEEK_AT_MS);

    const minTime = new Promise<void>((resolve) => later(resolve, MIN_DURATION_MS));
    const pageLoaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });
    const loadedOrTimeout = Promise.race([pageLoaded, new Promise<void>((resolve) => later(resolve, MAX_WAIT_MS))]);

    // Open after the minimum time and the page load (or the cap), plus a short beat so the
    // browser has finished its post-load work. Then always remove the loader on a timer.
    Promise.all([minTime, loadedOrTimeout])
      .then(() => new Promise<void>((resolve) => later(resolve, 120)))
      .then(() => {
        if (cancelled) return;
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {}
        setScreen({ w: window.innerWidth, h: window.innerHeight });
        setPhase("open");
        later(() => {
          document.body.style.overflow = "";
          setDone(true);
        }, reducedMotion ? 550 : OPEN_MS + 150);
      });

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, []);

  if (done) return null;

  const open = phase === "open" && !reduce;
  const peeking = phase === "peek" && !reduce;

  // How far each panel's inner edge sits from the centre. Negative = panels overlap (closed).
  const halfW = open ? screen.w / 2 + 2 : peeking ? peek.w / 2 : -1;
  const halfH = open ? screen.h / 2 + 2 : peeking ? peek.h / 2 : -1;

  // Peek: top/bottom jump to the window height (hidden behind the still-closed side panels), then
  // the side panels slide apart, so the glass "opens" from the middle. Open: all four slide away.
  const capTransition = open ? `transform ${OPEN_MS}ms ${EASE_REVEAL}` : "none";
  const sideTransition = open ? `transform ${OPEN_MS}ms ${EASE_REVEAL}` : peeking ? `transform 800ms ${EASE_OUT} 300ms` : "none";
  const panel = "absolute inset-0 bg-ink will-change-transform";

  const logoY = phase === "intro" || reduce ? -LOGO_H / 2 : -(peek.h / 2 + 36 + LOGO_H) - (open ? 24 : 0);

  return (
    // `site-loader` lets globals.css hide us instantly for repeat visits. Blocks clicks (even
    // through the window) until the page is revealed.
    <div
      className="site-loader fixed inset-0 z-50 overflow-hidden"
      style={{ opacity: reduce && phase === "open" ? 0 : 1, transition: "opacity 500ms ease" }}
    >
      {/* The wall: each outer layer parks a panel's edge at the screen centre; the inner layer
          moves it out by halfW / halfH. */}
      <div className="absolute inset-0 -translate-y-1/2">
        <div className={panel} style={{ transform: `translate3d(0, ${-halfH}px, 0)`, transition: capTransition }} />
      </div>
      <div className="absolute inset-0 translate-y-1/2">
        <div className={panel} style={{ transform: `translate3d(0, ${halfH}px, 0)`, transition: capTransition }} />
      </div>
      <div className="absolute inset-0 -translate-x-1/2">
        <div className={panel} style={{ transform: `translate3d(${-halfW}px, 0, 0)`, transition: sideTransition }} />
      </div>
      <div className="absolute inset-0 translate-x-1/2">
        <div className={panel} style={{ transform: `translate3d(${halfW}px, 0, 0)`, transition: sideTransition }} />
      </div>

      {/* The window frame, sitting in the opening. Outer layer: leaves forward on open.
          Inner layer: fades in on arrival. */}
      {!reduce && peek.w > 0 && (
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 will-change-transform"
          style={{
            width: peek.w,
            height: peek.h,
            marginLeft: -peek.w / 2,
            marginTop: -peek.h / 2,
            opacity: open ? 0 : 1,
            transform: open ? "scale(1.08)" : "none",
            transition: `opacity 600ms ${EASE_OUT}, transform 900ms ${EASE_OUT}`,
          }}
        >
          <div className="absolute inset-0 animate-loader-frame">
            {/* Depth of the wall: soft shading inside the frame, strongest at the head. */}
            <div className="absolute inset-0 shadow-[inset_0_18px_26px_-14px_rgba(0,0,0,0.6),inset_10px_0_18px_-14px_rgba(0,0,0,0.4),inset_-10px_0_18px_-14px_rgba(0,0,0,0.4)]" />

            {/* A glint of light crossing the glass, once. */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute inset-y-0 w-[60%] animate-loader-glint bg-[linear-gradient(105deg,transparent_20%,rgba(255,255,255,0.16)_50%,transparent_80%)]" />
            </div>

            {/* Slim outer frame. */}
            <div className="absolute inset-0" style={{ border: `5px solid ${FRAME}` }} />

            {/* Off-centre mullion: a large fixed pane and a narrower opening pane, with a handle. */}
            <div className="absolute inset-y-0 w-[3px]" style={{ left: "64%", background: FRAME }} />
            <div className="absolute w-[2px] rounded-full" style={{ left: "calc(64% + 9px)", top: "46%", height: 18, background: FRAME }} />

            {/* Sill: a thin ledge, a little wider than the frame. */}
            <div className="absolute -left-3 -right-3" style={{ bottom: -SILL, height: SILL, background: FRAME }} />
          </div>
        </div>
      )}

      {/* Logo: centred at first, then rises above the window, and leaves as it opens. */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 will-change-transform"
        style={{
          transform: `translate3d(0, ${logoY}px, 0)`,
          opacity: open ? 0 : 1,
          transition: `transform 750ms ${EASE_OUT}, opacity 500ms ${EASE_OUT}`,
        }}
      >
        <div className="animate-loader-in">
          <Image src="/brand/logo-white.png" alt="Atelier X Architects" width={900} height={280} priority sizes="220px" className="h-14 w-auto md:h-16" />
        </div>
      </div>

      {/* A quiet line under the sill. */}
      {!reduce && peek.w > 0 && (
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2"
          style={{ transform: `translate3d(0, ${peek.h / 2 + SILL + 30}px, 0)`, opacity: open ? 0 : 1, transition: `opacity 300ms ${EASE_OUT}` }}
        >
          <p className="animate-loader-tagline whitespace-nowrap text-[0.6rem] font-light uppercase tracking-[0.4em] text-sand/50 md:text-[0.65rem]">
            Architecture &middot; Interiors
          </p>
        </div>
      )}
    </div>
  );
}
