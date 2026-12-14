"use client";

import { useEffect } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { CaseStudy } from "@/types/case-study";
import { motion, AnimatePresence } from "framer-motion";
import { getProjectById } from "@/lib/projects";

interface CaseStudyModalProps {
  caseStudy: CaseStudy;
  isOpen: boolean;
  onClose: () => void;
}

function Paragraphs({ text }: { text: string }) {
  return (
    <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
      {text.split("\n\n").map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li
          key={i}
          className="relative pl-6 text-base leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-3 before:bg-primary"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function Section({
  index,
  title,
  children,
}: {
  index: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-4 border-t border-border pt-8 md:grid-cols-[180px_1fr] md:gap-10">
      <div>
        <p className="font-serif text-sm text-primary">{String(index).padStart(2, "0")}</p>
        <h3 className="mt-1 font-serif text-xl font-semibold leading-snug">{title}</h3>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export function CaseStudyModal({ caseStudy, isOpen, onClose }: CaseStudyModalProps) {
  const project = getProjectById(caseStudy.projectId);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  const meta = [
    { label: "Role", value: caseStudy.role },
    { label: "Timeline", value: caseStudy.timeline },
    { label: "Status", value: caseStudy.status },
    { label: "Stack", value: caseStudy.stack.join(" · ") },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-[2px]"
          />

          <div
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-0 md:p-6"
            onClick={onClose}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${project.title} case study`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-5xl border border-border bg-background shadow-2xl md:my-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={onClose}
                className="absolute right-4 top-4 z-10 p-2 text-muted-foreground transition-colors hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Close case study"
              >
                <X className="h-5 w-5" />
              </button>

              <header className="border-b border-border px-6 pb-8 pt-10 md:px-12 md:pt-14">
                <p className="eyebrow">Case study{project.category ? ` · ${project.category}` : ""}</p>
                <h2 className="mt-4 max-w-3xl pr-8 font-serif text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
                  {project.title}
                </h2>
                {caseStudy.subtitle && (
                  <p className="mt-4 max-w-3xl font-serif text-lg leading-relaxed text-muted-foreground md:text-xl">
                    {caseStudy.subtitle}
                  </p>
                )}
                <dl className="mt-10 grid gap-6 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
                  {meta.map((item) => (
                    <div key={item.label}>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        {item.label}
                      </dt>
                      <dd className="mt-2 text-sm font-medium leading-relaxed">{item.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
                    >
                      View live product
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {project.links.deck && (
                    <a
                      href={project.links.deck}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-foreground"
                    >
                      Presentation deck (PDF)
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </header>

              <div className="space-y-10 px-6 py-10 md:px-12 md:py-12">
                <Section index={1} title="Overview">
                  <Paragraphs text={caseStudy.overview} />
                </Section>

                <Section index={2} title="The problem">
                  <Paragraphs text={caseStudy.problem} />
                </Section>

                <Section index={3} title="Objectives">
                  <div className="grid gap-8 lg:grid-cols-2">
                    <div>
                      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
                        In scope
                      </p>
                      <BulletList items={caseStudy.goals.goals} />
                    </div>
                    <div>
                      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        Out of scope
                      </p>
                      <BulletList items={caseStudy.goals.nonGoals} />
                    </div>
                  </div>
                </Section>

                <Section index={4} title="Approach">
                  <div className="space-y-8">
                    {caseStudy.approach.map((item, i) => (
                      <div key={i} className="border-l-2 border-primary/60 pl-5">
                        <h4 className="font-serif text-lg font-semibold">{item.title}</h4>
                        <div className="mt-3">
                          <Paragraphs text={item.description} />
                        </div>
                      </div>
                    ))}
                  </div>
                </Section>

                <Section index={5} title="Key decisions">
                  <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
                    {caseStudy.technicalDecisions.map((decision, i) => (
                      <div key={i} className="bg-background p-5">
                        <h4 className="text-sm font-semibold">{decision.title}</h4>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {decision.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </Section>

                <Section index={6} title="Trade-offs">
                  <Paragraphs text={caseStudy.tradeoffs} />
                </Section>

                <Section index={7} title="Outcomes">
                  <BulletList items={caseStudy.results} />
                </Section>

                <Section index={8} title="What comes next">
                  <BulletList items={caseStudy.nextSteps} />
                </Section>

                <div className="border-t border-border pt-10">
                  <p className="eyebrow">Reflection</p>
                  <blockquote className="mt-4 border-l-2 border-primary pl-6 font-serif text-xl leading-relaxed md:text-2xl">
                    {caseStudy.reflection}
                  </blockquote>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
