import { getContact } from "@/sanity/content";
import Image from "next/image";
import Link from "next/link";
import StudioClock from "@/components/StudioClock";

// Placeholder details: replace with the firm's real ones.
const explore = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About Us" },
  { href: "/media-research", label: "Media & Research" },
  { href: "/contact", label: "Contact" },
];

const label = "mb-6 text-[11px] font-light uppercase tracking-[0.3em] text-sand/40";

// Muted link that brightens on hover while a short rule grows in from the left.
function QuietLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group flex items-center py-1 text-sm font-light text-sand/60 transition-colors duration-500 hover:text-sand md:py-0">
      <span aria-hidden className="mr-0 h-px w-0 bg-sand/70 transition-all duration-500 group-hover:mr-3 group-hover:w-4" />
      {children}
    </Link>
  );
}

export default async function Footer() {
  const contact = await getContact();
  // -mt overlaps the rounded bottom of the Projects section; pt gives that overlap room back.
  return (
    <footer className="relative z-0 -mt-10 overflow-hidden bg-ink pt-10 text-sand md:-mt-14 md:pt-14">
      {/* Topographic contour lines: a faint site-survey texture that fades out toward its edges. */}
      <Image
        src="/brand/contours.svg"
        alt=""
        aria-hidden
        width={1000}
        height={600}
        unoptimized
        className="pointer-events-none absolute -right-[10%] top-10 hidden w-[75%] max-w-5xl opacity-[0.09] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_72%)] md:block"
      />

      <div className="wrap relative py-20 md:py-28">
        <div className="grid grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-4 md:gap-10">
          <div className="col-span-2">
            <Image src="/brand/logo-white.png" alt="Atelier X Architects" width={900} height={280} sizes="180px" className="h-12 w-auto opacity-90 md:h-14" />
            <p className="mt-10 max-w-sm text-xl font-light leading-snug text-sand/80 md:text-2xl">
              Quiet buildings, made with care, to last.
            </p>
            <Link
              href="/contact"
              className="group mt-10 inline-block text-sm font-light tracking-wide text-sand/80 transition-colors hover:text-sand"
            >
              <span className="border-b border-sand/30 pb-1 transition-colors duration-500 group-hover:border-sand">
                {contact.email}
              </span>
            </Link>
          </div>

          <div>
            <p className={label}>Explore</p>
            <div className="space-y-3">
              {explore.map((l) => (
                <QuietLink key={l.href} href={l.href}>{l.label}</QuietLink>
              ))}
            </div>
          </div>

          <div>
            <p className={label}>Studio</p>
            <p className="text-sm font-light leading-6 text-sand/60">
              {contact.address.map((line, i) => (
                <span key={i} className="block">{line}</span>
              ))}
            </p>
            {/* Crosshair "pin", as on a site plan, with the studio's coordinates and local time. */}
            <div className="mt-6 flex flex-col items-start gap-3 text-[10px] font-light uppercase tracking-[0.1em] text-sand/50 md:flex-row md:items-center md:gap-4 md:text-[11px] md:tracking-[0.2em]">
              <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">
                <span aria-hidden className="absolute h-px w-full bg-sand/50" />
                <span aria-hidden className="absolute h-full w-px bg-sand/50" />
                <span aria-hidden className="absolute h-2 w-2 animate-ping-slow rounded-full border border-sand/60" />
              </span>
              <span className="break-words">
                19.0760° N, 72.8777° E
                <br />
                Local time <StudioClock />
              </span>
            </div>
            <div className="mt-8 space-y-3">
              {contact.socials.map((s) => (
                <QuietLink key={s.label} href={s.href}>{s.label}</QuietLink>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="wrap relative">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-sand/10 py-8 text-xs font-light text-sand/40 md:flex-row md:items-center">
          <p>© 2026 Atelier X Architects</p>
          <a href="#" className="transition-colors duration-500 hover:text-sand">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
