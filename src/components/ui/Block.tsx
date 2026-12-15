import Reveal from "@/components/ui/Reveal";

// One clearly labelled section of a page: the label and title sit in a narrow left column
// (sticky on desktop), the content in a wide right column, with a hairline above each block.
export default function Block({
  number,
  label,
  title,
  children,
}: {
  number: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="wrap mt-10 md:mt-14">
      <div className="grid gap-8 border-t border-line pt-8 md:grid-cols-12 md:gap-12 md:pt-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <p className="flex items-center gap-4 text-[11px] font-light uppercase tracking-[0.3em] text-ink/50">
              <span>{number}</span>
              <span className="h-px w-8 bg-ink/30" />
              <span>{label}</span>
            </p>
            <h2 className="mt-4 text-2xl font-light leading-tight md:text-3xl">{title}</h2>
          </div>
        </div>
        <Reveal className="md:col-span-8">{children}</Reveal>
      </div>
    </section>
  );
}
