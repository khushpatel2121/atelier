import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "About Us · Atelier X Architects",
  description: "Atelier X is an architecture and interiors studio shaped by light, material and restraint.",
};

// Placeholder copy: replace with the studio's real story, numbers and principles.
const stats = [
  { value: "12+", label: "Years of practice" },
  { value: "80", label: "Projects completed" },
  { value: "6", label: "Cities" },
  { value: "14", label: "People in the studio" },
];

const principles = [
  { title: "Listen first", text: "Every project begins with the site, the climate and the people who will live there, before a single line is drawn." },
  { title: "Draw less, make more", text: "We remove until only what matters is left. Fewer materials, fewer gestures, better detail." },
  { title: "Build to last", text: "Honest materials that age well, and buildings that are loved enough to be looked after." },
];

const process = ["Listen", "Sketch", "Develop", "Detail", "Build"];

export default function AboutPage() {
  return (
    <main className="relative z-10 rounded-b-[2.5rem] bg-sand pb-24 md:rounded-b-[3.5rem] md:pb-36">
      <PageHeader
        number="01"
        label="Studio"
        title="Quiet buildings, made with care."
        intro="Atelier X is an architecture and interiors studio shaped by light, material and restraint. We design homes and spaces that feel calm, considered and enduring."
      />

      <section className="wrap grid items-center gap-10 md:grid-cols-2 md:gap-20">
        <Reveal className="space-y-4 text-sm font-light leading-6 text-ink/80">
          <p>
            Every project begins with listening: to the site, to the people who will live there, and to the quiet
            details that make a place feel like home.
          </p>
          <p>
            From the first sketch to the final fixture, we work as one team to turn ideas into built form, keeping
            design and construction close so nothing is lost between the drawing and the wall.
          </p>
        </Reveal>
        <Reveal y={0} delay={0.15} className="isolate flex justify-center bg-sand md:justify-end">
          <video
            src="/brand/about.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Animated architectural massing diagram"
            className="block h-auto w-full max-w-md brightness-[1.02] mix-blend-multiply"
          />
        </Reveal>
      </section>

      <section className="wrap mt-24 md:mt-40">
        <dl className="grid grid-cols-2 gap-y-12 border-y border-line py-12 md:grid-cols-4 md:py-16">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <dd className="text-4xl font-light md:text-5xl">{s.value}</dd>
              <dt className="mt-3 text-xs font-light uppercase tracking-[0.25em] text-ink/60">{s.label}</dt>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="wrap mt-24 md:mt-40">
        <Reveal className="mb-12 md:mb-20">
          <SectionLabel number="02">Principles</SectionLabel>
          <h2 className="text-2xl uppercase tracking-[0.2em] md:tracking-[0.3em]">How we work</h2>
        </Reveal>
        <div className="grid gap-12 md:grid-cols-3 md:gap-10">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="mb-4 h-px w-full bg-ink/15" />
              <h3 className="text-xl tracking-wide md:text-2xl">{p.title}</h3>
              <p className="mt-3 text-sm font-light leading-6 text-ink/70">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap mt-24 md:mt-40">
        <Reveal className="mb-10">
          <SectionLabel number="03">Process</SectionLabel>
        </Reveal>
        <Reveal>
          <ol className="flex flex-wrap items-baseline gap-x-8 gap-y-3 text-2xl font-light md:gap-x-14 md:text-4xl">
            {process.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="wrap mt-24 md:mt-40">
        <Reveal className="border-t border-line pt-12 md:pt-16">
          <p className="max-w-2xl text-2xl font-light leading-snug md:text-4xl">Have a site or an idea? Let&rsquo;s talk about it.</p>
          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-xs font-light uppercase tracking-[0.25em]">
            <Link href="/contact" className="border-b border-ink pb-1 transition-opacity hover:opacity-60">
              Get in touch
            </Link>
            <Link href="/projects" className="border-b border-transparent pb-1 text-ink/60 transition-colors hover:border-ink hover:text-ink">
              See our work
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
