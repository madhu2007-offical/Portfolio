"use client";

import Link from "next/link";
import { useEffect } from "react";
import { CaseStudyView } from "@/components/CaseStudyView";
import { ArrowUpRight, CloseIcon } from "@/components/icons";
import type { ProjectCaseStudy } from "@/data/perez";

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) {
      return;
    }

    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = original;
      document.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-5 lg:p-8">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="modal-backdrop-animate fixed inset-0 bg-ink/65 backdrop-blur-[2px]"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} case study`}
        className="modal-content-animate relative z-10 flex h-[100dvh] w-full max-w-[1040px] flex-col overflow-hidden bg-surface sm:h-auto sm:max-h-[90vh] sm:rounded-3xl"
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line bg-surface px-5 py-3.5 sm:px-8">
          <Link
            href={`/work/${project.slug}`}
            className="btn-tactile inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.08em] text-ink uppercase hover:text-amber-deep"
          >
            <span>Open full page</span>
            <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-soft text-ink transition-colors duration-150 hover:bg-ink hover:text-white"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <CaseStudyView project={project} inModal />
        </div>
      </div>
    </div>
  );
}
