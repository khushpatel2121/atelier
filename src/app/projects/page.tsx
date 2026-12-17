import type { Metadata } from "next";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import { getProjects } from "@/sanity/content";

export const metadata: Metadata = {
  title: "Projects · Atelier X Architects",
  description: "Selected residential, hospitality, commercial and interior projects by Atelier X Architects.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <main>
      <ProjectsExplorer projects={projects} />
    </main>
  );
}
