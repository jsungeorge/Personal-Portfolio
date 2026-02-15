"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import type { Project } from "@/types";

// Gradient backgrounds for project cards when no image is available
const gradients = [
  "from-blue-500/20 to-purple-500/20",
  "from-emerald-500/20 to-cyan-500/20",
  "from-orange-500/20 to-red-500/20",
];

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:shadow-lg hover:border-accent/30"
    >
      {/* Image / Gradient placeholder */}
      <div
        className={`relative h-40 bg-gradient-to-br ${gradients[index % gradients.length]}`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-bold tracking-tight opacity-30">
            {project.title}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <p className="text-sm text-muted">{project.subtitle}</p>
        </div>

        <p className="text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-border/60 px-2.5 py-0.5 font-mono text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-auto flex items-center gap-3 pt-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="text-muted transition-colors duration-200 hover:text-foreground"
            >
              <Github size={18} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="text-muted transition-colors duration-200 hover:text-foreground"
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
