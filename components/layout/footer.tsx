import Link from "next/link";

const links = [
  { href: "https://www.linkedin.com/in/jonathanischneider/", label: "LinkedIn", external: true },
  { href: "https://github.com/jschnei3-s", label: "GitHub", external: true },
  { href: "/resume.pdf", label: "Résumé", external: true },
  { href: "/thinking", label: "Perspective", external: false },
  { href: "https://jsphotography629.squarespace.com/", label: "Photography", external: true },
];

export function Footer() {
  return (
    <footer className="bg-background">
      <div className="container mx-auto px-4 py-16 md:px-6 md:py-20">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow">Contact</p>
            <p className="mt-4 max-w-xl font-serif text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Open to conversations on finance transformation, risk and applied analytics.
            </p>
            <a
              href="mailto:yoniyschneider@gmail.com"
              className="mt-6 inline-block text-lg font-medium text-primary underline-offset-4 hover:underline"
            >
              yoniyschneider@gmail.com
            </a>
          </div>
          <nav className="md:col-span-4 md:col-start-9 md:self-end">
            <ul className="border-t border-border">
              {links.map((link) => (
                <li key={link.label} className="border-b border-border">
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between py-3 text-sm font-medium transition-colors hover:text-primary"
                    >
                      {link.label}
                      <span aria-hidden="true" className="text-muted-foreground">↗</span>
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="flex items-center justify-between py-3 text-sm font-medium transition-colors hover:text-primary"
                    >
                      {link.label}
                      <span aria-hidden="true" className="text-muted-foreground">→</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Jonathan Schneider</p>
          <p>New York, NY</p>
        </div>
      </div>
    </footer>
  );
}
