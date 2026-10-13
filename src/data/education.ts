export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  location?: string;
}

export interface CertificationItem {
  name: string;
  status: "Completed" | "In Progress";
  date: string;
  note?: string;
}

export interface HonorItem {
  title: string;
  organization: string;
  year: string;
  description: string;
}

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: "B.Tech in Information Technology",
    institution: "Bannari Amman Institute of Technology",
    period: "2023 – 2027",
    grade: "CGPA: 7.85",
    location: "Sathyamangalam, Tamil Nadu",
  },
  {
    degree: "Higher Secondary Certificate (HSC) - Computer Science",
    institution: "K.G. Matric Hr. Sec. School",
    period: "2022 – 2023",
    grade: "Score: 90.67%",
    location: "Tamil Nadu",
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    name: "OCI AI Foundations Associate",
    status: "Completed",
    date: "Jun 2026",
  },
  {
    // TODO: Verify certification code — confirm whether this is AI-900 (Azure AI Fundamentals) or AI-901
    name: "Microsoft Azure AI-900",
    status: "In Progress",
    date: "Target: Oct 2026",
    note: "TODO: Verify exam code AI-900 vs AI-901",
  },
  {
    name: "NPTEL Cloud Computing",
    status: "Completed",
    date: "Completed",
  },
  {
    name: "HackerRank JavaScript (Intermediate)",
    status: "Completed",
    date: "Completed",
  },
];

export const HONORS_LIST: HonorItem[] = [
  {
    title: "Amazon ML Summer School",
    organization: "Amazon",
    year: "2026",
    description:
      "Shortlisted via resume and SOP screening; completed the coding assessment round.",
  },
];
