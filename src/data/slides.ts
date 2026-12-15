// Hero slides use each project's chosen cover photo, so changing a project's cover in
// data/projects.ts also changes its slide. Each slide links to its project page.
import { getProject } from "@/data/projects";

export type Slide = {
  image: string;
  location: string; // shown above the title (the project type)
  title: string;
  href: string;
};

const slide = (slug: string): Slide => {
  const p = getProject(slug)!;
  return { image: p.cover, location: p.category, title: p.title, href: `/projects/${p.slug}` };
};

export const slides: Slide[] = ["the-green-gable", "navyanjali-farm", "ycr", "jmc-story", "seth-residence"].map(slide);
