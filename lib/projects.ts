import {
  portfolio,
  type ArchitectureComponent,
  type ArchitectureFlowEdge,
  type FailureLabEntry,
  type Project,
  type ProjectLinks,
  type ProjectProblem,
  type ProjectScreenshot,
  type ProjectStatus,
} from "@/data/portfolio";
import { cleanList, cleanText } from "@/lib/helpers";

export type CaseFileTabId = "problem" | "architecture" | "failure-lab" | "evidence";

export interface SanitizedProject extends Project {
  slug: string;
  title: string;
  summary: string;
  status: ProjectStatus;
  contribution: string;
  categoryTags: string[];
  tech: string[];
  links: ProjectLinks;
  problem: ProjectProblem & { problem: string };
  architecture: {
    components: ArchitectureComponent[];
    dataFlow: ArchitectureFlowEdge[];
    notes?: string;
  };
  failureLab: FailureLabEntry[];
  evidence: {
    screenshots: ProjectScreenshot[];
    results: string[];
  };
}

export interface ProjectTabDefinition {
  id: CaseFileTabId;
  label: string;
}

const VALID_STATUSES: readonly ProjectStatus[] = [
  "Shipped",
  "Prototype",
  "R&D",
  "In Progress",
];

function isValidStatus(value: string | undefined): value is ProjectStatus {
  return Boolean(value && VALID_STATUSES.includes(value as ProjectStatus));
}

function sanitizeLinks(raw?: ProjectLinks): ProjectLinks {
  return {
    repo: cleanText(raw?.repo),
    demo: cleanText(raw?.demo),
    docs: cleanText(raw?.docs),
  };
}

function sanitizeProblem(
  raw?: ProjectProblem
): (ProjectProblem & { problem: string }) | null {
  const problem = cleanText(raw?.problem);
  if (!problem) {
    return null;
  }

  return {
    problem,
    whoItAffects: cleanText(raw?.whoItAffects),
    whyItMatters: cleanText(raw?.whyItMatters),
    constraints: cleanText(raw?.constraints),
    intendedOutcome: cleanText(raw?.intendedOutcome),
  };
}

function sanitizeArchitecture(raw?: Project["architecture"]): {
  components: ArchitectureComponent[];
  dataFlow: ArchitectureFlowEdge[];
  notes?: string;
} {
  const components = (raw?.components ?? [])
    .map((item) => {
      const id = cleanText(item.id);
      const name = cleanText(item.name);
      if (!id || !name) {
        return null;
      }

      const role = cleanText(item.role);
      return role ? { id, name, role } : { id, name };
    })
    .filter((item): item is ArchitectureComponent => item !== null);

  const validIds = new Set(components.map((item) => item.id));

  const dataFlow = (raw?.dataFlow ?? [])
    .map((edge) => {
      const from = cleanText(edge.from);
      const to = cleanText(edge.to);
      if (!from || !to || !validIds.has(from) || !validIds.has(to)) {
        return null;
      }

      const label = cleanText(edge.label);
      return label ? { from, to, label } : { from, to };
    })
    .filter((edge): edge is ArchitectureFlowEdge => edge !== null);

  return {
    components,
    dataFlow,
    notes: cleanText(raw?.notes),
  };
}

function sanitizeFailureLab(raw?: FailureLabEntry[]): FailureLabEntry[] {
  return (raw ?? [])
    .map((entry) => {
      const cleaned: FailureLabEntry = {
        initialIssue: cleanText(entry.initialIssue),
        rootCause: cleanText(entry.rootCause),
        firstApproach: cleanText(entry.firstApproach),
        alternativeConsidered: cleanText(entry.alternativeConsidered),
        pivot: cleanText(entry.pivot),
        outcome: cleanText(entry.outcome),
        lesson: cleanText(entry.lesson),
      };

      const hasAnyField = Object.values(cleaned).some(Boolean);
      return hasAnyField ? cleaned : null;
    })
    .filter((entry): entry is FailureLabEntry => entry !== null);
}

function sanitizeEvidence(raw?: Project["evidence"]): {
  screenshots: ProjectScreenshot[];
  results: string[];
} {
  const screenshots = (raw?.screenshots ?? [])
    .map((shot) => {
      const src = cleanText(shot.src);
      const alt = cleanText(shot.alt);
      if (!src || !alt) {
        return null;
      }

      const caption = cleanText(shot.caption);
      return caption ? { src, alt, caption } : { src, alt };
    })
    .filter((shot): shot is ProjectScreenshot => shot !== null);

  return {
    screenshots,
    results: cleanList(raw?.results),
  };
}

/**
 * A project is publishable only when its slug, title, summary, status,
 * contribution, and problem statement are all configured (non-empty, non-TODO).
 * Dev sample entries are strictly excluded from production builds.
 */
export function sanitizeProject(raw: Project): SanitizedProject | null {
  if (raw.isDevSample && process.env.NODE_ENV === "production") {
    return null;
  }

  const slug = cleanText(raw.slug);
  const title = cleanText(raw.title);
  const summary = cleanText(raw.summary);
  const status = cleanText(raw.status);
  const contribution = cleanText(raw.contribution);
  const problem = sanitizeProblem(raw.problem);

  if (
    !slug ||
    !title ||
    !summary ||
    !isValidStatus(status) ||
    !contribution ||
    !problem
  ) {
    return null;
  }

  return {
    slug,
    title,
    summary,
    status,
    contribution,
    categoryTags: cleanList(raw.categoryTags),
    tech: cleanList(raw.tech),
    links: sanitizeLinks(raw.links),
    problem,
    architecture: sanitizeArchitecture(raw.architecture),
    failureLab: sanitizeFailureLab(raw.failureLab),
    evidence: sanitizeEvidence(raw.evidence),
    isDevSample: Boolean(raw.isDevSample),
  };
}

export function getVisibleProjects(): SanitizedProject[] {
  return portfolio.projects
    .map((project) => sanitizeProject(project))
    .filter((project): project is SanitizedProject => project !== null);
}

export function getVisibleProjectBySlug(
  slug: string
): SanitizedProject | undefined {
  return getVisibleProjects().find((project) => project.slug === slug);
}

export function getProjectLinkItems(
  links: ProjectLinks
): Array<{ label: string; href: string }> {
  const items: Array<{ label: string; href: string }> = [];

  if (links.repo) {
    items.push({ label: "Repo", href: links.repo });
  }
  if (links.demo) {
    items.push({ label: "Demo", href: links.demo });
  }
  if (links.docs) {
    items.push({ label: "Docs", href: links.docs });
  }

  return items;
}

export function getProjectTabs(
  project: SanitizedProject
): ProjectTabDefinition[] {
  const tabs: ProjectTabDefinition[] = [];

  // Problem tab always exists for a publishable project because `problem.problem` is required.
  if (Object.values(project.problem).some(Boolean)) {
    tabs.push({ id: "problem", label: "Problem" });
  }

  const hasArchitecture =
    project.architecture.components.length > 0 ||
    project.architecture.dataFlow.length > 0 ||
    Boolean(project.architecture.notes);
  if (hasArchitecture) {
    tabs.push({ id: "architecture", label: "Architecture" });
  }

  if (project.failureLab.length > 0) {
    tabs.push({ id: "failure-lab", label: "Failure Lab" });
  }

  const hasEvidence =
    getProjectLinkItems(project.links).length > 0 ||
    project.evidence.screenshots.length > 0 ||
    project.evidence.results.length > 0;
  if (hasEvidence) {
    tabs.push({ id: "evidence", label: "Evidence" });
  }

  return tabs;
}

export function getStatusAccentClasses(status: ProjectStatus): string {
  switch (status) {
    case "Shipped":
      return "text-emerald border-emerald/45";
    case "Prototype":
      return "text-gold border-gold/45";
    case "R&D":
      return "text-violet border-violet/45";
    case "In Progress":
      return "text-slate-blue border-slate-blue/45";
  }
}
