const roles = [
  {
    org: "PwC",
    location: "New York & Tel Aviv",
    title: "Management Consulting Associate, Finance Transformation",
    dates: "Incoming · Jan 2027",
    points: [],
  },
  {
    org: "PwC",
    location: "New York & Tel Aviv",
    title: "Financial Services Risk Consulting Intern",
    dates: "Jun – Aug 2025",
    points: [
      "Built a production-deployed risk management chatbot in Python on PwC's proprietary data, helping 11 banks identify and resolve compliance risks through a full RCSA service.",
      "Led process mapping, data analysis and control evaluation for 4 financial services clients navigating regulatory transformation.",
    ],
  },
  {
    org: "PwC",
    location: "New York & Tel Aviv",
    title: "Financial Advisory Intern",
    dates: "Jun – Aug 2024",
    points: [
      "Ran financial statement analysis and scenario modeling supporting IPO preparation and public-market readiness for 3 clients.",
      "Built valuation frameworks and turned quarterly results into executive-ready recommendations.",
    ],
  },
  {
    org: "Ballerine Inc.",
    location: "New York",
    title: "Financial Analyst",
    dates: "Jun 2023 – Jan 2024",
    points: [
      "Structured and executed 14 strategic partnerships and acquisition initiatives, presenting investment theses and valuations to executive leadership.",
      "Modeled partnership ROI, risk exposure and strategic fit of potential acquisition targets.",
    ],
  },
  {
    org: "The TAMID Group",
    location: "New York",
    title: "Director of Consulting",
    dates: "Aug 2025 – May 2026",
    points: [
      "Directed 6 concurrent consulting engagements for startup executives, overseeing strategy, analytical rigor and client deliverables.",
    ],
  },
];

const education = [
  {
    school: "Columbia University, School of Professional Studies",
    degree: "M.S. Applied Analytics, Emerging Technologies & AI",
    dates: "May 2027",
  },
  {
    school: "Yeshiva University, Sy Syms School of Business",
    degree:
      "B.S. Finance & Data Analytics, Honors Program · 3.96 GPA · Beta Gamma Sigma · Data Analytics Award",
    dates: "May 2026",
  },
];

const skills = [
  "Financial modeling & valuation (DCF)",
  "Risk, controls & process mapping",
  "Python, SQL & R",
  "Machine learning & statistical modeling",
  "LLM applications & Next.js",
  "Tableau & executive presentations",
];

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 border-b border-border">
      <div className="container mx-auto px-4 py-20 md:px-6 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">Experience</p>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                Consulting, risk and financial advisory
              </h2>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-muted-foreground">
                Client work across financial services risk, transactions and strategy,
                grounded in hands-on analytics.
              </p>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex border border-foreground/80 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-foreground hover:text-background"
              >
                Full résumé (PDF)
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="border-t border-border">
              {roles.map((role) => (
                <li
                  key={`${role.org}-${role.title}`}
                  className="grid gap-2 border-b border-border py-7 md:grid-cols-[1fr_auto] md:gap-x-8"
                >
                  <div>
                    <p className="text-sm font-semibold">
                      {role.org}
                      <span className="font-normal text-muted-foreground"> · {role.location}</span>
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold leading-snug">
                      {role.title}
                    </h3>
                  </div>
                  <p className="text-sm tabular-nums text-muted-foreground md:text-right">
                    {role.dates}
                  </p>
                  {role.points.length > 0 && (
                    <ul className="mt-2 space-y-2 md:col-span-2">
                      {role.points.map((point) => (
                        <li
                          key={point}
                          className="relative pl-5 text-sm leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.6em] before:h-px before:w-2.5 before:bg-primary"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>

            <div className="mt-14 grid gap-12 md:grid-cols-2">
              <div>
                <p className="rule-label">Education</p>
                <ul className="mt-6 space-y-6">
                  {education.map((item) => (
                    <li key={item.school}>
                      <p className="font-serif text-lg font-semibold leading-snug">
                        {item.school}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.degree}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">{item.dates}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="rule-label">Toolkit</p>
                <ul className="mt-6 space-y-3">
                  {skills.map((skill) => (
                    <li key={skill} className="border-b border-border pb-3 text-sm">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
