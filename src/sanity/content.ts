import { cacheLife, cacheTag } from "next/cache";
import { client, imageBuilder } from "./client";
import { SITE_CONTENT_QUERY } from "./queries";
import type { Category, Contact, Paper, Press, Project, ProjectImage, Slide, Testimonial } from "./types";

// Cache tag for all Sanity content. The publish webhook (app/api/revalidate) expires it, so the
// site shows changes within seconds of an editor clicking Publish.
export const SANITY_TAG = "sanity";

// ---- Raw query result ------------------------------------------------------------------------

type Crop = { top: number; bottom: number; left: number; right: number };
type RawImage = {
  alt?: string | null;
  crop?: Crop | null;
  hotspot?: { x: number; y: number } | null;
  asset?: { _id: string; url: string; metadata?: { dimensions?: { width: number; height: number } } } | null;
} | null;

type RawContent = {
  projects: {
    slug: string;
    title: string;
    category: Category;
    location?: string | null;
    year?: string | null;
    about?: string | null;
    coverImage: RawImage;
    gallery?: RawImage[] | null;
  }[];
  home: { slides?: (string | null)[] | null; featured?: (string | null)[] | null } | null;
  press: { publication: string; title: string; url: string; date?: string | null; project?: string | null }[];
  papers: { kind: string; title: string; authors?: string | null; venue: string; year?: string | null; url: string; linkLabel: string }[];
  testimonials: { _id: string; quote: string; clientName: string; project: { title: string; slug: string } | null }[];
  settings: {
    email?: string | null;
    careersEmail?: string | null;
    phone?: string | null;
    address?: string[] | null;
    hours?: string | null;
    socials?: { label: string; url?: string | null }[] | null;
  } | null;
};

// ---- Images ----------------------------------------------------------------------------------

const clamp = (n: number) => Math.min(1, Math.max(0, n));

// Turn a Sanity image into the site's {src, w, h}: apply the editor's crop to the URL and size, and
// turn the focal point into a CSS object-position so cropped views (cards, slider) keep it in frame.
function toImage(img: RawImage): ProjectImage | null {
  const asset = img?.asset;
  const dims = asset?.metadata?.dimensions;
  if (!img || !asset?._id || !dims) return null;

  const crop = img.crop ?? undefined;
  const fw = 1 - (crop?.left ?? 0) - (crop?.right ?? 0);
  const fh = 1 - (crop?.top ?? 0) - (crop?.bottom ?? 0);

  let position: string | undefined;
  if (img.hotspot) {
    const x = clamp((img.hotspot.x - (crop?.left ?? 0)) / fw);
    const y = clamp((img.hotspot.y - (crop?.top ?? 0)) / fh);
    position = `${Math.round(x * 100)}% ${Math.round(y * 100)}%`;
  }

  return {
    src: imageBuilder.image({ asset: { _ref: asset._id }, crop }).url(),
    w: Math.round(dims.width * fw),
    h: Math.round(dims.height * fh),
    alt: img.alt || undefined,
    position,
  };
}

/** A small version of an image URL from Sanity's CDN, for plain <img> tags (e.g. the cursor preview). */
export function smallImage(src: string, width = 640): string {
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}&auto=format`;
}

// ---- Fetch + shape (cached) ------------------------------------------------------------------

async function getSiteContent() {
  "use cache";
  cacheTag(SANITY_TAG);
  // Production: the webhook refreshes content on publish; the hourly revalidate is only a safety
  // net in case a webhook call is missed. Development: refresh almost immediately (reload twice).
  cacheLife(
    process.env.NODE_ENV === "development"
      ? { stale: 300, revalidate: 1, expire: 3600 }
      : { stale: 300, revalidate: 3600, expire: 60 * 60 * 24 * 30 },
  );

  const raw = await client.fetch<RawContent>(SITE_CONTENT_QUERY);

  const projects: Project[] = raw.projects.flatMap((p) => {
    const cover = toImage(p.coverImage);
    if (!cover) return []; // can't show a project without its cover
    const gallery = (p.gallery ?? []).map(toImage).filter((i): i is ProjectImage => !!i);
    // Cover first; skip any repeat of the same photo so each appears once.
    const seen = new Set<string>();
    const images = [cover, ...gallery].filter((i) => !seen.has(i.src) && !!seen.add(i.src));
    return [{
      slug: p.slug,
      title: p.title,
      category: p.category,
      cover,
      location: p.location ?? undefined,
      year: p.year ?? undefined,
      about: p.about ?? undefined,
      images,
    }];
  });

  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  const pick = (slugs?: (string | null)[] | null) =>
    (slugs ?? []).flatMap((s) => (s && bySlug.has(s) ? [bySlug.get(s)!] : []));

  const slides: Slide[] = pick(raw.home?.slides).map((p) => ({
    image: p.cover,
    location: p.category,
    title: p.title,
    href: `/projects/${p.slug}`,
  }));

  const press: Press[] = raw.press.map((p) => {
    const project = p.project ? bySlug.get(p.project) : undefined;
    return {
      publication: p.publication,
      title: p.title,
      href: p.url,
      project: project?.slug,
      date: p.date ?? undefined,
      previewImage: project ? smallImage(project.cover.src) : undefined,
    };
  });

  const papers: Paper[] = raw.papers.map((p) => ({
    kind: p.kind,
    title: p.title,
    byline: p.authors ?? undefined,
    venue: p.venue,
    year: p.year ?? undefined,
    href: p.url,
    cta: p.linkLabel,
  }));

  const testimonials: Testimonial[] = raw.testimonials.flatMap((t) =>
    t.project
      ? [{ key: t._id, quote: t.quote, name: t.clientName, project: t.project.title, href: `/projects/${t.project.slug}` }]
      : [],
  );

  const s = raw.settings;
  const contact: Contact = {
    email: s?.email ?? "",
    workEmail: s?.careersEmail ?? s?.email ?? "",
    phone: s?.phone ?? "",
    address: s?.address ?? [],
    hours: s?.hours ?? undefined,
    // Links not filled in yet stay on the page but go nowhere.
    socials: (s?.socials ?? []).map((l) => ({ label: l.label, href: l.url || "#" })),
  };

  return { projects, slides, featured: pick(raw.home?.featured), press, papers, testimonials, contact };
}

// ---- Public API ------------------------------------------------------------------------------

export const getProjects = async () => (await getSiteContent()).projects;
export const getProject = async (slug: string) => (await getSiteContent()).projects.find((p) => p.slug === slug);
export const getSlides = async () => (await getSiteContent()).slides;
export const getFeaturedProjects = async () => (await getSiteContent()).featured;
export const getPress = async () => (await getSiteContent()).press;
export const getPapers = async () => (await getSiteContent()).papers;
export const getTestimonials = async () => (await getSiteContent()).testimonials;
export const getContact = async () => (await getSiteContent()).contact;
