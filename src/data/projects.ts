// Placeholder content: swap images (public/projects) and text for your real projects.
export type Project = {
  slug: string;
  title: string;
  location: string;
  year: string;
  category: string;
  image: string;
  coords: string; // drawing-sheet style site coordinates
};

export const projects: Project[] = [
  { slug: "residence-one", title: "Residence One", location: "Mumbai", year: "2025", category: "Residential", image: "/projects/cubic-house.jpg", coords: "19.0760° N, 72.8777° E" },
  { slug: "garden-pavilion", title: "Garden Pavilion", location: "Pune", year: "2024", category: "Hospitality", image: "/projects/civic-pavilion.jpg", coords: "18.5204° N, 73.8567° E" },
  { slug: "the-loft", title: "The Loft", location: "Bengaluru", year: "2024", category: "Interiors", image: "/projects/the-loft.jpg", coords: "12.9716° N, 77.5946° E" },
  { slug: "stone-house", title: "Stone House", location: "Goa", year: "2023", category: "Residential", image: "/projects/black-timber-house.jpg", coords: "15.2993° N, 74.1240° E" },
  { slug: "skyline-tower", title: "Skyline Tower", location: "Hyderabad", year: "2023", category: "Commercial", image: "/projects/block-nine.jpg", coords: "17.3850° N, 78.4867° E" },
  { slug: "coastal-studio", title: "Coastal Studio", location: "Kochi", year: "2022", category: "Studio", image: "/projects/mirror-towers.jpg", coords: "9.9312° N, 76.2673° E" },
];
