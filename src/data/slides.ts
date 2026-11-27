// Slide content lives in one place so the slider component stays generic.
// Swap the `image` paths for real photos (put them in /public/slides) later.
export type Slide = {
  image: string;
  location: string;
  title: string;
  description: string;
};

export const slides: Slide[] = [
  {
    image: "/slides/slide-1.jpg",
    location: "Mumbai",
    title: "Residence One",
    description:
      "A quiet home shaped around natural light, warm timber and a calm, considered palette of materials.",
  },
  {
    image: "/slides/slide-2.jpg",
    location: "Pune",
    title: "Garden Pavilion",
    description:
      "A light-filled pavilion that dissolves the boundary between interior living and the landscape beyond.",
  },
  {
    image: "/slides/slide-3.jpg",
    location: "Bengaluru",
    title: "The Loft",
    description:
      "Rising above the city, an apartment reimagined as a sanctuary: not spectacle, but stillness.",
  },
  {
    image: "/slides/slide-4.jpg",
    location: "Goa",
    title: "Stone House",
    description:
      "Heavy, honest materials and deep shadows give this retreat a sense of permanence and calm.",
  },
  {
    image: "/slides/slide-5.jpg",
    location: "Kochi",
    title: "Coastal Studio",
    description:
      "A small studio by the sea, designed to frame the horizon and soften with the passing seasons.",
  },
];
