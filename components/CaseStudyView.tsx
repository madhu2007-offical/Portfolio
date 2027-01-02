import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import type { ProjectCaseStudy } from "@/data/perez";

interface CaseStudyViewProps {
  project: ProjectCaseStudy;
  nextProject?: ProjectCaseStudy;
  inModal?: boolean;
}

export function CaseStudyView({
  project,
  nextProject,
  inModal = false,
}: CaseStudyViewProps) {
  const HeadingTag = inModal ? "h2" : "h1";

  return (
    <article className="bg-surface">
      {/* Peach header band */}
      <div className={`bg-peach ${inModal ? "px-6 py-10 sm:px-10 sm:py-12" : "pt-28 pb-14 sm:pt-36 sm:pb-16"}`}>
        <div className={inModal ? "" : "mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-12"}>
          {!inModal && (
            <Link
              href="/#work"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-ink/80 transition-colors duration-150 hover:text-ink"
            >
              <span aria-hidden="true">&larr;</span>
              <span>Back to My Work</span>
            </Link>
          )}

          <p className="text-xs font-bold tracking-[0.14em] text-amber-deep uppercase">
            Case Study
          </p>

          <HeadingTag className="mt-3 max-w-[20ch] font-display text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-ink">
            {project.title}
          </HeadingTag>

          <p className="mt-4 max-w-[60ch] text-base leading-[1.7] text-ink/75 sm:text-lg">
            {project.summary}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/15 pt-6 sm:grid-cols-4">
            <div>
              <dt className="text-xs font-semibold tracking-[0.08em] text-muted uppercase">
                Client
              </dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                {project.client}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.08em] text-muted uppercase">
                Role
              </dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.08em] text-muted uppercase">
                Category
              </dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                {project.category}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.08em] text-muted uppercase">
                Year
              </dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                {project.year}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Body content */}
      <div className={inModal ? "space-y-12 px-6 py-10 sm:px-10 sm:py-12" : "mx-auto w-full max-w-[1160px] space-y-16 px-5 py-14 sm:px-8 sm:py-20 lg:px-12"}>
        {/* Side-by-side device showcase mockups on amber background card */}
        <div className="rounded-3xl bg-amber p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7">
            <div className="overflow-hidden rounded-2xl bg-surface shadow-sm">
              <Image
                src={project.showcaseImages[0]}
                alt={`${project.title} primary screen showcase`}
                width={960}
                height={720}
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl bg-surface shadow-sm">
              <Image
                src={project.showcaseImages[1]}
                alt={`${project.title} secondary interface showcase`}
                width={960}
                height={720}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Overview section */}
        <section className="grid grid-cols-1 gap-8 border-b border-line pb-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-ink sm:text-3xl">
              Overview
            </h3>
          </div>
          <div className="space-y-5 lg:col-span-8">
            {project.overview.map((paragraph, idx) => (
              <p key={idx} className="text-base leading-[1.8] text-muted">
                {paragraph}
              </p>
            ))}

            <div className="grid grid-cols-1 gap-4 pt-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-soft p-6">
                <p className="text-xs font-bold tracking-[0.12em] text-amber-deep uppercase">
                  Challenge
                </p>
                <p className="mt-2 text-sm leading-[1.7] text-ink/85">
                  {project.challenge}
                </p>
              </div>
              <div className="rounded-2xl bg-soft p-6">
                <p className="text-xs font-bold tracking-[0.12em] text-amber-deep uppercase">
                  Solution
                </p>
                <p className="mt-2 text-sm leading-[1.7] text-ink/85">
                  {project.solution}
                </p>
              </div>
            </div>

            <ul className="space-y-2.5 pt-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-medium leading-[1.6] text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full bg-amber"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Typography & Color section */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-ink sm:text-3xl">
              Typography
            </h3>
            <p className="mt-3 text-sm leading-[1.7] text-muted">
              {project.typography.notes}
            </p>
            <div className="mt-5 space-y-1 text-sm text-ink">
              <p>
                <span className="text-muted">Headings:</span>{" "}
                <span className="font-semibold">{project.typography.headingFont}</span>
              </p>
              <p>
                <span className="text-muted">Body:</span>{" "}
                <span className="font-semibold">{project.typography.bodyFont}</span>
              </p>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-8">
            <div className="divide-y divide-line rounded-2xl border border-line bg-soft-alt px-6 py-2">
              {project.typography.scale.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="text-xs font-bold tracking-[0.08em] text-amber-deep uppercase">
                      {row.label}
                    </p>
                    <p className="text-xs text-muted">{row.size}</p>
                  </div>
                  <p className="font-display text-xl font-bold text-ink sm:text-2xl">
                    {row.sample}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <p className="mb-3 text-xs font-bold tracking-[0.1em] text-muted uppercase">
                Color Palette
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.palette.map((swatch) => (
                  <div
                    key={swatch.hex}
                    className="overflow-hidden rounded-xl border border-line bg-surface"
                  >
                    <div
                      className="h-14 w-full"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div className="p-2.5">
                      <p className="text-xs font-bold text-ink">{swatch.name}</p>
                      <p className="text-[11px] text-muted">{swatch.hex}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Next project link */}
        {nextProject && !inModal && (
          <div className="border-t border-line pt-10">
            <Link
              href={`/work/${nextProject.slug}`}
              className="card-lift group flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-soft p-7 hover:bg-peach"
            >
              <div>
                <p className="text-xs font-bold tracking-[0.12em] text-amber-deep uppercase">
                  Next Case Study
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold tracking-[-0.02em] text-ink sm:text-3xl">
                  {nextProject.title}
                </p>
              </div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white transition-colors duration-200 group-hover:bg-amber group-hover:text-ink">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
