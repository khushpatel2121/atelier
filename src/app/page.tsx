import AboutSection from "@/components/AboutSection";
import HeroSlider from "@/components/HeroSlider";
import ManifestoSection from "@/components/ManifestoSection";
import ProjectsSection from "@/components/ProjectsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import { slides } from "@/data/slides";

// This is a Server Component (the default in the App Router): it renders on the
// server and sends HTML. The interactive slider is a Client Component inside it.
export default function Home() {
  return (
    <main>
      <HeroSlider slides={slides} />
      <AboutSection />
      <ManifestoSection />
      <TestimonialsSection />
      <ProjectsSection />
    </main>
  );
}
