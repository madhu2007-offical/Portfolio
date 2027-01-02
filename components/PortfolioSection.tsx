"use client";

import Image from "next/image";
import { useState } from "react";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { siteData, type ProjectCaseStudy } from "@/data/perez";

export function PortfolioSection() {
  const [selected, setSelected] = useState<ProjectCaseStudy | null>(null);

  return (
    <section id="work" className="bg-surface py-16 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-12">
        {/* Centered bold heading with amber highlight dot */}
        <Reveal className="text-center">
          <p className="text-sm font-bold tracking-[0.08em] text-amber-deep uppercase">
            Portfolio
          </p>
          <h2 className="mt-2 font-display text-[clamp(2.1rem,4.6vw,3.8rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-ink">
            <span className="relative inline-block">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 -right-3 -z-10 h-11 w-11 rounded-full bg-amber/80 sm:-right-4 sm:h-14 sm:w-14"
              />
              My recent work
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-base leading-[1.7] text-muted">
            Selected product interfaces, dashboards, mobile apps, and brand
            systems crafted with clarity and intent.
          </p>
        </Reveal>

        {/* Multi-column responsive editorial grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-12">
          {siteData.projects.map((project, index) => {
            const spanClass =
              index === 0 || index === 5
                ? "lg:col-span-7"
                : index === 1 || index === 4
                  ? "lg:col-span-5"
                  : "lg:col-span-6";

            return (
              <Reveal key={project.slug} delay={(index % 3) * 70} className={spanClass}>
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="card-lift group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-soft text-left hover:border-amber"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-soft-alt">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={960}
                      height={720}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <div className="pointer-events-none absolute inset-x-5 bottom-5 flex translate-y-3 items-end justify-between gap-4 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
                      <div>
                        <p className="text-xs font-semibold tracking-[0.08em] text-amber uppercase">
                          {project.category}
                        </p>
                        <p className="mt-0.5 font-display text-xl font-bold text-white">
                          View Case Study
                        </p>
                      </div>
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber text-ink">
                        <ArrowUpRight className="arrow-nudge h-5 w-5" />
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 bg-surface px-5 py-4 sm:px-6 sm:py-5">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold tracking-[0.06em] text-muted uppercase">
                        {project.category}
                      </p>
                      <h3 className="mt-1 truncate font-display text-lg font-bold tracking-[-0.015em] text-ink transition-colors duration-150 group-hover:text-amber-deep sm:text-xl">
                        {project.title}
                      </h3>
                    </div>

                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-soft text-ink transition-colors duration-200 group-hover:border-amber group-hover:bg-amber">
                      <ArrowUpRight className="arrow-nudge h-4 w-4" />
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
