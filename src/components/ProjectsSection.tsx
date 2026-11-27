"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { EASE_WIPE } from "@/lib/motion";
import { projects, type Project, type ProjectShape } from "@/data/projects";

// Each shape is just a different border-radius + proportion on the image frame.
const shapeClasses: Record<ProjectShape, string> = {
  arch: "aspect-[3/4] rounded-t-[999px]", // doorway arch
  rect: "aspect-[4/5]", // sharp rectangle
  oval: "aspect-[3/4] rounded-[999px]", // tall oval / capsule
};

// Stagger the columns vertically so the grid reads as a collage, not a table.
const offsets = ["md:mt-0", "md:mt-24", "md:mt-10"];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);

  // Parallax: as the card scrolls through the viewport, the image drifts up/down inside its frame.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  // Watch the whole (unclipped) card, not the clipped frame: a frame clipped to zero
  // area can be treated as invisible, so its own whileInView may never fire.
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });

  return (
    <Link
      ref={ref}
      href={`/projects/${project.slug}`}
      data-cursor="View"
      className={`group relative block ${offsets[index % 3]}`}
    >
      {/* Big index number: in normal flow above the image, so the image can never cover it. */}
      <span
        aria-hidden
        className="block select-none pb-3 font-serif text-7xl font-light leading-none text-ink/15 transition-transform duration-700 group-hover:-translate-y-2 md:text-8xl"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Frame: reveals upward when the card scrolls into view. */}
      <motion.div
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: inView ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
        transition={{ duration: 1.3, ease: EASE_WIPE, delay: (index % 3) * 0.12 }}
        className="relative z-10 mt-[3px]"
      >
        <div className={`relative w-full overflow-hidden bg-ink/5 ${shapeClasses[project.shape]}`}>
          <motion.div style={{ y }} className="absolute inset-[-10%] transition-transform duration-[1200ms] ease-out group-hover:scale-105">
            <Image
              src={project.image}
              alt={project.title}
              fill
              loading="eager"
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover"
            />
          </motion.div>
          {/* Soft darkening on hover so the cursor bubble reads clearly. */}
          <div className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/15" />
        </div>
      </motion.div>

      {/* Caption */}
      <div className="relative z-10 mt-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-2xl tracking-wide md:text-3xl">{project.title}</h3>
          <span
            aria-hidden
            className="translate-x-[-6px] text-xl opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
          >
            ↗
          </span>
        </div>
        {/* Line that draws left to right on hover. */}
        <div className="mt-3 h-px w-full bg-ink/15">
          <div className="h-full w-0 bg-ink transition-[width] duration-700 ease-out group-hover:w-full" />
        </div>
        <p className="mt-3 text-xs font-light uppercase tracking-[0.25em] text-ink/60">
          {project.category} · {project.location} · {project.year}
        </p>
      </div>
    </Link>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 rounded-b-[2.5rem] bg-sand pb-24 md:rounded-b-[3.5rem] md:pb-36">
      <div className="wrap pt-8 md:pt-12">
        <Reveal className="mb-16 flex items-end justify-between gap-6 md:mb-24">
          <div>
            <SectionLabel number="03">Work</SectionLabel>
            <h2 className="font-serif text-2xl uppercase tracking-[0.4em]">Selected Projects</h2>
          </div>
          <span className="font-serif text-lg tracking-widest text-ink/50">
            ({String(projects.length).padStart(2, "0")})
          </span>
        </Reveal>

        <div className="grid gap-x-10 gap-y-20 md:grid-cols-3 md:gap-y-28">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
