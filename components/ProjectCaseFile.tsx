"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import type { FailureLabEntry } from "@/data/portfolio";
import {
  getProjectLinkItems,
  getProjectTabs,
  getStatusAccentClasses,
  type CaseFileTabId,
  type SanitizedProject,
} from "@/lib/projects";

interface ProjectCaseFileProps {
  project: SanitizedProject;
  /** True when rendered on the dedicated /work/[slug] page, false inside the drawer. */
  standalone?: boolean;
  headingId?: string;
}

const FAILURE_LAB_FIELDS: ReadonlyArray<{
  key: keyof FailureLabEntry;
  label: string;
}> = [
  { key: "initialIssue", label: "Initial Issue" },
  { key: "rootCause", label: "Root Cause" },
  { key: "firstApproach", label: "First Approach" },
  { key: "alternativeConsidered", label: "Alternative Considered" },
  { key: "pivot", label: "Pivot" },
  { key: "outcome", label: "Outcome" },
  { key: "lesson", label: "Lesson" },
];

export function ProjectCaseFile({
  project,
  standalone = false,
  headingId,
}: ProjectCaseFileProps) {
  const baseId = useId();
  const tabs = getProjectTabs(project);
  const [activeTab, setActiveTab] = useState<CaseFileTabId>(
    tabs[0]?.id ?? "problem"
  );
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const currentTab = tabs.some((tab) => tab.id === activeTab)
    ? activeTab
    : (tabs[0]?.id ?? "problem");

  const projectLinks = getProjectLinkItems(project.links);
  const HeadingTag = standalone ? "h1" : "h2";

  function focusTab(index: number) {
    const target = tabs[index];
    if (!target) {
      return;
    }

    setActiveTab(target.id);
    tabRefs.current[target.id]?.focus();
  }

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        focusTab((index + 1) % tabs.length);
        break;
      case "ArrowLeft":
        event.preventDefault();
        focusTab((index - 1 + tabs.length) % tabs.length);
        break;
      case "Home":
        event.preventDefault();
        focusTab(0);
        break;
      case "End":
        event.preventDefault();
        focusTab(tabs.length - 1);
        break;
    }
  }

  return (
    <div className="min-w-0">
      {standalone && (
        <div className="mb-8">
          <Link
            href="/#work"
            className="font-mono text-xs font-medium tracking-[0.1em] text-muted uppercase underline decoration-rule underline-offset-4 transition-colors duration-150 hover:text-gold hover:decoration-gold"
          >
            &lt;- Back to Work
          </Link>
        </div>
      )}

      {project.isDevSample && (
        <p className="mb-6 rounded-[2px] border border-gold/45 bg-charcoal px-3 py-2 font-mono text-[11px] leading-relaxed tracking-[0.08em] text-gold uppercase">
          Local dev sample — excluded from production builds
        </p>
      )}

      {/* Case file header metadata */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span
            className={`inline-block rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.1em] uppercase ${getStatusAccentClasses(
              project.status
            )}`}
          >
            {project.status}
          </span>

          {project.categoryTags.length > 0 && (
            <ul
              aria-label="Category tags"
              className="flex flex-wrap items-center gap-x-3 gap-y-1"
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

        <HeadingTag
          id={headingId}
          className="break-words font-display text-[clamp(1.6rem,3.4vw,2.4rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-primary"
        >
          {project.title}
        </HeadingTag>

        <p className="max-w-[62ch] text-base leading-[1.65] text-muted">
          {project.summary}
        </p>

        <dl className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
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
      </div>

      {/* Tabs */}
      {tabs.length > 0 && (
        <div className="mt-9">
          <div
            role="tablist"
            aria-label="Case file sections"
            className="flex flex-wrap gap-x-5 gap-y-1 border-b border-rule"
          >
            {tabs.map((tab, index) => {
              const isSelected = tab.id === currentTab;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`${baseId}-panel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`-mb-px border-b-2 px-0.5 py-3 font-mono text-[11px] font-medium tracking-[0.1em] uppercase transition-colors duration-150 ${
                    isSelected
                      ? "border-gold text-primary"
                      : "border-transparent text-muted hover:border-rule hover:text-primary"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Active panel */}
          <div
            role="tabpanel"
            id={`${baseId}-panel-${currentTab}`}
            aria-labelledby={`${baseId}-tab-${currentTab}`}
            tabIndex={0}
            className="pt-7"
          >
            {currentTab === "problem" && (
              <dl className="divide-y divide-rule border-b border-rule">
                {(
                  [
                    { label: "Problem", value: project.problem.problem },
                    {
                      label: "Who It Affects",
                      value: project.problem.whoItAffects,
                    },
                    {
                      label: "Why It Matters",
                      value: project.problem.whyItMatters,
                    },
                    {
                      label: "Constraints",
                      value: project.problem.constraints,
                    },
                    {
                      label: "Intended Outcome",
                      value: project.problem.intendedOutcome,
                    },
                  ] as const
                )
                  .filter((item) => Boolean(item.value))
                  .map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-1 gap-1.5 py-4 first:pt-0 sm:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] sm:gap-6"
                    >
                      <dt className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                        {item.label}
                      </dt>
                      <dd className="text-sm leading-[1.7] text-primary">
                        {item.value}
                      </dd>
                    </div>
                  ))}
              </dl>
            )}

            {currentTab === "architecture" && (
              <div className="space-y-6">
                <ArchitectureDiagram
                  components={project.architecture.components}
                  dataFlow={project.architecture.dataFlow}
                />

                {project.architecture.notes && (
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                      Notes
                    </p>
                    <p className="max-w-[62ch] text-sm leading-[1.7] text-primary">
                      {project.architecture.notes}
                    </p>
                  </div>
                )}
              </div>
            )}

            {currentTab === "failure-lab" && (
              <div className="space-y-8">
                {project.failureLab.map((entry, idx) => (
                  <div
                    key={idx}
                    className={idx > 0 ? "border-t border-rule pt-8" : ""}
                  >
                    {project.failureLab.length > 1 && (
                      <p className="mb-4 font-mono text-[11px] font-medium tracking-[0.12em] text-gold uppercase">
                        Entry {String(idx + 1).padStart(2, "0")}
                      </p>
                    )}

                    <dl className="divide-y divide-rule border-b border-rule">
                      {FAILURE_LAB_FIELDS.map(({ key, label }) => {
                        const value = entry[key];
                        if (!value) {
                          return null;
                        }

                        return (
                          <div
                            key={key}
                            className="grid grid-cols-1 gap-1.5 py-4 first:pt-0 sm:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] sm:gap-6"
                          >
                            <dt className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                              {label}
                            </dt>
                            <dd className="text-sm leading-[1.7] text-primary">
                              {value}
                            </dd>
                          </div>
                        );
                      })}
                    </dl>
                  </div>
                ))}
              </div>
            )}

            {currentTab === "evidence" && (
              <div className="space-y-8">
                {projectLinks.length > 0 && (
                  <div className="space-y-3">
                    <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                      Links
                    </p>
                    <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
                      {projectLinks.map((link) => (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-primary underline decoration-rule underline-offset-4 transition-colors duration-150 hover:text-gold hover:decoration-gold"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.evidence.results.length > 0 && (
                  <div className="space-y-3">
                    <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                      Results
                    </p>
                    <ul className="space-y-2.5 border-t border-rule pt-3">
                      {project.evidence.results.map((result, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm leading-[1.65] text-primary"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-0.5 font-mono text-xs text-gold"
                          >
                            -
                          </span>
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.evidence.screenshots.length > 0 && (
                  <div className="space-y-4">
                    <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                      Screenshots
                    </p>
                    <div className="space-y-5">
                      {project.evidence.screenshots.map((shot, idx) => (
                        <figure key={`${shot.src}-${idx}`} className="space-y-2">
                          <Image
                            src={shot.src}
                            alt={shot.alt}
                            width={1200}
                            height={675}
                            unoptimized
                            className="h-auto w-full rounded-[2px] border border-rule bg-navy"
                          />
                          {shot.caption && (
                            <figcaption className="text-xs leading-relaxed text-muted">
                              {shot.caption}
                            </figcaption>
                          )}
                        </figure>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
