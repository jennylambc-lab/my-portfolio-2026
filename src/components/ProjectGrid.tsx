import type { Project } from "@/lib/data";
import ProjectCard from "./ProjectCard";

type ProjectGridProps = {
  projects: Project[];
};

export default function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          title={project.title}
          category={project.category}
          image={project.image}
          span={project.span}
          aspect={project.aspect}
        />
      ))}
    </div>
  );
}
