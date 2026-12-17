"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { m, useInView } from "motion/react";
import { EASE_OUT } from "@/lib/motion";
import type { Project } from "@/sanity/types";

// Plain card: photo, title, one quiet line. By default the photo takes whatever height the grid
// gives it (so a set of cards can be sized to fit a screen); pass `aspect` for a fixed shape.
export default function ProjectTile({ project, index, aspect, eager }: { project: Project; index: number; aspect?: string; eager?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const inView = useInView(ref, { once: true });
  const detail = [project.category, project.location, project.year].filter(Boolean).join(" · ");

  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 1.1, ease: EASE_OUT, delay: (index % 3) * 0.08 }}
      className="min-h-0"
    >
      <Link ref={ref} href={`/projects/${project.slug}`} data-cursor="View" className="group flex h-full min-h-0 flex-col">
        <div className={`relative overflow-hidden bg-ink/5 ${aspect ?? "min-h-0 flex-1"}`}>
          <Image
            src={project.cover.src}
            alt={project.cover.alt ?? project.title}
            fill
            sizes="(min-width: 768px) 33vw, 50vw"
            loading={eager ? "eager" : "lazy"}
            style={{ objectPosition: project.cover.position }}
            className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        </div>
        <h3 className="mt-3 truncate text-sm font-normal md:mt-4 md:text-base">{project.title}</h3>
        <p className="mt-1 truncate text-[0.6rem] font-light uppercase tracking-[0.2em] text-ink/55 md:text-[0.65rem]">{detail}</p>
      </Link>
    </m.div>
  );
}
