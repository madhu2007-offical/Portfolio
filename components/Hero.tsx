import { portfolio } from "@/data/portfolio";
import { formatEmailHref, isConfigured } from "@/lib/helpers";

interface ProfileLink {
  label: string;
  href: string;
  external: boolean;
}

function getConfiguredLinks(): ProfileLink[] {
  const { links } = portfolio;
  const items: ProfileLink[] = [];

  if (isConfigured(links.github)) {
    items.push({ label: "GitHub", href: links.github, external: true });
  }
  if (isConfigured(links.linkedin)) {
    items.push({ label: "LinkedIn", href: links.linkedin, external: true });
  }
  if (isConfigured(links.resume)) {
    items.push({ label: "Resume", href: links.resume, external: true });
  }
  if (isConfigured(links.email)) {
    items.push({
      label: "Email",
      href: formatEmailHref(links.email),
      external: false,
    });
  }

  return items;
}

export function Hero() {
  const { profile } = portfolio;
  const links = getConfiguredLinks();
  const hasStatus = isConfigured(profile.status);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-[minmax(0,3fr)_1px_minmax(0,8fr)] lg:gap-x-10 lg:gap-y-0">
        {/* Main content appears first in DOM for mobile and screen-reader reading order */}
        <div className="min-w-0 lg:col-start-3 lg:row-start-1">
          <div className="space-y-1.5">
            <p className="font-display text-lg font-medium tracking-[-0.01em] text-gold sm:text-xl">
              {profile.name}
            </p>
            <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
              {profile.title}
            </p>
          </div>

          <h1
            id="hero-heading"
            className="mt-7 max-w-[20ch] break-words font-display text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-primary sm:mt-9"
          >
            {profile.headline}
          </h1>

          <p className="mt-5 max-w-[54ch] text-base leading-[1.65] text-muted sm:mt-6 sm:text-[17px]">
            {profile.supportingLine}
          </p>

          {links.length > 0 && (
            <nav
              aria-label="Profile links"
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-10"
            >
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="text-sm font-medium text-primary underline decoration-rule underline-offset-4 transition-colors duration-150 hover:text-gold hover:decoration-gold"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          )}
        </div>

        {/* Single thin vertical rule on desktop; horizontal divider on mobile */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-rule lg:col-start-2 lg:row-start-1 lg:h-auto lg:w-px"
        />

        {/* Case-file metadata rail (left column on desktop) */}
        <aside
          aria-label="Profile details"
          className="min-w-0 lg:col-start-1 lg:row-start-1 lg:pt-1"
        >
          <dl className="space-y-6">
            <div>
              <dt className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                Focus
              </dt>
              <dd className="mt-1.5 text-sm leading-[1.6] text-primary">
                {profile.focus}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                Education
              </dt>
              <dd className="mt-1.5 text-sm leading-[1.6] text-primary">
                {profile.educationSummary}
              </dd>
            </div>

            {hasStatus && (
              <div>
                <dt className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                  Status
                </dt>
                <dd className="mt-1.5 text-sm leading-[1.6] text-primary">
                  {profile.status}
                </dd>
              </div>
            )}
          </dl>
        </aside>
      </div>
    </section>
  );
}
