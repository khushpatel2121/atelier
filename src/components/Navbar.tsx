"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, type Variants } from "motion/react";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About Us" },
  { href: "/media-research", label: "Media & Research" },
  { href: "/contact", label: "Contact" },
];

// Variants: named animation states. The parent <nav> sets the state ("closed"/"open")
// and its children automatically follow, with staggering handled by the library.
const navVariants: Variants = {
  closed: {
    opacity: 0,
    transition: { when: "afterChildren", duration: 0.2, staggerChildren: 0.04, staggerDirection: 1 },
  },
  open: {
    opacity: 1,
    transition: { duration: 0.2, staggerChildren: 0.07, staggerDirection: -1, delayChildren: 0.05 },
  },
};

// Each link travels from the far right (by the hamburger) into its centered spot.
const linkVariants: Variants = {
  closed: { x: "45vw", opacity: 0, transition: { duration: 0.6, ease: [0.65, 0, 0.35, 1] } },
  open: { x: 0, opacity: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

// The home page sits on a photo (white text); every other page sits on sand (dark text).
// Reading the URL must happen inside <Suspense> (Next 16 Cache Components rule). The fallback is
// the dark version, which is what every page except the home page uses; for pages built ahead of
// time the real path is known, so the fallback is never seen there.
export default function Navbar() {
  return (
    <Suspense fallback={<NavbarView dark />}>
      <NavbarForPath />
    </Suspense>
  );
}

function NavbarForPath() {
  return <NavbarView dark={usePathname() !== "/"} />;
}

function NavbarView({ dark }: { dark: boolean }) {
  // useState remembers whether the menu is open. Changing it re-renders the component.
  const [open, setOpen] = useState(false);

  // Escape closes the menu (keyboard users, and some Android back gestures).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`absolute inset-x-0 top-0 z-30 overflow-x-clip ${dark ? "text-ink" : "text-white"}`}>
      <div className="wrap relative flex items-center justify-between py-6 md:py-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label="Atelier X Architects, home"
        >
          <Image
            src={dark ? "/brand/logo.png" : "/brand/logo-white.png"}
            alt="Atelier X Architects"
            width={900}
            height={280}
            priority
            sizes="(min-width: 768px) 180px, 140px"
            className="h-11 w-auto md:h-14"
          />
        </Link>

        {/*
          AnimatePresence keeps <nav> mounted until its exit animation has finished,
          which is what makes the close animation smooth.
        */}
        <AnimatePresence>
          {open && (
            <m.nav
              aria-label="Main"
              variants={navVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className={`absolute inset-x-0 top-full flex flex-col items-center gap-0 py-4 backdrop-blur-md md:hidden ${dark ? "bg-sand/90" : "bg-black/55"}`}
            >
              {links.map((link) => (
                <m.span key={link.href} variants={linkVariants}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-sm font-light uppercase tracking-[0.25em] opacity-90 transition-opacity hover:opacity-100"
                  >
                    {link.label}
                  </Link>
                </m.span>
              ))}
            </m.nav>
          )}
        </AnimatePresence>

        {/* Desktop: links are always visible, no hamburger. */}
        <nav aria-label="Main" className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-light uppercase tracking-[0.25em] opacity-80 transition-opacity hover:opacity-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="relative z-10 -mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[7px] md:hidden"
        >
          <span
            className={`h-px w-7 ${dark ? "bg-ink" : "bg-white"} transition-transform duration-300 ${open ? "translate-y-[4px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-7 ${dark ? "bg-ink" : "bg-white"} transition-transform duration-300 ${open ? "-translate-y-[4px] -rotate-45" : ""}`}
          />
        </button>
      </div>
    </header>
  );
}
