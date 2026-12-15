// From "LINK TO PUBLISHED WORKS.docx" and "LINK TO RESEARCH PAPERS.docx".
// Headlines are read from each link's address (the documents contain only links), so check them
// against the published articles and edit any that differ. Add a `date` to show one.
export type Press = { publication: string; title: string; href: string; project?: string; date?: string };

export const press: Press[] = [
  {
    publication: "Architectural Digest India",
    title: "This 14,000-square-foot Indore farmhouse is designed around the monsoon",
    href: "https://www.architecturaldigest.in/story/this-14000-square-foot-indore-farmhouse-is-designed-around-the-monsoon/",
  },
  {
    publication: "Architectural Digest India",
    title: "Inside a unique light metal-framed weekend home near Indore",
    href: "https://www.architecturaldigest.in/story/inside-a-unique-light-metal-framed-weekend-home-near-indore-holiday-homes/",
  },
  {
    publication: "ELLE Decor India",
    title: "The Terrace Garden: an Indore home by Atelier X Architects",
    href: "https://elledecor.in/the-terrace-garden-indore-home-by-atelier-x-architects/",
    project: "the-terrace-garden-penthouse",
  },
  {
    publication: "ArchDaily",
    title: "The Green Gable House",
    href: "https://www.archdaily.com/1014198/the-green-gable-house-atelier-architects",
    project: "the-green-gable",
  },
  {
    publication: "Design Anthology",
    title: "Readers' Prize",
    href: "https://readersprize.design-anthology.com/e/SYE1UYIN/",
  },
  {
    publication: "ELLE Decor India",
    title: "15 office interiors in India: design ideas",
    href: "https://elledecor.in/15-office-interiors-in-india-design-ideas/",
  },
  {
    publication: "Architecture + Design",
    title: "Home: Atelier X Architects speaks shapes and shades",
    href: "https://www.architectureplusdesign.in/design/home-atelier-x-architects-speaks-shapes-shades/",
  },
  {
    publication: "Architect and Interiors India",
    title: "Atelier X Architects (all stories)",
    href: "https://www.architectandinteriorsindia.com/tags/atelier-x-architects",
  },
  {
    publication: "The Architect's Diary",
    title: "Minimalistically designed penthouse filled with intricacies and homely details",
    href: "https://thearchitectsdiary.com/minimalistically-designed-penthouse-is-filled-with-intricacies-and-homely-details-atelier-x-architects/",
  },
  {
    publication: "Volzero",
    title: "House of Bliss by Atelier X Architects",
    href: "https://volzero.com/articles/view/house-of-bliss-by-atelier-x-architects",
  },
];

export type Paper = { kind: string; title: string; byline?: string; venue: string; year?: string; href: string; cta: string };

// The Springer chapter's title is not in the document (the page needs a login), so only its DOI is shown.
export const papers: Paper[] = [
  {
    kind: "Dissertation",
    title: "[In]dune",
    byline: "Medha Bansal, Saumil Nagar and Kai Yeh",
    venue: "MArch dissertation, Emergent Technologies and Design, Architectural Association, London",
    year: "2020",
    href: "https://issuu.com/aaemtech/docs/indune_3pdf",
    cta: "Read the paper",
  },
  {
    kind: "Book chapter",
    title: "Springer chapter",
    venue: "Springer · DOI 10.1007/978-3-031-36320-7_18",
    href: "https://link.springer.com/chapter/10.1007/978-3-031-36320-7_18",
    cta: "Open on Springer",
  },
];
