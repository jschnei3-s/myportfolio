import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

const credentials = [
  {
    label: "Current role",
    value: "Management Consulting Associate, Finance Transformation",
    detail: "PwC · New York",
  },
  {
    label: "Graduate",
    value: "M.S. Applied Analytics, Emerging Technologies & AI",
    detail: "Columbia University · 2027",
  },
  {
    label: "Undergraduate",
    value: "B.S. Finance & Data Analytics, Honors",
    detail: "Yeshiva University, Sy Syms · 3.96 GPA",
  },
];

const stats = [
  {
    value: "11",
    label: "banks supported by a production risk & compliance chatbot I built at PwC",
  },
  {
    value: "6",
    label: "concurrent consulting engagements directed for startup executives",
  },
  {
    value: "14",
    label: "strategic partnerships and acquisition initiatives structured",
  },
  {
    value: String(projects.length),
    label: "analytics and AI systems built and deployed to production",
  },
];

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="container mx-auto px-4 pb-16 pt-16 md:px-6 md:pb-20 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow">New York · Management Consulting · Financial Services</p>
            <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
              Jonathan Schneider
            </h1>
            <p className="mt-8 max-w-2xl font-serif text-xl leading-relaxed text-muted-foreground md:text-2xl">
              I work where financial services, analytics and AI meet: turning
              complex data into clear decisions, and building the systems that put
              those decisions to work.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-foreground px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
              >
                View selected work
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-foreground"
              >
                Download résumé
              </a>
              <a
                href="https://www.linkedin.com/in/jonathanischneider/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-arrow ml-2 mr-3"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://jsphotography629.squarespace.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-arrow"
              >
                Photography
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <aside className="lg:col-span-5 lg:border-l lg:border-border lg:pl-12">
            <dl className="divide-y divide-border border-y border-border lg:border-t-0">
              {credentials.map((item) => (
                <div key={item.label} className="py-5 first:lg:pt-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="mt-2 font-serif text-lg leading-snug">{item.value}</dd>
                  <dd className="mt-1 text-sm text-muted-foreground">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-border pt-10 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-4xl font-semibold tracking-tight text-primary md:text-5xl">
                {stat.value}
              </p>
              <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
