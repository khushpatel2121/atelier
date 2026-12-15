import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

// Shared opening block for inner pages: label, big title, short intro.
export default function PageHeader({ number, label, title, intro }: { number: string; label: string; title: string; intro: string }) {
  return (
    <header className="wrap pb-10 pt-28 md:pb-14 md:pt-36">
      <Reveal y={16}>
        <SectionLabel number={number}>{label}</SectionLabel>
      </Reveal>
      <Reveal delay={0.1}>
        <h1 className="max-w-4xl text-3xl font-light leading-[1.1] md:text-5xl">{title}</h1>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="mt-5 max-w-xl text-sm font-light leading-6 text-ink/70">{intro}</p>
      </Reveal>
    </header>
  );
}
