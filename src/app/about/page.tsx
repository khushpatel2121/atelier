import LazyVideo from "@/components/LazyVideo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Block from "@/components/ui/Block";
import { getProjects } from "@/sanity/content";

export const metadata: Metadata = {
  title: "About Us · Atelier X Architects",
  description: "Atelier X is an architecture and interiors studio shaped by light, material and restraint.",
};

// PLACEHOLDER CONTENT: replace the founder's name, role and bio, and refine the principles and process.
const founder = {
  name: "Founder name",
  role: "Founder and principal architect",
  bio: "Placeholder bio. A few sentences about the founder's background, training and the thinking that shapes the studio's work.",
};

const principles = [
  { title: "Listen first", text: "Every project begins with the site, the climate and the people who will live there, before a single line is drawn." },
  { title: "Draw less, make more", text: "We remove until only what matters is left: fewer materials, fewer gestures, better detail." },
  { title: "Build to last", text: "Honest materials that age well, in buildings that are loved enough to be looked after." },
];

const process = [
  { step: "Listen", text: "We visit the site and learn how you live and work." },
  { step: "Sketch", text: "Early ideas and options, drawn quickly and discussed openly." },
  { step: "Develop", text: "The chosen idea becomes plans, sections, materials and a budget." },
  { step: "Detail", text: "Every junction and finish is drawn so nothing is left to chance." },
  { step: "Build", text: "We stay on site until the work matches the drawings." },
];

export default async function AboutPage() {
  // Real numbers, counted from the projects in Sanity.
  const projects = await getProjects();
  const count = (c: string) => projects.filter((p) => p.category === c).length;
  const stats = [
    { value: projects.length, label: "Projects shown" },
    { value: count("Residential"), label: "Residential" },
    { value: count("Corporate"), label: "Corporate" },
    { value: count("Retail"), label: "Retail" },
  ];

  return (
    <main className="relative z-10 rounded-b-[2.5rem] bg-sand pb-24 md:rounded-b-[3.5rem] md:pb-36">
      <PageHeader
        number="01"
        label="About us"
        title="Quiet buildings, made with care."
        intro="Atelier X is an architecture and interiors studio shaped by light, material and restraint."
      />

      <Block number="01" label="Studio" title="Who we are">
        <div className="space-y-4 text-sm font-light leading-7 text-ink/80 md:text-base md:leading-8">
          <p>
            We design homes, workplaces and retail spaces that feel calm, considered and enduring. Every project begins
            with listening: to the site, to the people who will use it, and to the quiet details that make a place feel
            right.
          </p>
          <p>
            From the first sketch to the final fixture we work as one team, keeping design and construction close so
            nothing is lost between the drawing and the wall.
          </p>
        </div>
        <div className="isolate mt-8 flex justify-start bg-sand">
          <LazyVideo src="/brand/about.mp4" poster="/brand/about-poster.jpg" ratio="720 / 804" label="Animated architectural massing diagram" className="block h-auto w-full max-w-md brightness-[1.02] mix-blend-multiply" />
        </div>
      </Block>

      <Block number="02" label="Founder" title="Meet the founder">
        <div className="grid items-start gap-8 sm:grid-cols-[14rem_1fr] md:gap-10">
          <div className="relative aspect-[4/5] w-full max-w-[14rem] overflow-hidden bg-ink/5 sm:max-w-none">
            <Image src="/about/founder.jpg" alt={founder.name} fill sizes="224px" className="object-cover" />
          </div>
          <div>
            <p className="text-xl font-normal md:text-2xl">{founder.name}</p>
            <p className="mt-1 text-xs font-light uppercase tracking-[0.2em] text-ink/55">{founder.role}</p>
            <p className="mt-6 max-w-md text-sm font-light leading-7 text-ink/75 md:text-base">{founder.bio}</p>
          </div>
        </div>
      </Block>

      <Block number="03" label="Approach" title="How we work">
        <ul className="border-t border-line">
          {principles.map((p) => (
            <li key={p.title} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[13rem_1fr] sm:gap-8">
              <h3 className="text-lg md:text-xl">{p.title}</h3>
              <p className="text-sm font-light leading-7 text-ink/75 md:text-base">{p.text}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block number="04" label="Portfolio" title="The work in numbers">
        <dl className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="text-4xl font-light md:text-5xl">{s.value}</dd>
              <dt className="mt-2 text-xs font-light uppercase tracking-[0.2em] text-ink/55">{s.label}</dt>
            </div>
          ))}
        </dl>
        <Link href="/projects" className="mt-10 inline-block border-b border-ink pb-1 text-xs font-light uppercase tracking-[0.25em] transition-opacity hover:opacity-60">
          See the projects
        </Link>
      </Block>

      <Block number="05" label="Process" title="From first visit to handover">
        <ol className="border-t border-line">
          {process.map((p, i) => (
            <li key={p.step} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-line py-5 sm:grid-cols-[3rem_10rem_1fr] sm:gap-x-6">
              <span className="pt-1 text-xs font-light tracking-[0.2em] text-ink/40">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-lg md:text-xl">{p.step}</h3>
              <p className="col-start-2 mt-1 text-sm font-light leading-6 text-ink/70 sm:col-start-3 sm:mt-0">{p.text}</p>
            </li>
          ))}
        </ol>
      </Block>

      <section className="wrap mt-20 md:mt-32">
        <div className="border-t border-line pt-10">
          <p className="max-w-2xl text-2xl font-light leading-snug md:text-4xl">Have a site or an idea? Let&rsquo;s talk about it.</p>
          <Link href="/contact" className="mt-8 inline-block border-b border-ink pb-1 text-xs font-light uppercase tracking-[0.25em] transition-opacity hover:opacity-60">
            Get in touch
          </Link>
        </div>
      </section>
    </main>
  );
}
