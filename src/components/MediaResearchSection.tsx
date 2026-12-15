import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { getProject } from "@/data/projects";
import { papers, press } from "@/data/publications";

// A short teaser for the Media & Research page: a few headlines, then a link to the rest.
export default function MediaResearchSection() {
  const publications = [...new Set(press.map((p) => p.publication))];
  return (
    <section id="media-research" className="relative z-10 bg-sand py-12 md:py-24">
      <div className="wrap grid gap-8 border-t border-line pt-10 md:grid-cols-12 md:gap-12 md:pt-14">
        <Reveal className="md:col-span-4">
          <h2 className="text-sm font-normal uppercase tracking-[0.2em] md:text-base md:tracking-[0.3em]">Media &amp; Research</h2>
          <p className="mt-3 text-2xl font-light md:text-4xl">As featured in</p>
          <p className="mt-4 max-w-xs text-sm font-light leading-6 text-ink/70">
            {publications.slice(0, 3).join(", ")} and more, plus {papers.length} published research papers.
          </p>
          <Link href="/media-research" className="mt-6 inline-block border-b border-ink pb-1 text-xs font-light uppercase tracking-[0.25em] transition-opacity hover:opacity-60">
            View all
          </Link>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-8">
          <ul className="border-t border-line">
            {press.slice(0, 4).map((p) => (
              <li key={p.href} className="border-b border-line">
                <a href={p.href} target="_blank" rel="noopener noreferrer" data-preview-title={p.title} data-preview-source={p.publication} data-preview-image={p.project ? getProject(p.project)?.cover : undefined} className="group grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:items-baseline sm:gap-8">
                  <span className="text-xs font-light uppercase tracking-[0.2em] text-ink/55">{p.publication}</span>
                  <span className="text-sm font-light leading-snug transition-transform duration-500 group-hover:translate-x-1 md:text-base">{p.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
