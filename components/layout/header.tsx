import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navItems = [
  { href: "/#projects", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/thinking", label: "Perspective" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="font-serif text-xl font-semibold tracking-tight">
            Jonathan Schneider
          </span>
          <span className="hidden text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground lg:inline">
            Consulting · Finance · Analytics
          </span>
        </Link>
        <div className="flex items-center gap-1 md:gap-2">
          <nav className="hidden items-center md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://jsphotography629.squarespace.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Photography
            </a>
          </nav>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 hidden border border-foreground/80 px-4 py-1.5 text-sm font-semibold transition-colors hover:bg-foreground hover:text-background sm:inline-flex"
          >
            Résumé
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
