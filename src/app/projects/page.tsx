import type { Metadata } from "next";
import ProjectsExplorer from "@/components/ProjectsExplorer";

export const metadata: Metadata = {
  title: "Projects · Atelier X Architects",
  description: "Selected residential, hospitality, commercial and interior projects by Atelier X Architects.",
};

export default function ProjectsPage() {
  return (
    <main>
      <ProjectsExplorer />
    </main>
  );
}
