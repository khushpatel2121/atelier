// Placeholder content: swap images (public/projects) and text for your real projects.
export type Project = {
  slug: string;
  title: string;
  location: string;
  year: string;
  category: string;
  image: string;
};

export const projects: Project[] = [
  { slug: "residence-one", title: "Residence One", location: "Mumbai", year: "2025", category: "Residential", image: "/projects/cubic-house.jpg" },
  { slug: "garden-pavilion", title: "Garden Pavilion", location: "Pune", year: "2024", category: "Hospitality", image: "/projects/civic-pavilion.jpg" },
  { slug: "the-loft", title: "The Loft", location: "Bengaluru", year: "2024", category: "Interiors", image: "/projects/the-loft.jpg" },
  { slug: "stone-house", title: "Stone House", location: "Goa", year: "2023", category: "Residential", image: "/projects/black-timber-house.jpg" },
  { slug: "skyline-tower", title: "Skyline Tower", location: "Hyderabad", year: "2023", category: "Commercial", image: "/projects/block-nine.jpg" },
  { slug: "coastal-studio", title: "Coastal Studio", location: "Kochi", year: "2022", category: "Studio", image: "/projects/mirror-towers.jpg" },
];
