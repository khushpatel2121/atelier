// Everything the site shows, in one query. It's small (a few dozen documents), so one request
// and one cache entry is simpler than many. Lists come back in the order editors set in the Studio.

const image = `{
  alt, crop, hotspot,
  asset->{ _id, url, metadata { dimensions { width, height } } }
}`;

export const SITE_CONTENT_QUERY = `{
  "projects": *[_type == "project" && defined(slug.current)] | order(orderRank) {
    "slug": slug.current, title, category, location, year, about,
    coverImage ${image},
    gallery[] ${image}
  },
  "home": *[_id == "homePage"][0] {
    "slides": heroSlides[]->slug.current,
    "featured": featuredProjects[]->slug.current
  },
  "press": *[_type == "press"] | order(orderRank) {
    publication, title, url, date, "project": project->slug.current
  },
  "papers": *[_type == "paper"] | order(orderRank) {
    kind, title, authors, venue, year, url, linkLabel
  },
  "testimonials": *[_type == "testimonial"] | order(orderRank) {
    _id, quote, clientName, "project": project->{ title, "slug": slug.current }
  },
  "settings": *[_id == "siteSettings"][0] {
    email, careersEmail, phone, address, hours, socials[] { label, url }
  }
}`;
