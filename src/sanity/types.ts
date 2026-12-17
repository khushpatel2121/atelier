// The shapes the site's components use. src/sanity/content.ts fills them from Sanity.

export type ProjectImage = {
  src: string; // full-size image URL (already cropped, if the editor set a crop)
  w: number; // width and height after the crop, for layout
  h: number;
  alt?: string;
  position?: string; // CSS object-position from the editor's focal point, e.g. "40% 60%"
};

export type Category = "Residential" | "Corporate" | "Retail";

export type Project = {
  slug: string;
  title: string;
  category: Category;
  cover: ProjectImage;
  location?: string;
  year?: string;
  about?: string;
  images: ProjectImage[]; // the cover first, then the gallery
};

export type Slide = {
  image: ProjectImage;
  location: string; // shown above the title (the project type)
  title: string;
  href: string;
};

export type Testimonial = { key: string; quote: string; name: string; project: string; href: string };

export type Press = {
  publication: string;
  title: string;
  href: string;
  project?: string; // slug
  date?: string;
  previewImage?: string; // small image for the cursor preview card
};

export type Paper = {
  kind: string;
  title: string;
  byline?: string;
  venue: string;
  year?: string;
  href: string;
  cta: string;
};

export type Contact = {
  email: string; // project enquiries
  workEmail: string; // jobs, internships and collaborations
  phone: string;
  address: string[];
  hours?: string;
  socials: { label: string; href: string }[];
};
