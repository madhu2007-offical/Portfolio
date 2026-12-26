import { portfolio } from "@/data/portfolio";
import { formatEmailHref, isConfigured } from "@/lib/helpers";

export function Footer() {
  const { profile, links } = portfolio;
  const year = new Date().getFullYear();

  const footerLinks = [
    isConfigured(links.github)
      ? { label: "GitHub", href: links.github, external: true }
      : null,
    isConfigured(links.linkedin)
      ? { label: "LinkedIn", href: links.linkedin, external: true }
      : null,
    isConfigured(links.resume)
      ? { label: "Resume", href: links.resume, external: true }
      : null,
    isConfigured(links.email)
      ? { label: "Email", href: formatEmailHref(links.email), external: false }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <footer className="border-t border-rule bg-base">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
          <span className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
            {profile.brand}
          </span>
          <span aria-hidden="true" className="text-rule">
            /
          </span>
          <span>
            &copy; {year} {profile.name}
          </span>
        </div>

        {footerLinks.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="text-xs text-muted underline decoration-rule underline-offset-4 transition-colors duration-150 hover:text-gold hover:decoration-gold"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </footer>
  );
}
