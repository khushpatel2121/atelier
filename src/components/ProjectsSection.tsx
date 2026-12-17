import ArrowUpRight from "@/components/ui/ArrowUpRight";
import Link from "next/link";
import ProjectTile from "@/components/ProjectTile";
import { getFeaturedProjects } from "@/sanity/content";

// Plain card grid that fills exactly one screen (h-svh): the photos share whatever height
// is left after the heading, in 2 columns on phones and 3 on desktop.
// Which projects appear, and in what order, is set on the Home page document in Sanity.
export default async function ProjectsSection() {
  const projects = await getFeaturedProjects();
  if (projects.length === 0) return null;
  const rows = { "--rm": Math.ceil(projects.length / 2), "--rd": Math.ceil(projects.length / 3) } as React.CSSProperties;

  return (
    <section
      id="projects"
      className="relative z-10 flex h-svh flex-col bg-sand"
    >
      <div className="wrap flex min-h-0 flex-1 flex-col pb-6 pt-8 md:pb-10 md:pt-10">
        <div className="mb-5 flex items-end justify-between gap-6 md:mb-8">
          <h2 className="text-sm font-normal uppercase tracking-[0.2em] md:text-base md:tracking-[0.3em]">
            Selected Projects
          </h2>
          <Link
            href="/projects"
            className="py-2 text-[0.65rem] font-light uppercase tracking-[0.25em] text-ink/60 transition-colors hover:text-ink md:py-0 md:text-xs"
          >
            View all <ArrowUpRight className="ml-1" />
          </Link>
        </div>

        <div
          style={rows}
          className="grid min-h-0 flex-1 grid-cols-2 grid-rows-[repeat(var(--rm),minmax(0,1fr))] gap-4 md:grid-cols-3 md:grid-rows-[repeat(var(--rd),minmax(0,1fr))] md:gap-8"
        >
          {projects.map((project, i) => (
            <ProjectTile key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
