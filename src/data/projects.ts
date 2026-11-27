// Placeholder content: swap images (public/projects) and text for your real projects.
export type ProjectShape = "arch" | "rect" | "oval";

export type Project = {
  slug: string;
  title: string;
  location: string;
  year: string;
  category: string;
  image: string;
  shape: ProjectShape;
};

export const projects: Project[] = [
  { slug: "residence-one", title: "Residence One", location: "Mumbai", year: "2025", category: "Residential", image: "/projects/cubic-house.jpg", shape: "arch" },
  { slug: "garden-pavilion", title: "Garden Pavilion", location: "Pune", year: "2024", category: "Hospitality", image: "/projects/civic-pavilion.jpg", shape: "rect" },
  { slug: "the-loft", title: "The Loft", location: "Bengaluru", year: "2024", category: "Interiors", image: "/projects/the-loft.jpg", shape: "oval" },
  { slug: "stone-house", title: "Stone House", location: "Goa", year: "2023", category: "Residential", image: "/projects/black-timber-house.jpg", shape: "rect" },
  { slug: "skyline-tower", title: "Skyline Tower", location: "Hyderabad", year: "2023", category: "Commercial", image: "/projects/block-nine.jpg", shape: "arch" },
  { slug: "coastal-studio", title: "Coastal Studio", location: "Kochi", year: "2022", category: "Studio", image: "/projects/mirror-towers.jpg", shape: "oval" },
];
