import type { Experience } from "@/types";

interface ExperienceItemProps {
  experience: Experience;
}

export function ExperienceItem({ experience }: ExperienceItemProps) {
  return (
    <div className="relative pl-8 pb-12 last:pb-0">
      {/* Timeline line */}
      <div className="absolute left-[5px] top-2.5 h-full w-px bg-border last:hidden" />

      {/* Timeline dot */}
      <div className="absolute left-0 top-2 h-[11px] w-[11px] rounded-full border-2 border-accent bg-background" />

      {/* Content */}
      <div className="flex flex-col gap-3">
        <div>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-lg font-semibold">{experience.company}</h3>
            <span className="text-sm text-muted">{experience.date}</span>
          </div>
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted">{experience.role}</p>
            <p className="text-sm text-muted">{experience.location}</p>
          </div>
        </div>

        <ul className="flex flex-col gap-1.5">
          {experience.bullets.map((bullet, i) => (
            <li key={i} className="text-sm leading-relaxed text-muted">
              <span className="mr-2 text-accent">&bull;</span>
              {bullet}
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {experience.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-border/60 px-2.5 py-0.5 font-mono text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
