import Link from "next/link";
import type { Testimonial } from "@/data/testimonials";

// One quote in a plain white card: the quote first, then who said it and which project.
export default function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full flex-col justify-between border border-line bg-white p-6 md:p-8">
      <div>
        <span aria-hidden className="block text-5xl leading-none text-ink/20">&ldquo;</span>
        <blockquote className="mt-2 text-base leading-7 text-ink/85 md:text-lg md:leading-8">{t.quote}</blockquote>
      </div>
      <figcaption className="mt-8 border-t border-line pt-4 text-sm">
        <span className="block font-medium">{t.name}</span>
        <Link href={t.href} className="text-ink/60 transition-colors hover:text-ink">
          {t.project} ›
        </Link>
      </figcaption>
    </figure>
  );
}
