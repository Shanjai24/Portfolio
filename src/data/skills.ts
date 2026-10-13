export interface SkillGroup {
  category: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Java", "Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Frontend",
    skills: ["React", "Tailwind"],
  },
  {
    category: "Backend",
    skills: ["Node", "Express", "Flask", "FastAPI"],
  },
  {
    category: "AI/ML",
    skills: ["LangChain", "RAG", "scikit-learn", "Gemini API"],
  },
  {
    category: "Data/DevOps",
    skills: ["MySQL", "PostgreSQL", "Git", "Docker", "Vercel"],
  },
];
