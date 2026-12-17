import AboutSection from "@/components/AboutSection";
import HeroSlider from "@/components/HeroSlider";
import ContactStrip from "@/components/ContactStrip";
import ManifestoSection from "@/components/ManifestoSection";
import MediaResearchSection from "@/components/MediaResearchSection";
import ProjectsSection from "@/components/ProjectsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import { getSlides, getTestimonials } from "@/sanity/content";

// This is a Server Component (the default in the App Router): it renders on the
// server and sends HTML. The interactive slider is a Client Component inside it.
// Content comes from Sanity (cached; refreshed when an editor publishes).
export default async function Home() {
  const [slides, testimonials] = await Promise.all([getSlides(), getTestimonials()]);
  return (
    <main>
      {slides.length > 0 && <HeroSlider slides={slides} />}
      <AboutSection />
      <ManifestoSection />
      <ProjectsSection />
      <MediaResearchSection />
      {testimonials.length > 0 && <TestimonialsSection testimonials={testimonials} />}
      <ContactStrip />
    </main>
  );
}
