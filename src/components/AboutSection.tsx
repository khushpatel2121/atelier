import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

export default function AboutSection() {
  // The section lifts over the bottom of the hero (-mt-10) with a rounded top, echoing the
  // arch-shaped project cards. Its height is set by the video (tallest child), with no
  // vertical padding, so the video sits flush against the section's top and bottom.
  return (
    <section
      id="about"
      className="relative z-10 -mt-10 rounded-t-[2.5rem] bg-sand md:-mt-14 md:rounded-t-[3.5rem]"
    >
      {/* 1 column on mobile, 4-column grid from md up (matches the page's hairline grid): 1 + 2 + 1. */}
      <div className="wrap grid items-center gap-8 py-12 md:grid-cols-4 md:gap-0 md:py-0">
        <Reveal className="md:pr-10">
          <SectionLabel number="01">Studio</SectionLabel>
          <h2 className="font-serif text-2xl uppercase tracking-[0.3em] md:tracking-[0.4em]">About Us</h2>
        </Reveal>

        <Reveal
          delay={0.12}
          className="space-y-3 text-sm font-light leading-6 text-ink/80 md:col-span-2 md:pr-16"
        >
          <p>
            Atelier is an architecture and interiors studio shaped by light,
            material and restraint. We design homes and spaces that feel calm,
            considered and enduring.
          </p>
          <p>
            Every project begins with listening: to the site, to the people who
            will live there, and to the quiet details that make a place feel
            like home. From the first sketch to the final fixture, we work as
            one team to turn ideas into built form.
          </p>
        </Reveal>

        <Reveal y={0} delay={0.24} className="isolate -my-6 flex justify-center bg-sand md:my-0 md:justify-end">
          {/*
            Muted + playsInline + autoPlay is required for browsers to autoplay.
            Making the video's white flush with the section colour takes two steps:
            1. brightness-[1.02] lifts the video's slightly-grey "white" (252) to 255.
            2. mix-blend-multiply multiplies it by the colour behind it (the wrapper's
               bg-sand), and white x colour = that exact colour.
            The wrapper is `isolate` with its own background, so the blend always has
            the right colour to work against.
          */}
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
      </div>
    </section>
  );
}
