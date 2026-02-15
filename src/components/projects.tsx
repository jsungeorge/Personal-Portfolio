import { projects } from "@/lib/data";
import { SectionHeading } from "./section-heading";
import { ScrollReveal } from "./scroll-reveal";
import { ProjectCard } from "./project-card";

export function Projects() {
  return (
    <section id="projects" className="py-16 md:py-24">
      <SectionHeading title="Projects" id="projects-heading" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ScrollReveal key={project.title} delay={index * 0.1}>
            <ProjectCard project={project} index={index} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
