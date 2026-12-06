import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

const paragraphs = [
  "I'm interested in using analytics to better understand how businesses, markets, and people make decisions. What I enjoy most is taking complex or messy information, identifying meaningful patterns, and turning it into insights that are actually actionable.",
  "My projects usually sit at the intersection of data, strategy, and real-world problem solving, with a particular interest in finance, risk, operations, and emerging technologies.",
  "I'm less interested in analytics for the sake of complexity, and more interested in work that helps explain behavior, improve decisions, and create practical impact.",
];

export function ThinkingContent() {
  return (
    <article className="border-b border-border">
      <div className="container mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to portfolio
        </Link>

        <p className="eyebrow mt-12">Perspective</p>
        <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          How I approach problems
        </h1>

        <div className="mt-10 space-y-6 font-serif text-xl leading-relaxed text-foreground/85">
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <div className="mt-14 border-t border-border pt-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 bg-foreground px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
          >
            View selected work
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
