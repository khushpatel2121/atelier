"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { EASE_OUT } from "@/lib/motion";
import type { Project } from "@/data/projects";

// Plain card: photo, title, one line of detail. The photo takes whatever height the grid
// gives it (flex-1), so a whole set of cards can be sized to fit the screen.
export default function ProjectTile({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 1.1, ease: EASE_OUT, delay: (index % 3) * 0.08 }}
      className="min-h-0"
    >
      <Link ref={ref} href={`/projects/${project.slug}`} data-cursor="View" className="group flex h-full min-h-0 flex-col">
        <div className="relative min-h-0 flex-1 overflow-hidden bg-ink/5">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 768px) 33vw, 50vw"
            className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        </div>
        <div className="mt-3 flex items-baseline justify-between gap-3 md:mt-4">
          <h3 className="truncate text-sm font-normal md:text-base">{project.title}</h3>
          <span className="shrink-0 text-[0.65rem] font-light tracking-[0.15em] text-ink/50 md:text-xs">{project.year}</span>
        </div>
        <p className="mt-1 truncate text-[0.6rem] font-light uppercase tracking-[0.2em] text-ink/55 md:text-[0.65rem]">
          {project.category} · {project.location}
        </p>
      </Link>
    </motion.div>
  );
}
