// The small "01 — Studio" label that sits above every section title.
export default function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-3 text-[11px] font-light uppercase tracking-[0.3em] text-ink/50">
      <span>{number}</span>
      <span aria-hidden className="h-px w-8 bg-ink/30" />
      <span>{children}</span>
    </p>
  );
}
