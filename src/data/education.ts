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
    grade: "CGPA: 7.73",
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
    name: "SAP Certified: SAP Generative AI Developer",
    status: "Completed",
    date: "Oct 2026",
  },
  {
    name: "OCI 2025 AI Foundations Associate",
    status: "Completed",
    date: "",
  },
  {
    name: "Microsoft Azure AI Fundamentals",
    status: "Completed",
    date: "",
  },
  {
    name: "Wipro TalentNext: Database Solutions Expert",
    status: "Completed",
    date: "2026",
  },
  {
    name: "NPTEL Cloud Computing",
    status: "Completed",
    date: "",
  },
  {
    name: "HackerRank JavaScript",
    status: "Completed",
    date: "",
  },
  {
    name: "freeCodeCamp Responsive Web Design",
    status: "Completed",
    date: "",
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
