import Link from "next/link";

// A thin closing strip: one question and one link. It is the last section, so it carries the
// rounded bottom that the footer tucks under (hence the extra bottom padding).
export default function ContactStrip() {
  return (
    <section className="relative z-10 rounded-b-[2.5rem] bg-sand pb-16 md:rounded-b-[3.5rem] md:pb-24">
      <div className="wrap">
        <div className="flex flex-col gap-4 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between md:pt-9">
          <p className="text-xl font-light md:text-2xl">Have a project in mind? Let&rsquo;s connect.</p>
          <Link
            href="/contact"
            className="group inline-flex w-fit items-center gap-3 border-b border-ink pb-1 text-xs font-light uppercase tracking-[0.25em] transition-opacity hover:opacity-60"
          >
            Contact us
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
