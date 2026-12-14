"use client";

import Image from "next/image";
import { ArrowUpRight, ArrowRight, Github } from "lucide-react";
import { Project } from "@/types/project";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface ProjectCardProps {
  project: Project;
  variant?: "large" | "small";
  className?: string;
  onCaseStudyClick?: (projectId: string) => void;
}

export function ProjectCard({
  project,
  className,
  onCaseStudyClick,
}: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);
  const hasCaseStudy = Boolean(project.hasCaseStudy && onCaseStudyClick);

  return (
    <article
      className={cn(
        "group flex h-full flex-col border border-border bg-background",
        "transition-[border-color,box-shadow] duration-300",
        "hover:border-foreground/25 hover:shadow-[0_18px_40px_-24px_hsl(var(--foreground)/0.35)]",
        className
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
        {!imageError ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
            Preview unavailable
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        {project.category && <p className="eyebrow">{project.category}</p>}
        <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug tracking-tight">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-4">
          {project.description}
        </p>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground/90">
          {project.tags.join("  ·  ")}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6">
          <div className="w-full border-t border-border" />
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow"
            >
              View live
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {hasCaseStudy && (
            <button
              type="button"
              onClick={() => onCaseStudyClick?.(project.id)}
              className="link-arrow text-primary"
            >
              Read case study
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
          {project.links.deck && (
            <a
              href={project.links.deck}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow text-muted-foreground"
            >
              Deck (PDF)
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow text-muted-foreground"
            >
              <Github className="h-4 w-4" />
              Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
