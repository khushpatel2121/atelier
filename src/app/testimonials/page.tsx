import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ui/Reveal";
import { testimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Testimonials · Atelier X Architects",
  description: "What clients say about working with Atelier X Architects.",
};

const [featured, ...rest] = testimonials;

export default function TestimonialsPage() {
  return (
    <main className="relative z-10 rounded-b-[2.5rem] bg-sand pb-24 md:rounded-b-[3.5rem] md:pb-36">
      <PageHeader number="01" label="Clients" title="Testimonials" intro="Kind words from the people we have designed and built for." />

      <section className="wrap">
        <Reveal>
          <figure className="max-w-4xl">
            <blockquote className="text-2xl font-light leading-snug md:text-4xl md:leading-snug">&ldquo;{featured.quote}&rdquo;</blockquote>
            <figcaption className="mt-8 text-xs font-light uppercase tracking-[0.25em] text-ink/60">
              {featured.name} · {featured.project}
            </figcaption>
          </figure>
        </Reveal>
      </section>

      <section className="wrap mt-20 md:mt-32">
        <div className="grid gap-x-10 gap-y-14 md:grid-cols-3 md:gap-y-20">
          {rest.map((t, i) => (
            <Reveal key={t.project} delay={(i % 3) * 0.08}>
              <figure className="border-t border-line pt-6">
                <blockquote className="text-sm font-light leading-7 text-ink/80">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 text-xs font-light uppercase tracking-[0.2em]">
                  <span className="block text-ink">{t.name}</span>
                  <span className="mt-1 block text-ink/55">{t.project}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap mt-24 md:mt-40">
        <Reveal className="border-t border-line pt-10">
          <Link href="/contact" className="border-b border-ink pb-1 text-xs font-light uppercase tracking-[0.25em] transition-opacity hover:opacity-60">
            Start a project with us
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
