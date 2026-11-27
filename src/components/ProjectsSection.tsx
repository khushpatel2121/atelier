"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useScroll, useSpring, useTransform } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { EASE_OUT } from "@/lib/motion";
import { projects, type Project } from "@/data/projects";

// Every card uses the same sharp 4:5 rectangle.
const FRAME = "aspect-[4/5]";

// Stagger the columns vertically so the grid reads as a collage, not a table.
const offsets = ["md:mt-0", "md:mt-24", "md:mt-10"];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);

  // Parallax: as the card scrolls through the viewport, the image drifts a few pixels inside
  // its frame. The spring smooths out scroll jitter so the drift feels like it glides.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rawY = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const y = useSpring(rawY, { stiffness: 70, damping: 22, mass: 0.6 });

  // Fire the entrance once the card is comfortably inside the viewport.
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const delay = (index % 3) * 0.1;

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
        className="block select-none pb-3 font-serif text-7xl font-light leading-none text-ink/15 transition-transform duration-1000 ease-out group-hover:-translate-y-1 md:text-8xl"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Frame: fades in while rising a few pixels, then the photo settles from a slight zoom. */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        transition={{ duration: 1.4, ease: EASE_OUT, delay }}
        className="relative z-10 mt-[3px]"
      >
        <div className={`relative w-full overflow-hidden bg-ink/5 ${FRAME}`}>
          <motion.div style={{ y }} className="absolute inset-[-6%]">
            <motion.div
              initial={{ scale: 1.08 }}
              animate={{ scale: inView ? 1 : 1.08 }}
              transition={{ duration: 2, ease: EASE_OUT, delay }}
              className="absolute inset-0"
            >
              {/* Hover: a barely-there zoom, slow in and slow out. */}
              <div className="absolute inset-0 transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  loading="eager"
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
          {/* Soft darkening on hover so the cursor bubble reads clearly. */}
          <div className="absolute inset-0 bg-ink/0 transition-colors duration-1000 group-hover:bg-ink/10" />
        </div>
      </motion.div>

      {/* Caption */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: inView ? 1 : 0 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: delay + 0.35 }}
        className="relative z-10 mt-6"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-2xl tracking-wide md:text-3xl">{project.title}</h3>
          <span
            aria-hidden
            className="translate-x-[-6px] text-xl opacity-0 transition-all duration-700 ease-out group-hover:translate-x-0 group-hover:opacity-100"
          >
            ↗
          </span>
        </div>
        {/* Line that draws left to right on hover. */}
        <div className="mt-3 h-px w-full bg-ink/15">
          <div className="h-full w-0 bg-ink transition-[width] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full" />
        </div>
        <p className="mt-3 text-xs font-light uppercase tracking-[0.25em] text-ink/60">
          {project.category} · {project.location} · {project.year}
        </p>
      </motion.div>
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
            <h2 className="font-serif text-2xl uppercase tracking-[0.3em] md:tracking-[0.4em]">Selected Projects</h2>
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
