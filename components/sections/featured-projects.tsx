"use client";

import { useState } from "react";
import { getProjectsBySection, PROJECT_SECTIONS } from "@/lib/projects";
import type { ProjectSection } from "@/types/project";
import { ProjectCard } from "@/components/ui/project-card";
import { CaseStudyModal } from "@/components/ui/case-study-modal";
import { getCaseStudyByProjectId } from "@/lib/case-studies";

export function FeaturedProjects() {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<string | null>(null);
  const caseStudy = selectedCaseStudy
    ? getCaseStudyByProjectId(selectedCaseStudy)
    : null;

  return (
    <section id="projects" className="scroll-mt-16 border-b border-border bg-muted">
      <div className="container mx-auto px-4 py-20 md:px-6 md:py-28">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Selected work</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Production systems across finance, analytics and AI
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7 lg:self-end md:text-lg">
            Each project starts from a real decision problem, from stress-testing a
            balance sheet to reading a quarter&apos;s news flow, and ships as a working,
            deployed product. Case studies cover the reasoning behind the build.
          </p>
        </div>

        <div className="mt-16 space-y-16 md:mt-20 md:space-y-20">
          {PROJECT_SECTIONS.map((section, sectionIndex) => {
            const sectionProjects = getProjectsBySection(
              section.id as ProjectSection
            );
            if (sectionProjects.length === 0) return null;

            return (
              <div key={section.id}>
                <div className="rule-label mb-8">
                  <span className="text-primary">
                    {String(sectionIndex + 1).padStart(2, "0")}
                  </span>
                  <span>{section.title}</span>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {sectionProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onCaseStudyClick={setSelectedCaseStudy}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {caseStudy && (
        <CaseStudyModal
          caseStudy={caseStudy}
          isOpen={!!selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
        />
      )}
    </section>
  );
}
