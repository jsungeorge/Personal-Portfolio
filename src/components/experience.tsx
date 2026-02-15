import { experiences } from "@/lib/data";
import { SectionHeading } from "./section-heading";
import { ScrollReveal } from "./scroll-reveal";
import { ExperienceItem } from "./experience-item";

export function Experience() {
  return (
    <section id="experience" className="py-16 md:py-24">
      <SectionHeading title="Experience" id="experience-heading" />
      <div className="relative">
        {experiences.map((exp, index) => (
          <ScrollReveal key={exp.company} delay={index * 0.1}>
            <ExperienceItem experience={exp} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
