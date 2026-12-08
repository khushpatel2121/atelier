"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, type Variants } from "motion/react";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About Us" },
  { href: "/media", label: "Media" },
  { href: "/research", label: "Research" },
  { href: "/testimonials", label: "Testimonials" },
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

export default function Navbar() {
  // useState remembers whether the menu is open. Changing it re-renders the component.
  const [open, setOpen] = useState(false);

  // The home page sits on a photo (white text); every other page sits on sand (dark text).
  const dark = usePathname() !== "/";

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
            className="h-11 w-auto md:h-14"
          />
        </Link>

        {/*
          AnimatePresence keeps <nav> mounted until its exit animation has finished,
          which is what makes the close animation smooth.
        */}
        <AnimatePresence>
          {open && (
            <motion.nav
              aria-label="Main"
              variants={navVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className={`absolute inset-x-0 top-full flex flex-col items-center gap-0 py-4 backdrop-blur-md ${dark ? "bg-sand/90" : "bg-black/55"} md:inset-x-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:flex-row md:gap-9 md:!bg-transparent md:py-0 md:backdrop-blur-none`}
            >
              {links.map((link) => (
                <motion.span key={link.href} variants={linkVariants}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-sm font-light uppercase tracking-[0.25em] opacity-90 transition-opacity hover:opacity-100 md:py-0 md:opacity-80"
                  >
                    {link.label}
                  </Link>
                </motion.span>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="relative z-10 -mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[7px] md:mr-0 md:h-8 md:w-8"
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
