export interface Project {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  status?: string;
  liveUrl?: string;
  githubUrl?: string;
  problem: string;
  whatIBuilt: string;
}

export const FEATURED_PROJECTS: Project[] = [
  {
    id: "agropredict",
    title: "AgroPredict (HarvestIQ)",
    summary:
      "Crop recommendation, yield prediction, borewell risk, and advisory chat in Tamil, Hindi, and English. Two-member team.",
    tags: [
      "React",
      "Express",
      "MongoDB",
      "Flask",
      "scikit-learn",
      "ChromaDB",
      "Gemini",
    ],
    liveUrl: "https://harvestiq-rust.vercel.app",
    githubUrl: "https://github.com/Shanjai24/sampleharevstiq",
    problem:
      "Smallholder farmers struggle with uncertain rainfall, unpredictable borewell yields, and lack accessible, localized agronomy guidance.",
    whatIBuilt:
      "Built in a two-member team with React, Express, MongoDB, and Flask, integrating scikit-learn for crop recommendation, yield prediction, and borewell risk, plus ChromaDB and Gemini for advisory chat in Tamil, Hindi, and English.",
  },
  {
    id: "resume-matcher",
    title: "AI Job Predictor and Resume Matcher",
    summary: "Resume parsing with hybrid semantic and feature scoring.",
    tags: ["React", "Node", "FastAPI", "MySQL", "sentence-transformers"],
    problem:
      "Traditional ATS systems rely on rigid keyword lookups that falsely reject qualified candidates and slow recruiter screening pipelines.",
    whatIBuilt:
      "Resume parsing with hybrid semantic and feature scoring using React, Node, FastAPI, MySQL, and sentence-transformers.",
  },
  {
    id: "wildlife-rescue",
    title: "Wildlife Rescue",
    summary:
      "Incident reporting and rescue coordination with Gemini Vision and scikit-learn.",
    tags: ["React", "Flask", "MySQL", "Gemini Vision", "scikit-learn"],
    githubUrl: "https://github.com/Shanjai24/WildlifeRescue",
    problem:
      "Bystander wildlife distress reports often lack precise species identification and injury severity, slowing volunteer veterinarian response times.",
    whatIBuilt:
      "Incident reporting and rescue coordination built with React, Flask, MySQL, Gemini Vision, and scikit-learn.",
  },
  {
    id: "bit-meets",
    title: "BIT-Meets",
    summary: "Scheduling, attendance, and email reminders.",
    tags: ["React", "Node", "Express", "MySQL", "Sequelize"],
    githubUrl: "https://github.com/Shanjai24/MeetsOrganization",
    problem:
      "Academic facilities faced recurring double-bookings, manual room approval bottlenecks, and untracked attendance records.",
    whatIBuilt:
      "Scheduling, attendance, and email reminders built with React, Node, Express, MySQL, and Sequelize.",
  },
];

export const MORE_PROJECTS: Project[] = [
  {
    id: "mcpguard",
    title: "MCPGuard",
    status: "In progress",
    summary:
      "Security scanner for MCP servers; static analyser with 23 rules and 60 tests.",
    tags: ["Python", "Bandit", "YAML rules"],
    problem:
      "MCP servers need static security checks to catch potential issues before deployment.",
    whatIBuilt:
      "Security scanner for MCP servers; static analyser with 23 rules and 60 tests built with Python, Bandit, and YAML rules.",
  },
];
