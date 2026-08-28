export type ProjectFormat = "interface" | "motion" | "system" | "object";

export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  status: string;
  format: ProjectFormat;
  accent: string;
  size: "wide" | "standard" | "tall";
}

// Temporary showcase entries. Replace or extend this array as real projects are published.
export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "clockerite-space",
    title: "Clockerite, in motion",
    category: "Web · Identity",
    year: "2026",
    summary: "A personal web space shaped around experiments, writing, useful tools, and the work still becoming itself.",
    status: "Living project",
    format: "interface",
    accent: "#3b82f6",
    size: "wide",
  },
  {
    slug: "signal-room",
    title: "Signal Room",
    category: "Creative development",
    year: "2026",
    summary: "A small interaction study where quiet signals gather into a visual rhythm.",
    status: "Prototype",
    format: "motion",
    accent: "#9a6de0",
    size: "tall",
  },
  {
    slug: "working-parts",
    title: "Working Parts",
    category: "Systems · Scripting",
    year: "2025",
    summary: "Reusable pieces for turning recurring project chores into clear, dependable flows.",
    status: "Ongoing",
    format: "system",
    accent: "#2da772",
    size: "standard",
  },
  {
    slug: "soft-machine",
    title: "Soft Machine",
    category: "3D · Object study",
    year: "2025",
    summary: "A form study balancing mechanical joins with soft, toy-like proportions.",
    status: "Study",
    format: "object",
    accent: "#d879ab",
    size: "standard",
  },
  {
    slug: "after-hours",
    title: "After Hours",
    category: "Motion · Sound",
    year: "2025",
    summary: "An atmospheric title sequence built from light, type, and deliberately imperfect timing.",
    status: "Experiment",
    format: "motion",
    accent: "#e69343",
    size: "wide",
  },
];
