import Link from "next/link";
import {
  getProjectLinkItems,
  getStatusAccentClasses,
  getVisibleProjects,
} from "@/lib/projects";

export function WorkSection() {
  const projects = getVisibleProjects();

  if (projects.length === 0) {
    return null;
  }

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12"
    >
      <div className="border-t border-rule pt-10 sm:pt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-rule pb-5">
          <h2
            id="work-heading"
            className="font-display text-2xl font-semibold tracking-[-0.02em] text-primary sm:text-3xl"
          >
            Work
          </h2>
          <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
            {String(projects.length).padStart(2, "0")}{" "}
            {projects.length === 1 ? "Case File" : "Case Files"}
          </p>
        </div>

        <ol className="divide-y divide-rule border-b border-rule">
          {projects.map((project, index) => {
            const links = getProjectLinkItems(project.links);
            const caseLabel = project.isDevSample
              ? "SAMPLE"
              : String(index + 1).padStart(2, "0");

            return (
              <li
                key={project.slug}
                className="py-7 sm:py-9"
              >
                <article className="grid grid-cols-1 gap-y-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] lg:gap-x-10">
                  {/* Left rail metadata */}
                  <div className="min-w-0 space-y-3">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                        {caseLabel}
                      </span>
                      <span
                        className={`inline-block rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.1em] uppercase ${getStatusAccentClasses(
                          project.status
                        )}`}
                      >
                        {project.status}
                      </span>
                    </div>

                    {project.categoryTags.length > 0 && (
                      <ul
                        aria-label="Category tags"
                        className="flex flex-wrap gap-x-3 gap-y-1"
                      >
                        {project.categoryTags.map((tag) => (
                          <li
                            key={tag}
                            className="font-mono text-[11px] tracking-[0.06em] text-muted"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Right main row */}
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-primary sm:text-2xl">
                      <Link
                        href={`/work/${project.slug}`}
                        scroll={false}
                        data-project-link={project.slug}
                        className="group inline-flex max-w-full flex-wrap items-baseline gap-x-2 break-words transition-colors duration-150 hover:text-gold"
                      >
                        <span className="underline decoration-rule underline-offset-4 transition-colors duration-150 group-hover:decoration-gold">
                          {project.title}
                        </span>
                        <span
                          aria-hidden="true"
                          className="font-mono text-sm text-muted transition-colors duration-150 group-hover:text-gold"
                        >
                          -&gt;
                        </span>
                      </Link>
                    </h3>

                    <p className="mt-2.5 max-w-[62ch] text-sm leading-[1.65] text-muted sm:text-[15px]">
                      {project.summary}
                    </p>

                    <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="min-w-0">
                        <dt className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                          Contribution
                        </dt>
                        <dd className="mt-1 text-sm leading-[1.6] text-primary">
                          {project.contribution}
                        </dd>
                      </div>

                      {project.tech.length > 0 && (
                        <div className="min-w-0">
                          <dt className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                            Tech
                          </dt>
                          <dd className="mt-1 text-sm leading-[1.6] text-primary">
                            {project.tech.join(", ")}
                          </dd>
                        </div>
                      )}
                    </dl>

                    {links.length > 0 && (
                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                        {links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary underline decoration-rule underline-offset-4 transition-colors duration-150 hover:text-gold hover:decoration-gold"
                          >
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
