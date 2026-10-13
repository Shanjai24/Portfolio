export interface Project {
  id: string;
  title: string;
  summary: string;
  metric: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  problem: string;
  whatIBuilt: string;
  result: string;
}

/**
 * Project configuration.
 *
 * NOTE: Replace placeholder TODO URLs with your live links.
 * If a URL is empty ("") or contains "TODO", the corresponding button will be hidden automatically.
 */
export const FEATURED_PROJECTS: Project[] = [
  {
    id: "chargeiq",
    title: "ChargeIQ EV Diagnosis",
    summary:
      "Agentic AI platform for EV battery health intelligence, predictive anomaly detection, and maintenance documentation retrieval.",
    metric:
      "NASA battery telemetry analyzed with predictive anomaly models & LangChain RAG",
    tags: [
      "React",
      "LangChain",
      "RAG",
      "Gemini API",
      "Time Series",
      "NASA Battery Data",
    ],
    // TODO: Add your live demo URL (e.g., "https://chargeiq.vercel.app")
    liveUrl: "",
    // TODO: Add your GitHub repository URL (e.g., "https://github.com/Shanjai24/chargeiq-ev")
    githubUrl: "https://github.com/Shanjai24/TODO-chargeiq",
    problem:
      "EV maintenance crews lack real-time predictive degradation alerts and spend excessive time manually cross-referencing multi-variable battery telemetry with thick technical manuals.",
    whatIBuilt:
      "A dual-model diagnostics architecture: a time-series anomaly forecasting model trained on NASA battery data paired with an agentic LangChain RAG pipeline that searches engineering service handbooks.",
    result:
      "Automated early degradation warnings and reduced technician handbook lookup time with traceable documentation citations.",
  },
  {
    id: "harvestiq",
    title: "HarvestIQ / AgroPredict",
    summary:
      "Final-year farm advisory platform delivering ML-driven crop recommendations, yield and borewell forecasting, and RAG advisory chat.",
    metric:
      "Presented at ICET SEMA 2026 · Multi-modal agricultural advisory platform",
    tags: [
      "React",
      "FastAPI",
      "scikit-learn",
      "LangChain",
      "Gemini API",
      "PostgreSQL",
    ],
    // TODO: Add your live demo URL
    liveUrl: "",
    // TODO: Add your GitHub repository URL
    githubUrl: "https://github.com/Shanjai24/TODO-harvestiq",
    problem:
      "Smallholder farmers struggle with uncertain rainfall, unpredictable borewell yields, and lack accessible, localized agronomy guidance.",
    whatIBuilt:
      "An end-to-end precision advisory platform integrating scikit-learn models for soil-to-crop matching and borewell prediction, plus a Gemini-powered RAG assistant providing vernacular advice.",
    result:
      "Presented as an academic research paper at ICET SEMA 2026; validated against regional soil datasets with high prediction fidelity.",
  },
  {
    id: "resume-matcher",
    title: "AI Job Role Predictor & Resume Matcher",
    summary:
      "Semantic candidate screening engine parsing multi-format resumes and scoring alignment against job requisitions.",
    metric: "Sub-second PDF resume parsing with automated semantic fit scoring",
    tags: ["FastAPI", "Python", "PyPDF2", "NLP", "React", "JWT", "MySQL"],
    // TODO: Add your live demo URL
    liveUrl: "",
    // TODO: Add your GitHub repository URL
    githubUrl: "https://github.com/Shanjai24/TODO-job-predictor",
    problem:
      "Traditional ATS systems rely on rigid keyword lookups that falsely reject qualified candidates and slow recruiter screening pipelines.",
    whatIBuilt:
      "A high-throughput parsing pipeline in FastAPI with PyPDF2 for synchronous document ingestion, coupled with a semantic NLP scoring engine and secure JWT authentication.",
    result:
      "Sub-second parsing speed per resume with interpretable factor breakdown explaining exact skills matched and qualification gaps.",
  },
  {
    id: "wildlife-rescue",
    title: "Wildlife Rescue Platform",
    summary:
      "Emergency incident triage coordinator leveraging computer vision to expedite wildlife rescue dispatch and medical triage.",
    metric:
      "Automated species & injury identification pipeline for emergency triage dispatch",
    tags: ["React", "Flask", "MySQL", "Gemini Vision", "scikit-learn"],
    // TODO: Add your live demo URL
    liveUrl: "",
    // TODO: Add your GitHub repository URL
    githubUrl: "https://github.com/Shanjai24/TODO-wildlife-rescue",
    problem:
      "Bystander wildlife distress reports often lack precise species identification and injury severity, slowing volunteer veterinarian response times.",
    whatIBuilt:
      "A responsive incident reporting hub with decoupled Flask microservices, integrating Gemini Vision API for automated species classification and injury diagnosis from field photos.",
    result:
      "Streamlined dispatch coordination and prioritized emergency triage cases for local wildlife rescue teams.",
  },
];

export const MORE_PROJECTS: Project[] = [
  {
    id: "bit-meets",
    title: "BIT-Meets Scheduler",
    summary:
      "Conflict-free room reservation engine and academic meeting scheduler with automated attendance logging.",
    metric: "Automated conflict-free academic scheduling & attendance tracking",
    tags: ["React", "Node.js", "Express", "Sequelize", "MySQL"],
    // TODO: Add your live demo URL
    liveUrl: "",
    // TODO: Add your GitHub repository URL
    githubUrl: "https://github.com/Shanjai24/TODO-bit-meets",
    problem:
      "Academic facilities faced recurring double-bookings, manual room approval bottlenecks, and untracked attendance records.",
    whatIBuilt:
      "A rule-based constraint engine handling room allocations, collision detection, recurring booking schedules, and attendance tracking via Express and Sequelize.",
    result:
      "Eliminated scheduling collisions across campus conference rooms and automated notification dispatch for attendees.",
  },
];
