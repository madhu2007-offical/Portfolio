export interface ServiceItem {
  id: string;
  title: string;
  icon: "mobile" | "ux" | "web" | "webflow" | "brand" | "interaction";
  description: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  category: string;
  year: string;
  client: string;
  role: string;
  summary: string;
  image: string;
  showcaseImages: [string, string];
  layout: "wide" | "tall" | "standard";
  overview: string[];
  challenge: string;
  solution: string;
  typography: {
    headingFont: string;
    bodyFont: string;
    notes: string;
    scale: Array<{ label: string; size: string; sample: string }>;
  };
  palette: Array<{ name: string; hex: string }>;
  highlights: string[];
}

export interface ResumeTabEntry {
  title: string;
  subtitle: string;
  period: string;
  description: string;
}

export const siteData = {
  brand: "PEREZ",
  name: "Mark Henry",
  firstName: "Mark",
  lastName: "Henry",
  role: "Product Designer",
  location: "Based in Germany",
  email: "hello@henry.com",
  heroGreeting: "Hello, I'm",
  clientStat: "1.2k+",
  clientStatLabel: "Worldwide client",
  yearsExperience: "12+",
  yearsLabel: "Years of experience",
  aboutHeadline: "Mark Henry, Product Designer",
  aboutSubHeadline: "Based in Germany",
  aboutBio:
    "I'm a product designer with over a decade of experience shaping digital products, design systems, and brand experiences that feel effortless. I partner with founders, startups, and global teams to turn complex workflows into calm, intuitive interfaces.",
  aboutPageBio:
    "Over the past 12+ years, I have helped SaaS companies, fintech teams, and independent studios ship memorable digital products across web and mobile. My process blends crisp visual craft with grounded research and pragmatic systems thinking.",
  visionHeading: "My vision is to create happy my clients",
  visionCopy:
    "Thoughtful design removes friction and builds lasting trust. Every project starts with listening closely, mapping the real user journey, and crafting interfaces that look timeless and perform effortlessly at scale.",
  visionStats: [
    { value: "08", label: "Award winner" },
    { value: "1.2k", label: "Worldwide client" },
    { value: "3.5k", label: "Job done successfully" },
  ],
  socials: [
    { label: "Behance", short: "Be", href: "https://www.behance.net" },
    { label: "LinkedIn", short: "in", href: "https://www.linkedin.com" },
    { label: "Dribbble", short: "Dr", href: "https://dribbble.com" },
    { label: "GitHub", short: "Gh", href: "https://github.com" },
  ],
  servicesIntro:
    "From early-stage concepts to full production design systems, I craft digital experiences that balance clarity, personality, and measurable impact.",
  services: [
    {
      id: "mobile-apps",
      title: "Mobile Apps design",
      icon: "mobile",
      description:
        "Native iOS and Android flows engineered for clarity, speed, and thumb-friendly interaction.",
    },
    {
      id: "ui-ux",
      title: "UI/UX design",
      icon: "ux",
      description:
        "Research-backed interfaces, wireframes, and interactive prototypes for complex software.",
    },
    {
      id: "website-design",
      title: "Website design",
      icon: "web",
      description:
        "High-converting editorial marketing sites with expressive typography and balanced pacing.",
    },
    {
      id: "webflow",
      title: "Webflow development",
      icon: "webflow",
      description:
        "Pixel-accurate Webflow builds with clean CMS collections and fluid responsive behavior.",
    },
    {
      id: "brand-identity",
      title: "Brand identity",
      icon: "brand",
      description:
        "Cohesive marks, palettes, typography systems, and visual guidelines ready to scale.",
    },
    {
      id: "interaction-design",
      title: "Interaction design",
      icon: "interaction",
      description:
        "Purposeful micro-interactions and transitions that guide focus without slowing users down.",
    },
  ] satisfies ServiceItem[],
  resumeTabs: {
    "About me": {
      heading: "Product designer focused on clarity & craft",
      summary:
        "Based in Berlin, Germany, I work independently and alongside product engineering teams to build clean digital experiences. When I'm away from Figma, you'll find me sketching architecture, exploring coffee bars, and mentoring junior designers.",
      items: [
        {
          title: "Location",
          subtitle: "Berlin, Germany",
          period: "CET / UTC+1",
          description: "Available for remote collaborations worldwide and select on-site workshops across Europe.",
        },
        {
          title: "Focus Areas",
          subtitle: "Product Design & Systems",
          period: "End-to-End",
          description: "Fintech dashboards, SaaS workflows, mobile consumer apps, Webflow launches, and scalable UI kits.",
        },
        {
          title: "Languages",
          subtitle: "English & German",
          period: "Fluent",
          description: "Comfortable leading discovery sprints, stakeholder critiques, and design handoffs in both languages.",
        },
        {
          title: "Availability",
          subtitle: "Open for Q2 Bookings",
          period: "2027",
          description: "Currently accepting two select product redesign or brand-plus-web engagements.",
        },
      ] satisfies ResumeTabEntry[],
    },
    Experience: {
      heading: "Roles shaping products across startups & agencies",
      summary: "Twelve years leading product design, design systems, and brand launches from concept to ship.",
      items: [
        {
          title: "Principal Independent Product Designer",
          subtitle: "PEREZ Studio",
          period: "2021 — Present",
          description: "Partnering with fintech, AI, and SaaS founders to design flagship web apps, mobile experiences, and scalable design systems.",
        },
        {
          title: "Staff Product Designer",
          subtitle: "NordPay Financial",
          period: "2018 — 2021",
          description: "Led the merchant analytics dashboard and mobile banking redesign across 4 European markets with a team of 6 designers.",
        },
        {
          title: "Senior UI/UX Designer",
          subtitle: "Atelier Digital Berlin",
          period: "2015 — 2018",
          description: "Crafted editorial web platforms, Webflow systems, and visual identities for architecture, culture, and consumer tech clients.",
        },
        {
          title: "Product Designer",
          subtitle: "Klara Software",
          period: "2014 — 2015",
          description: "Designed responsive web workflows, onboarding journeys, and component libraries for a growing B2B productivity suite.",
        },
      ] satisfies ResumeTabEntry[],
    },
    Education: {
      heading: "Academic foundation in visual & interaction design",
      summary: "Rooted in typography, Swiss grid systems, and human-computer interaction.",
      items: [
        {
          title: "M.A. Interaction Design",
          subtitle: "Universität der Künste (UdK) Berlin",
          period: "2012 — 2014",
          description: "Thesis exploring calm notification patterns and typographic hierarchy in financial mobile interfaces.",
        },
        {
          title: "B.A. Communication Design",
          subtitle: "HTW Berlin",
          period: "2009 — 2012",
          description: "Focused on editorial layout, brand identity systems, grid discipline, and interactive prototyping.",
        },
      ] satisfies ResumeTabEntry[],
    },
    Skills: {
      heading: "Design craft paired with practical engineering fluency",
      summary: "Tools and disciplines used daily across discovery, systems, and ship-ready handoff.",
      items: [
        {
          title: "Interface & Product Design",
          subtitle: "Figma, Framer, Sketch",
          period: "Core",
          description: "Auto-layout systems, responsive grids, interactive prototypes, accessibility audits, and design QA.",
        },
        {
          title: "Design Systems",
          subtitle: "Tokens & Documentation",
          period: "Core",
          description: "Multi-brand variables, component governance, WCAG contrast verification, and Storybook alignment.",
        },
        {
          title: "Web & No-Code Builds",
          subtitle: "Webflow, HTML, CSS, React",
          period: "Advanced",
          description: "Translating visual systems directly into crisp, fast, responsive production sites and prototypes.",
        },
        {
          title: "Motion & Brand Direction",
          subtitle: "After Effects, Rive, Identity",
          period: "Specialty",
          description: "Subtle UI transitions, editorial typography direction, logo marks, and launch guidelines.",
        },
      ] satisfies ResumeTabEntry[],
    },
    Awards: {
      heading: "Recognition from the global design community",
      summary: "Selected honors across digital product design, typography, and Webflow craft.",
      items: [
        {
          title: "Awwwards Site of the Day",
          subtitle: "Nordic Architecture Web",
          period: "2026",
          description: "Recognized for editorial grid restraint, typographic balance, and smooth responsive pacing.",
        },
        {
          title: "Red Dot Communication Design",
          subtitle: "Mendero Fintech App",
          period: "2025",
          description: "Awarded in the Financial Interfaces category for clear spending intelligence on mobile.",
        },
        {
          title: "FWA of the Day",
          subtitle: "Oxilex Analytics Suite",
          period: "2024",
          description: "Honored for simplifying complex multi-region SaaS telemetry into approachable visuals.",
        },
        {
          title: "German Design Award — Special Mention",
          subtitle: "Velour Brand Identity",
          period: "2023",
          description: "Selected for cohesive digital-to-print brand storytelling and tactile packaging.",
        },
      ] satisfies ResumeTabEntry[],
    },
  },
  projects: [
    {
      slug: "mendero-fintech-dashboard",
      title: "Mendero fintech dashboard design",
      category: "Fintech • Mobile & Web",
      year: "2026",
      client: "Mendero Financial GmbH",
      role: "Lead Product Designer",
      summary:
        "A calm, transparent personal banking dashboard and mobile companion built to help freelancers track cash flow, taxes, and recurring invoices effortlessly.",
      image: "/images/project-mendero.jpg",
      showcaseImages: ["/images/project-mendero.jpg", "/images/project-oxilex.jpg"],
      layout: "wide",
      overview: [
        "Mendero approached me to reimagine how independent workers in Europe monitor income, forecast quarterly tax obligations, and approve multi-currency transfers without drowning in spreadsheet jargon.",
        "By stripping back decorative clutter and anchoring the interface around warm amber priority cues and high-contrast typography, we turned daily balance checks into a five-second ritual.",
      ],
      challenge:
        "Freelancers struggled to reconcile pending client invoices with upcoming tax reserves across three separate screens, leading to frequent cash-flow surprises.",
      solution:
        "Introduced a unified single-glance home summary paired with clear category breakdowns, instant invoice status tags, and a gentle amber reserve indicator.",
      typography: {
        headingFont: "Syne Bold / ExtraBold",
        bodyFont: "DM Sans Regular / Medium",
        notes:
          "Paired expressive geometric headings with highly legible tabular numerals in DM Sans so currency balances align vertically across mobile cards and desktop ledgers.",
        scale: [
          { label: "Display / Balance", size: "48px / 1.05", sample: "€ 24,860.40" },
          { label: "Section Heading", size: "24px / 1.2", sample: "Monthly Cash Flow" },
          { label: "Body Copy", size: "15px / 1.6", sample: "Estimated tax reserve automatically set aside." },
        ],
      },
      palette: [
        { name: "Warm Amber", hex: "#FFB646" },
        { name: "Peach Tint", hex: "#FFE9D9" },
        { name: "Ink Black", hex: "#080808" },
        { name: "Soft Surface", hex: "#F6F6F6" },
      ],
      highlights: [
        "Unified web dashboard and iOS/Android companion app design system",
        "Reduced invoice-to-reserve categorization steps from 6 taps to 2",
        "Delivered 90+ documented Figma components with dark and light tokens",
      ],
    },
    {
      slug: "oxilex-dashboard-design",
      title: "Oxilex Dashboard design",
      category: "SaaS • Product Design",
      year: "2026",
      client: "Oxilex Labs",
      role: "Product & Systems Designer",
      summary:
        "Modular B2B analytics workspace designed for product teams monitoring growth metrics, retention cohorts, and regional revenue performance.",
      image: "/images/project-oxilex.jpg",
      showcaseImages: ["/images/project-oxilex.jpg", "/images/project-solstice.jpg"],
      layout: "tall",
      overview: [
        "Oxilex had powerful underlying data pipelines, yet their legacy dashboard overwhelmed non-technical founders with dense tables and competing chart hues.",
        "I rebuilt the visual hierarchy from the ground up: generous white space, crisp hairline dividers, neutral charcoal data lines, and warm amber strictly reserved for key anomalies and highlights.",
      ],
      challenge:
        "Stakeholders couldn't quickly distinguish actionable KPI shifts from routine weekly fluctuations inside the old dark rainbow dashboard.",
      solution:
        "Established a strict two-tone emphasis hierarchy with contextual comparison cards and customizable executive snapshot views.",
      typography: {
        headingFont: "Syne Bold",
        bodyFont: "DM Sans Regular / Medium",
        notes:
          "Compact micro-labels in uppercase DM Sans create disciplined scannability next to oversized KPI figures.",
        scale: [
          { label: "KPI Hero", size: "44px / 1.0", sample: "94.2%" },
          { label: "Card Heading", size: "18px / 1.3", sample: "Active Retention" },
          { label: "Label", size: "12px / 1.4", sample: "Q4 COHORT" },
        ],
      },
      palette: [
        { name: "Amber Highlight", hex: "#FFB646" },
        { name: "Charcoal", hex: "#111111" },
        { name: "Warm Gray", hex: "#F2F0EC" },
        { name: "Pure White", hex: "#FFFFFF" },
      ],
      highlights: [
        "Redesigned 18 core analytics views and custom report builder",
        "Improved first-time dashboard comprehension in moderated usability tests",
        "Created reusable chart templates aligned with engineering CSS variables",
      ],
    },
    {
      slug: "velour-brand-identity",
      title: "Velour Brand Identity",
      category: "Branding • Print & Digital",
      year: "2025",
      client: "Velour Botanicals",
      role: "Brand & Art Director",
      summary:
        "Minimalist visual identity, tactile packaging suite, and editorial e-commerce art direction for a Berlin-based botanical studio.",
      image: "/images/project-velour.jpg",
      showcaseImages: ["/images/project-velour.jpg", "/images/project-nordic.jpg"],
      layout: "standard",
      overview: [
        "Velour needed a grounded, unhurried identity that felt warm and architectural on retail shelves as well as on mobile shopping screens.",
        "We paired heavy cotton paper textures and matte charcoal cartons with restrained amber accents and crisp editorial typography.",
      ],
      challenge:
        "Stand out in a saturated minimalist skincare market without relying on trendy pastel clichés.",
      solution:
        "Focused on tactile print craft, disciplined typographic spacing, and warm amber accents borrowed from apothecary amber glass.",
      typography: {
        headingFont: "Syne SemiBold / Bold",
        bodyFont: "DM Sans Regular",
        notes:
          "Generous tracking on packaging captions balances the bold presence of the wordmark.",
        scale: [
          { label: "Wordmark", size: "40px / 1.1", sample: "VELOUR" },
          { label: "Product Title", size: "22px / 1.25", sample: "Botanical Balm No. 04" },
          { label: "Packaging Note", size: "13px / 1.5", sample: "Cold-pressed botanical formulation." },
        ],
      },
      palette: [
        { name: "Cotton Cream", hex: "#F4F1EC" },
        { name: "Apothecary Amber", hex: "#FFB646" },
        { name: "Matte Charcoal", hex: "#141414" },
        { name: "Stone Border", hex: "#DDD7CE" },
      ],
      highlights: [
        "Complete logotype, packaging dielines, and stationery suite",
        "Art-directed product photography lighting and composition guide",
        "Digital storefront UI templates matching the print system",
      ],
    },
    {
      slug: "nordic-architecture-web",
      title: "Nordic Architecture Web",
      category: "Website • Webflow",
      year: "2026",
      client: "Nordic Raum Architects",
      role: "Web Designer & Webflow Dev",
      summary:
        "Editorial portfolio website and CMS archive showcasing timber and concrete residential projects across Scandinavia and Germany.",
      image: "/images/project-nordic.jpg",
      showcaseImages: ["/images/project-nordic.jpg", "/images/workspace-banner.jpg"],
      layout: "standard",
      overview: [
        "Designed like a printed architectural monograph, the Nordic Raum site lets full-bleed photography breathe inside strict asymmetric margins.",
        "Built entirely in Webflow with a modular CMS so the studio team can publish new buildings and press features in minutes.",
      ],
      challenge:
        "Present dozens of image-heavy architectural projects without slow page loads or cluttered navigation.",
      solution:
        "Engineered a calm two-speed grid combining concise index views with spacious case-study monographs.",
      typography: {
        headingFont: "Syne Bold",
        bodyFont: "DM Sans Regular",
        notes:
          "Tight display titles anchor photography while calm 16px body prose keeps project narratives effortless to read.",
        scale: [
          { label: "Hero Title", size: "52px / 1.02", sample: "Quiet Concrete" },
          { label: "Project Meta", size: "14px / 1.4", sample: "Copenhagen — 2025" },
          { label: "Narrative", size: "16px / 1.7", sample: "Daylight shaped through cedar louvers." },
        ],
      },
      palette: [
        { name: "Sandstone", hex: "#EDE9E3" },
        { name: "Pure Paper", hex: "#FFFFFF" },
        { name: "Timber Ink", hex: "#161616" },
        { name: "Muted Ash", hex: "#666666" },
      ],
      highlights: [
        "Custom responsive Webflow CMS architecture and fluid grids",
        "Sub-second perceived transitions and crisp editorial pacing",
        "Featured on Awwwards Site of the Day",
      ],
    },
    {
      slug: "kinetix-fitness-app",
      title: "Kinetix Fitness App",
      category: "Mobile App • Interaction",
      year: "2025",
      client: "Kinetix Health",
      role: "UI/UX & Interaction Designer",
      summary:
        "Focused mobile training companion featuring adaptive session pacing, amber progress rings, and effortless one-handed logging.",
      image: "/images/project-kinetix.jpg",
      showcaseImages: ["/images/project-kinetix.jpg", "/images/project-mendero.jpg"],
      layout: "standard",
      overview: [
        "Most workout apps pack too many toggles into every screen. Kinetix was designed specifically for fast glances between sets with clear high-contrast numerals.",
        "Warm amber progress rings motivate consistency without overwhelming users with loud neon gradients.",
      ],
      challenge:
        "Keep mid-workout logging fast, legible under bright gym lighting, and usable with one thumb.",
      solution:
        "Consolidated timer controls, set history, and effort ratings into an oversized bottom sheet rhythm.",
      typography: {
        headingFont: "Syne Bold",
        bodyFont: "DM Sans Medium",
        notes:
          "Bold oversized metrics ensure instant legibility at arm's length during active training.",
        scale: [
          { label: "Timer", size: "56px / 1.0", sample: "01:45" },
          { label: "Exercise", size: "20px / 1.25", sample: "Barbell Back Squat" },
          { label: "Meta", size: "13px / 1.4", sample: "SET 3 OF 4" },
        ],
      },
      palette: [
        { name: "Kinetic Amber", hex: "#FFB646" },
        { name: "Deep Slate", hex: "#111111" },
        { name: "Studio Gray", hex: "#F2F2F0" },
        { name: "Chalk White", hex: "#FFFFFF" },
      ],
      highlights: [
        "End-to-end iOS UX flows and interactive motion prototypes",
        "Designed adaptive rest-timer micro-interactions",
        "Built accessible high-contrast daylight and gym modes",
      ],
    },
    {
      slug: "solstice-design-system",
      title: "Solstice Design System",
      category: "Design System • Tokens",
      year: "2026",
      client: "Solstice Software Group",
      role: "Design Systems Lead",
      summary:
        "Cross-product Figma and CSS variable token architecture uniting four web apps and two mobile platforms under one warm neutral language.",
      image: "/images/project-solstice.jpg",
      showcaseImages: ["/images/project-solstice.jpg", "/images/project-oxilex.jpg"],
      layout: "wide",
      overview: [
        "Following rapid product expansion, Solstice's teams shipped mismatched buttons, modals, and spacing scales across apps.",
        "I partnered directly with frontend engineers to author semantic design tokens, accessible component recipes, and practical documentation that designers actually enjoy using.",
      ],
      challenge:
        "Standardize legacy UI patterns across six products without freezing ongoing feature launches.",
      solution:
        "Rolled out incremental semantic tokens and high-leverage primitives (buttons, forms, cards, dialogs) first.",
      typography: {
        headingFont: "Syne Bold",
        bodyFont: "DM Sans Regular / Medium",
        notes:
          "Fluid clamp-based type tokens keep marketing pages expressive and application screens crisp.",
        scale: [
          { label: "Display", size: "clamp(2rem, 4vw, 3.5rem)", sample: "Semantic Tokens" },
          { label: "Component", size: "15px / 1.4", sample: "Primary Action ↗" },
          { label: "Caption", size: "12px / 1.4", sample: "--color-accent-amber" },
        ],
      },
      palette: [
        { name: "Amber", hex: "#FFB646" },
        { name: "Peach", hex: "#FFE9D9" },
        { name: "Charcoal", hex: "#111111" },
        { name: "Neutral", hex: "#F5F3EF" },
      ],
      highlights: [
        "120+ accessible Figma components mapped 1:1 to React tokens",
        "Automated color-contrast verification across surface tiers",
        "Cut UI QA handoff revisions significantly across four squads",
      ],
    },
  ] satisfies ProjectCaseStudy[],
};
