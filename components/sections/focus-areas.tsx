const principles = [
  {
    title: "Start from the decision",
    description:
      "Every engagement and build begins with the question a client or executive actually has to answer, not with the data that happens to be available.",
  },
  {
    title: "Structure before analysis",
    description:
      "Clear problem framing, process maps and control logic come first, so the analysis that follows is defensible and easy to communicate.",
  },
  {
    title: "Models that hold up",
    description:
      "Financial models, statistical methods and machine learning, applied with discipline, with assumptions stated and limitations surfaced.",
  },
  {
    title: "Ship what gets used",
    description:
      "Recommendations and tools are delivered in a form people adopt, from board-ready briefings to production applications.",
  },
];

export function FocusAreas() {
  return (
    <section className="border-b border-border bg-ink text-white">
      <div className="container mx-auto px-4 py-20 md:px-6 md:py-24">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
            How I work
          </p>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            Rigor of a consultant, toolkit of an engineer
          </h2>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {principles.map((item, index) => (
            <div key={item.title} className="border-t border-white/20 pt-6">
              <p className="font-serif text-sm text-white/50">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-serif text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
