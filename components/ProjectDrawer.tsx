"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useRef } from "react";
import { ProjectCaseFile } from "@/components/ProjectCaseFile";
import type { SanitizedProject } from "@/lib/projects";

interface ProjectDrawerProps {
  project: SanitizedProject;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
  ).filter((el) => {
    const style = window.getComputedStyle(el);
    return style.visibility !== "hidden" && style.display !== "none";
  });
}

export function ProjectDrawer({ project }: ProjectDrawerProps) {
  const router = useRouter();
  const headingId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const handleClose = useCallback(() => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.replace("/#work");
    }
  }, [router]);

  useEffect(() => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = getFocusableElements(dialogRef.current);
        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && (active === first || active === dialogRef.current)) {
          event.preventDefault();
          last.focus();
        } else if (!dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    const slug = project.slug;
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;

      const returnTarget = previousFocusRef.current;
      if (returnTarget && returnTarget.isConnected) {
        returnTarget.focus();
      } else {
        const selector = `[data-project-link="${CSS.escape(slug)}"]`;
        document.querySelector<HTMLElement>(selector)?.focus();
      }
    };
  }, [handleClose, project.slug]);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={handleClose}
        className="fixed inset-0 bg-[#05070B]/80"
      />

      {/* Side drawer on desktop, full-screen view on mobile */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        className="relative z-10 flex h-[100dvh] w-full flex-col bg-base md:max-w-[720px] md:border-l md:border-rule"
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-rule bg-base px-5 py-4 sm:px-8">
          <span className="min-w-0 truncate font-mono text-[11px] font-medium tracking-[0.1em] text-muted">
            /work/{project.slug}
          </span>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClose}
            aria-label="Close case file"
            className="rounded-[2px] border border-rule px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.1em] text-primary uppercase transition-colors duration-150 hover:border-gold hover:text-gold"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-7 sm:px-8 sm:py-9">
          <ProjectCaseFile
            project={project}
            standalone={false}
            headingId={headingId}
          />
        </div>
      </div>
    </div>
  );
}
