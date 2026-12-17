import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ProjectGallery from "@/components/ProjectGallery";
import Reveal from "@/components/ui/Reveal";
import { getProject, getProjects, smallImage } from "@/sanity/content";

// One static page per project, built ahead of time from Sanity. Projects added later are
// rendered on their first visit.
export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} · Atelier X Architects`,
    description: project.about ?? `${project.title}, a ${project.category.toLowerCase()} project by Atelier X Architects.`,
    openGraph: { images: [smallImage(project.cover.src, 1200)] },
  };
}

// The slug is read inside <Suspense> (Next 16 Cache Components rule): pages listed by
// generateStaticParams are still fully prerendered, and a project added or re-published later
// gets a sand-coloured placeholder for a moment on its first visit, then is cached.
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<main aria-busy className="relative z-10 min-h-svh rounded-b-[2.5rem] bg-sand md:rounded-b-[3.5rem]" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const [project, projects] = await Promise.all([getProject(slug), getProjects()]);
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
      <header className="wrap pb-8 pt-24 md:pb-12 md:pt-32">
        <Reveal y={12}>
          <Link href="/projects" className="text-xs font-light uppercase tracking-[0.25em] text-ink/60 transition-colors hover:text-ink">
            ‹ All projects
          </Link>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-4 text-3xl font-light leading-[1.05] md:text-6xl">{project.title}</h1>
        </Reveal>

        {/* About the project: one compact strip under the title. Type, location and year on the
            left, a short description on the right (stacked on phones). Empty fields are skipped. */}
        <Reveal delay={0.16}>
          <section aria-label={`About ${project.title}`} className="mt-6 grid gap-5 border-t border-line pt-5 md:mt-8 md:grid-cols-12 md:gap-10 md:pt-6">
            <dl className="flex flex-wrap content-start gap-x-10 gap-y-3 text-sm md:col-span-5">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[0.65rem] font-light uppercase tracking-[0.25em] text-ink/50">{k}</dt>
                  <dd className="mt-1">{v}</dd>
                </div>
              ))}
            </dl>
            {project.about && (
              <p className="max-w-xl text-sm font-light leading-6 text-ink/75 md:col-span-7 md:leading-7">{project.about}</p>
            )}
          </section>
        </Reveal>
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
            <Image src={next.cover.src} alt="" fill sizes="320px" style={{ objectPosition: next.cover.position }} className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]" />
          </div>
        </Link>
      </div>
    </main>
  );
}
