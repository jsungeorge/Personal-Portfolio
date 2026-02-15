import { ScrollReveal } from "./scroll-reveal";

interface SectionHeadingProps {
  title: string;
  id: string;
}

export function SectionHeading({ title, id }: SectionHeadingProps) {
  return (
    <ScrollReveal>
      <h2
        id={id}
        className="text-2xl md:text-3xl font-bold tracking-tight mb-8"
      >
        {title}
      </h2>
    </ScrollReveal>
  );
}
