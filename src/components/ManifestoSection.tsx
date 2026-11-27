"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import SectionLabel from "@/components/ui/SectionLabel";

const STATEMENT =
  "Buildings should not shout. We draw less and make more, so that every wall, window and shadow earns its place and outlives us.";

// Each word brightens from faint to solid as the scroll position reaches it.
function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  );
}

export default function ManifestoSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const words = STATEMENT.split(" ");

  return (
    <section ref={ref} id="philosophy" className="relative bg-sand py-16 md:py-40">
      <div className="wrap grid gap-10 md:grid-cols-4 md:gap-0">
        <div>
          <SectionLabel number="02">Philosophy</SectionLabel>
        </div>
        <p className="font-serif text-3xl leading-[1.25] md:col-span-3 md:pl-0 md:text-5xl lg:text-6xl">
          {words.map((w, i) => (
            <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))}
        </p>
      </div>
    </section>
  );
}
