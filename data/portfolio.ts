export type AccentColor =
  | "gold"
  | "emerald"
  | "crimson"
  | "violet"
  | "slateBlue"
  | "cyan";

export type ProjectStatus = "Shipped" | "Prototype" | "R&D" | "In Progress";

export interface Profile {
  brand: string;
  name: string;
  title: string;
  headline: string;
  supportingLine: string;
  focus: string;
  educationSummary: string;
  status: string;
}

export interface PortfolioLinks {
  github: string;
  linkedin: string;
  resume: string;
  email: string;
}

export interface SkillItem {
  name: string;
  level?: string;
  notes?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  accent?: AccentColor;
  items: SkillItem[];
}

export interface FailureLabEntry {
  initialIssue?: string;
  rootCause?: string;
  firstApproach?: string;
  alternativeConsidered?: string;
  pivot?: string;
  outcome?: string;
  lesson?: string;
}

export interface ProjectLinks {
  repo?: string;
  demo?: string;
  docs?: string;
}

export interface ProjectProblem {
  problem?: string;
  whoItAffects?: string;
  whyItMatters?: string;
  constraints?: string;
  intendedOutcome?: string;
}

export interface ArchitectureComponent {
  id: string;
  name: string;
  role?: string;
}

export interface ArchitectureFlowEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ProjectArchitecture {
  components?: ArchitectureComponent[];
  dataFlow?: ArchitectureFlowEdge[];
  notes?: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

/**
 * Evidence reads repo, demo, and docs links from `project.links`
 * so those URLs are stored in a single place.
 */
export interface ProjectEvidence {
  screenshots?: ProjectScreenshot[];
  results?: string[];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  status?: ProjectStatus | "";
  categoryTags?: string[];
  tech?: string[];
  contribution?: string;
  links?: ProjectLinks;
  problem?: ProjectProblem;
  architecture?: ProjectArchitecture;
  failureLab?: FailureLabEntry[];
  evidence?: ProjectEvidence;
  /** Marks a sample entry shown strictly during local development (`next dev`). */
  isDevSample?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location?: string;
  startDate: string;
  endDate: string;
  summary?: string;
  highlights: string[];
  skills?: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  expectedGraduation?: string;
  notes?: string[];
}

export interface ResearchItem {
  id: string;
  title: string;
  venue?: string;
  date?: string;
  status?: string;
  abstract?: string;
  url?: string;
  tags?: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer?: string;
  date?: string;
  description?: string;
  url?: string;
}

export interface PortfolioData {
  profile: Profile;
  links: PortfolioLinks;
  skills: SkillCategory[];
  projects: Project[];
  experience: ExperienceItem[];
  education: EducationItem[];
  research: ResearchItem[];
  achievements: AchievementItem[];
}

/**
 * Clearly labelled sample case file for local testing ONLY (`next dev`).
 * Never included in production builds (`NODE_ENV === "production"`).
 */
const devSampleProject: Project = {
  slug: "dev-sample-case-file",
  title: "[SAMPLE] Sensor Drift Triage Pipeline",
  summary:
    "Local-only sample entry for testing the Work index, drawer, tabs, and keyboard navigation.",
  status: "Prototype",
  categoryTags: ["DEV SAMPLE", "ML Systems", "Diagnostics"],
  tech: ["Python", "PyTorch", "Pandas", "FastAPI"],
  contribution:
    "Sample contribution text — used only locally to verify row layout and publishability gating.",
  links: {
    repo: "https://example.com/sample-repo",
    demo: "https://example.com/sample-demo",
    docs: "https://example.com/sample-docs",
  },
  problem: {
    problem:
      "Placeholder problem description verifying that the Problem tab renders clearly on desktop and mobile.",
    whoItAffects:
      "Placeholder audience description (excluded from production builds).",
    whyItMatters:
      "Placeholder rationale verifying spacing and line-length readability.",
    constraints:
      "Placeholder constraints: local testing only, no invented metrics.",
    intendedOutcome:
      "Placeholder intended outcome showing the full five-field Problem layout.",
  },
  architecture: {
    components: [
      {
        id: "ingest",
        name: "Data Ingestion",
        role: "Receives raw input batches and validates schema.",
      },
      {
        id: "checks",
        name: "Drift Checks",
        role: "Scores feature distributions against baseline windows.",
      },
      {
        id: "report",
        name: "Triage Report",
        role: "Summarizes flagged anomalies for inspection.",
      },
    ],
    dataFlow: [
      { from: "ingest", to: "checks", label: "validated batch" },
      { from: "checks", to: "report", label: "drift scores" },
    ],
    notes:
      "Sample architecture notes rendered beneath the data-driven diagram.",
  },
  failureLab: [
    {
      initialIssue:
        "Sample issue: threshold alerts fired excessively during batch restarts.",
      rootCause:
        "Sample root cause: rolling window stats mixed partial warm-up batches with steady-state data.",
      firstApproach:
        "Sample first approach: raised global alert threshold across all features.",
      alternativeConsidered:
        "Sample alternative: separate per-feature static thresholds configured manually.",
      pivot:
        "Sample pivot: gated scoring on minimum batch completeness before comparing against baseline.",
      outcome:
        "Sample outcome: cleaner signal behavior during restarts (placeholder text, not a real metric).",
      lesson:
        "Sample lesson: separate data-readiness bugs from model/threshold tuning.",
    },
  ],
  evidence: {
    results: [
      "Local sample item demonstrating the Evidence tab reading repo/demo/docs from project.links.",
      "This entire entry is stripped when building for production.",
    ],
  },
  isDevSample: true,
};

const realProjects: Project[] = [
  // Project 1 — TODO: Fill in required fields (slug, title, summary, status, contribution, problem.problem) to publish.
  {
    slug: "",
    title: "",
    summary: "",
    status: "",
    categoryTags: [],
    tech: [],
    contribution: "",
    links: {
      repo: "",
      demo: "",
      docs: "",
    },
    problem: {
      problem: "",
      whoItAffects: "",
      whyItMatters: "",
      constraints: "",
      intendedOutcome: "",
    },
    architecture: {
      components: [],
      dataFlow: [],
      notes: "",
    },
    failureLab: [],
    evidence: {
      screenshots: [],
      results: [],
    },
  },
  // Project 2 — TODO: Fill in required fields (slug, title, summary, status, contribution, problem.problem) to publish.
  {
    slug: "",
    title: "",
    summary: "",
    status: "",
    categoryTags: [],
    tech: [],
    contribution: "",
    links: {
      repo: "",
      demo: "",
      docs: "",
    },
    problem: {
      problem: "",
      whoItAffects: "",
      whyItMatters: "",
      constraints: "",
      intendedOutcome: "",
    },
    architecture: {
      components: [],
      dataFlow: [],
      notes: "",
    },
    failureLab: [],
    evidence: {
      screenshots: [],
      results: [],
    },
  },
];

export const portfolio: PortfolioData = {
  profile: {
    brand: "MADHUMITHA.SYS",
    name: "Madhumitha Komarasamy",
    title: "AI/ML Engineer | Computer Science Undergraduate",
    headline: "I build intelligent systems and investigate why they fail.",
    supportingLine:
      "AI/ML projects, engineering challenges and experiments with emerging technologies.",
    focus: "AI/ML, Data Intelligence",
    educationSummary:
      "B.E. (Hons.) CSE (Data Science), Chandigarh University, expected June 2028",
    // TODO: Set current status when ready (hidden automatically while prefixed with TODO).
    status: "TODO",
  },
  links: {
    // TODO: Replace with verified URLs / email address (hidden automatically while TODO).
    github: "TODO",
    linkedin: "TODO",
    resume: "TODO",
    email: "TODO",
  },
  // Populated in later parts.
  skills: [],
  projects:
    process.env.NODE_ENV === "production"
      ? realProjects
      : [devSampleProject, ...realProjects],
  experience: [],
  education: [
    {
      id: "chandigarh-university",
      degree: "B.E. (Hons.) CSE (Data Science)",
      institution: "Chandigarh University",
      expectedGraduation: "June 2028",
    },
  ],
  research: [],
  achievements: [],
};
