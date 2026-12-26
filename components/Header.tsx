import Link from "next/link";
import { portfolio } from "@/data/portfolio";
import { getVisibleProjects } from "@/lib/projects";

export function Header() {
  const hasWork = getVisibleProjects().length > 0;

  return (
    <header className="border-b border-rule bg-base">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="min-w-0 font-mono text-xs font-medium tracking-[0.14em] text-primary uppercase transition-colors duration-150 hover:text-gold"
        >
          {portfolio.profile.brand}
        </Link>

        {hasWork && (
          <nav aria-label="Primary">
            <Link
              href="/#work"
              className="font-mono text-xs font-medium tracking-[0.12em] text-muted uppercase underline decoration-rule underline-offset-4 transition-colors duration-150 hover:text-gold hover:decoration-gold"
            >
              Work
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
