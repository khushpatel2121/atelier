"use client";

import { useState } from "react";
import CategoryTabs from "@/components/CategoryTabs";
import ProjectTile from "@/components/ProjectTile";
import type { Project } from "@/sanity/types";

// The Projects page: a heading, type filters and a grid of photo cards.
export default function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [category, setCategory] = useState("All");
  const list = category === "All" ? projects : projects.filter((p) => p.category === category);

  return (
    // Rounded bottom + z-10 so the footer tucks underneath.
    <section className="relative z-10 rounded-b-[2.5rem] bg-sand pb-24 md:rounded-b-[3.5rem] md:pb-36">
      <div className="wrap pt-24 md:pt-32">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:mb-10">
          <div>
            <h1 className="text-sm font-normal uppercase tracking-[0.2em] md:text-base md:tracking-[0.3em]">Projects</h1>
            <p className="mt-3 text-2xl font-light md:text-4xl">Selected work</p>
          </div>
          <CategoryTabs categories={categories} value={category} onChange={setCategory} />
        </div>

        <div key={category} className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-8 md:gap-y-14">
          {list.map((project, i) => (
            <ProjectTile key={project.slug} project={project} index={i} aspect="aspect-[4/3]" eager={i < 6} />
          ))}
        </div>
      </div>
    </section>
  );
}
