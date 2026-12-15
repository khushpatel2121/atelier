import ArrowUpRight from "@/components/ui/ArrowUpRight";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Block from "@/components/ui/Block";
import { getProject } from "@/data/projects";
import { papers, press } from "@/data/publications";

export const metadata: Metadata = {
  title: "Media & Research · Atelier X Architects",
  description: "Press features, awards and published research by Atelier X Architects.",
};

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function MediaResearchPage() {
  return (
    <main className="relative z-10 rounded-b-[2.5rem] bg-sand pb-24 md:rounded-b-[3.5rem] md:pb-36">
      <PageHeader
        number="01"
        label="Media and research"
        title="In the press, and on paper."
        intro="Where our work has been published, and the research behind how we design. Every item opens on the publisher's site."
      />

      <Block number="01" label="Media" title="Published works">
        <ul className="border-t border-line">
          {press.map((p) => (
            <li key={p.href} className="border-b border-line">
              <a
                href={p.href}
                {...ext}
                data-preview-title={p.title}
                data-preview-source={p.publication}
                data-preview-image={p.project ? getProject(p.project)?.cover : undefined}
                className="group grid gap-1 py-5 transition-colors sm:grid-cols-[13rem_1fr_auto] sm:items-baseline sm:gap-8"
              >
                <span className="text-xs font-light uppercase tracking-[0.2em] text-ink/55">{p.publication}</span>
                <span className="text-base font-light leading-snug transition-transform duration-500 group-hover:translate-x-1 md:text-lg">
                  {p.title}
                </span>
                <span aria-hidden className="hidden text-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:block"><ArrowUpRight /></span>
              </a>
              {p.project && (
                <Link href={`/projects/${p.project}`} className="-mt-2 mb-4 inline-block text-xs font-light uppercase tracking-[0.2em] text-ink/50 transition-colors hover:text-ink sm:ml-[15rem]">
                  View the project ›
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Block>

      <Block number="02" label="Research" title="Papers and publications">
        <ul className="border-t border-line">
          {papers.map((p) => (
            <li key={p.href} className="grid gap-3 border-b border-line py-7 sm:grid-cols-[1fr_auto] sm:gap-8">
              <div>
                <p className="text-[11px] font-light uppercase tracking-[0.3em] text-ink/50">{p.kind}</p>
                <h3 className="mt-2 text-xl font-light md:text-2xl">{p.title}</h3>
                {p.byline && <p className="mt-2 text-sm md:text-base">{p.byline}</p>}
                <p className="mt-1 text-sm font-light leading-6 text-ink/60">
                  {p.venue}
                  {p.year && `, ${p.year}`}
                </p>
              </div>
              <a
                href={p.href}
                {...ext}
                data-preview-title={p.title}
                data-preview-source={p.kind}
                className="self-start border-b border-ink pb-1 text-xs font-light uppercase tracking-[0.25em] transition-opacity hover:opacity-60">
                {p.cta} <ArrowUpRight className="ml-1" />
              </a>
            </li>
          ))}
        </ul>
      </Block>
    </main>
  );
}
