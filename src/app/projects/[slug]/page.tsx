import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectGallery from "@/components/ProjectGallery";
import Reveal from "@/components/ui/Reveal";
import { getProject, projects } from "@/data/projects";

// One static page per project, built ahead of time from the data file.
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} · Atelier X Architects`,
    description: project.about ?? `${project.title}, a ${project.category.toLowerCase()} project by Atelier X Architects.`,
    openGraph: { images: [project.cover] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.findIndex((p) => p.slug === slug);
  const next = projects[(i + 1) % projects.length];
  const facts = [
    ["Type", project.category],
    ["Location", project.location],
    ["Year", project.year],
  ].filter(([, v]) => v) as [string, string][];

  return (
    <main className="relative z-10 rounded-b-[2.5rem] bg-sand pb-24 md:rounded-b-[3.5rem] md:pb-36">
      {/* Short header: the photographs do the talking. */}
      <header className="wrap pb-6 pt-24 md:pb-10 md:pt-32">
        <Reveal y={12}>
          <Link href="/projects" className="text-xs font-light uppercase tracking-[0.25em] text-ink/60 transition-colors hover:text-ink">
            ‹ All projects
          </Link>
        </Reveal>
        <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <Reveal delay={0.08}>
            <h1 className="text-3xl font-light leading-[1.05] md:text-6xl">{project.title}</h1>
          </Reveal>
          <Reveal delay={0.16}>
            <dl className="flex flex-wrap gap-x-10 gap-y-2 text-sm">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[0.65rem] font-light uppercase tracking-[0.25em] text-ink/50">{k}</dt>
                  <dd className="mt-1">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        {project.about && <p className="mt-8 max-w-2xl text-sm font-light leading-7 text-ink/75 md:text-base">{project.about}</p>}
      </header>

      <div className="wrap">
        <ProjectGallery images={project.images} title={project.title} />
      </div>

      {/* Next project */}
      <div className="wrap mt-20 md:mt-32">
        <Link href={`/projects/${next.slug}`} data-cursor="View" className="group flex items-center justify-between gap-6 border-t border-line pt-8 md:pt-10">
          <div className="min-w-0">
            <p className="text-xs font-light uppercase tracking-[0.25em] text-ink/60">Next project</p>
            <p className="mt-3 truncate text-3xl font-light transition-transform duration-700 ease-out group-hover:translate-x-2 md:text-6xl">{next.title}</p>
          </div>
          <div className="relative hidden aspect-[3/2] w-56 shrink-0 overflow-hidden bg-ink/5 sm:block md:w-80">
            <Image src={next.cover} alt="" fill sizes="320px" className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]" />
          </div>
        </Link>
      </div>
    </main>
  );
}
