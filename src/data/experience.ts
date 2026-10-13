export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  metrics: {
    label: string;
    value: string;
  }[];
}

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    company: "Crayon'd",
    role: "Full-Stack Development Intern",
    period: "Sep 2024 – Apr 2025",
    location: "Chennai, India",
    highlights: [
      "Engineered and shipped 10+ production React and Tailwind CSS components for the Verdia customer dashboard, backed by Node.js / Express APIs and MySQL, lifting overall user engagement by ~30%.",
      "Cut data-retrieval latency by 20% by restructuring REST endpoints, indexing critical database queries, and streamlining client-side cache invalidation.",
      "Eliminated 30% of critical production bugs through proactive debugging, structured error boundaries, and comprehensive unit tests.",
      "Maintained a 95% sprint completion rate across the 7-month Agile development cycle, consistently delivering scoped features ahead of release milestones.",
    ],
    metrics: [
      { label: "User Engagement", value: "~30% Lift" },
      { label: "Data Latency", value: "20% Faster" },
      { label: "Prod Bugs", value: "30% Reduction" },
      { label: "Sprint Completion", value: "95%" },
    ],
  },
];
