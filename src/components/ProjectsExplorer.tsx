"use client";

import { useState } from "react";
import CategoryTabs from "@/components/CategoryTabs";
import ProjectTile from "@/components/ProjectTile";
import { projects } from "@/data/projects";

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

// The Projects page: a heading, type filters and one screen of plain cards (h-svh).
export default function ProjectsExplorer() {
  const [category, setCategory] = useState("All");
  const list = category === "All" ? projects : projects.filter((p) => p.category === category);

  return (
    // The top padding clears the navbar; the bottom padding clears the footer, which tucks
    // 2.5rem / 3.5rem under this rounded section.
    <section className="relative z-10 flex h-svh flex-col rounded-b-[2.5rem] bg-sand md:rounded-b-[3.5rem]">
      <div className="wrap flex min-h-0 flex-1 flex-col pb-16 pt-28 md:pb-20 md:pt-32">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 md:mb-8">
          <h1 className="text-sm font-normal uppercase tracking-[0.2em] md:text-base md:tracking-[0.3em]">Projects</h1>
          <CategoryTabs categories={categories} value={category} onChange={setCategory} />
        </div>

        {/* 2 columns on phones, 3 on desktop; rows split the remaining height equally. */}
        <div
          key={category}
          style={{ "--rm": Math.ceil(list.length / 2), "--rd": Math.ceil(list.length / 3) } as React.CSSProperties}
          className="grid min-h-0 flex-1 grid-cols-2 grid-rows-[repeat(var(--rm),minmax(0,1fr))] gap-4 md:grid-cols-3 md:grid-rows-[repeat(var(--rd),minmax(0,1fr))] md:gap-8"
        >
          {list.map((project, i) => (
            <ProjectTile key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
