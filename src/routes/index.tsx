import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  FileText,
  ExternalLink,
  ChevronDown,
  Check,
  Copy,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  Menu,
  X,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  MORE_PROJECTS,
  type Project,
} from "../data/projects";
import { WORK_EXPERIENCE } from "../data/experience";
import { SKILL_GROUPS } from "../data/skills";
import {
  EDUCATION_LIST,
  CERTIFICATIONS_LIST,
  HONORS_LIST,
} from "../data/education";
import { CONTACT_DATA } from "../data/contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shanjai M R | Full-Stack and AI Engineer" },
      {
        name: "description",
        content:
          "Final-year IT student building full-stack and applied AI products. React, Node, Python, RAG. Open to SDE and Intern roles.",
      },
    ],
  }),
  component: PortfolioPage,
});

/* =========================================================
   HELPERS & PRIMITIVES
========================================================= */

function isValidLink(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (trimmed === "" || trimmed.toLowerCase().includes("todo")) return false;
  return true;
}

const STATS = [
  { value: "410+", label: "DSA problems solved" },
  { value: "7 mo", label: "internship at Crayon'd" },
  { value: "4", label: "shipped projects" },
  { value: "30%", label: "fewer production bugs" },
];

/* =========================================================
   MAIN PORTFOLIO COMPONENT
========================================================= */

function PortfolioPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showMoreProjects, setShowMoreProjects] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>(
    {},
  );

  const toggleExpandCard = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Fallback if clipboard API is restricted
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0908] text-[#F5F2EB] selection:bg-[#E05A47] selection:text-[#0A0908] font-sans antialiased">
      {/* Background grain texture */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.035] z-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(245, 242, 235, 0.4) 1px, transparent 1px)",
          backgroundSize: "4px 4px",
        }}
        aria-hidden="true"
      />

      {/* =========================================================
          STICKY TOP NAVIGATION
      ========================================================= */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0A0908]/85 border-b border-white/[0.08] transition-colors">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a
            href="#"
            className="flex items-center gap-2 text-lg font-semibold tracking-tight hover:text-[#E05A47] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47] rounded-sm"
          >
            <span className="font-serif text-xl font-bold">Shanjai</span>
            <span className="font-serif italic text-[#E05A47]">M.R</span>
          </a>

          {/* Desktop Nav */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-7 text-[14px] text-[#B5ADA0] font-medium"
          >
            <a
              href="#projects"
              className="hover:text-[#F5F2EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47] rounded-sm py-1"
            >
              Projects
            </a>
            <a
              href="#experience"
              className="hover:text-[#F5F2EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47] rounded-sm py-1"
            >
              Experience
            </a>
            <a
              href="#skills"
              className="hover:text-[#F5F2EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47] rounded-sm py-1"
            >
              Skills
            </a>
            <a
              href="#education"
              className="hover:text-[#F5F2EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47] rounded-sm py-1"
            >
              Education
            </a>
            <a
              href="#contact"
              className="hover:text-[#F5F2EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47] rounded-sm py-1"
            >
              Contact
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Shanjai_MR_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-medium text-[#F5F2EB] bg-white/[0.06] hover:bg-[#E05A47] hover:text-[#0A0908] border border-white/10 hover:border-[#E05A47] rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47]"
            >
              <FileText size={13} aria-hidden="true" />
              <span>Resume</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Shanjai_MR_Resume.pdf"
              className="px-3 py-1 text-xs font-mono text-[#F5F2EB] bg-white/[0.08] border border-white/10 rounded-full"
            >
              Resume
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#B5ADA0] hover:text-[#F5F2EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47] rounded-md"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-b border-white/[0.08] bg-[#0A0908]/95 px-5 py-4 flex flex-col gap-3 text-[15px]"
          >
            <a
              href="#projects"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-[#B5ADA0] hover:text-[#F5F2EB]"
            >
              Projects
            </a>
            <a
              href="#experience"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-[#B5ADA0] hover:text-[#F5F2EB]"
            >
              Experience
            </a>
            <a
              href="#skills"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-[#B5ADA0] hover:text-[#F5F2EB]"
            >
              Skills
            </a>
            <a
              href="#education"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-[#B5ADA0] hover:text-[#F5F2EB]"
            >
              Education & Certifications
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-[#B5ADA0] hover:text-[#F5F2EB]"
            >
              Contact
            </a>
          </nav>
        )}
      </header>

      {/* Main Content Area: Centered, max-w ~ 1100px */}
      <main className="relative z-10 max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* =========================================================
            SECTION 1: HERO
        ========================================================= */}
        <section
          id="hero"
          className="pt-12 sm:pt-16 md:pt-20 pb-16 sm:pb-20 border-b border-white/[0.08]"
          aria-labelledby="hero-title"
        >
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/[0.1] border border-emerald-500/25 text-emerald-300 text-xs font-mono font-medium mb-6">
            <span
              className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"
              aria-hidden="true"
            />
            <span>Available for SDE & Intern roles</span>
          </div>

          {/* Headline H1 */}
          <h1
            id="hero-title"
            className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#F5F2EB] leading-[1.08] mb-4"
          >
            Shanjai M R
          </h1>

          {/* Subline */}
          <p className="text-lg sm:text-xl md:text-2xl font-serif text-[#E05A47] font-medium leading-relaxed max-w-3xl mb-4">
            Final-year IT student (2027) | Full-stack + AI engineer | Open to
            SDE and Intern roles
          </p>

          {/* Short summary line */}
          <p className="text-[15px] sm:text-base text-[#B5ADA0] leading-relaxed max-w-2xl mb-8">
            7-month full-stack internship at{" "}
            <span className="text-[#F5F2EB] font-medium">Crayon'd</span>{" "}
            (Chennai). I build React/Node products and applied AI systems (RAG,
            agentic AI).
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-12">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Shanjai_MR_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E05A47] hover:bg-[#ef6e5d] text-[#0A0908] font-semibold text-sm sm:text-[15px] transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E05A47]"
            >
              <FileText size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="https://github.com/Shanjai24"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[#F5F2EB] text-sm sm:text-[15px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47]"
              aria-label="GitHub Profile (opens in new tab)"
            >
              <Github size={17} aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight
                size={14}
                className="text-[#B5ADA0]"
                aria-hidden="true"
              />
            </a>

            <a
              href="https://linkedin.com/in/shanjaimr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[#F5F2EB] text-sm sm:text-[15px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47]"
              aria-label="LinkedIn Profile (opens in new tab)"
            >
              <Linkedin size={17} aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight
                size={14}
                className="text-[#B5ADA0]"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* 4-Item Stat Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-white/[0.06]">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-lg bg-white/[0.02] border border-white/[0.05]"
              >
                <div className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F2EB] tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-[13px] font-mono uppercase tracking-wider text-[#B5ADA0] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================
            SECTION 2: FEATURED PROJECTS
        ========================================================= */}
        <section
          id="projects"
          className="py-16 sm:py-20 border-b border-white/[0.08]"
          aria-labelledby="projects-title"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono tracking-widest uppercase text-[#E05A47] font-semibold">
                01 / Portfolio
              </span>
              <h2
                id="projects-title"
                className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F2EB] mt-1"
              >
                Featured Projects
              </h2>
            </div>
            <p className="text-sm text-[#B5ADA0] max-w-md">
              Applied AI systems and full-stack web platforms built with
              production rigor.
            </p>
          </div>

          {/* 4 Primary Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURED_PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isExpanded={Boolean(expandedCards[project.id])}
                onToggleExpand={() => toggleExpandCard(project.id)}
              />
            ))}
          </div>

          {/* 5th Project under "More" */}
          {MORE_PROJECTS.length > 0 && (
            <div className="mt-8">
              {!showMoreProjects ? (
                <div className="text-center pt-4">
                  <button
                    onClick={() => setShowMoreProjects(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-sm font-medium text-[#F5F2EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47]"
                  >
                    <span>View More Projects ({MORE_PROJECTS.length})</span>
                    <ChevronDown size={16} aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <div className="pt-6 border-t border-white/[0.06]">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-serif font-semibold text-[#F5F2EB]">
                      Additional Shipped Projects
                    </h3>
                    <button
                      onClick={() => setShowMoreProjects(false)}
                      className="text-xs font-mono text-[#B5ADA0] hover:text-[#F5F2EB] underline underline-offset-4"
                    >
                      Hide
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {MORE_PROJECTS.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        isExpanded={Boolean(expandedCards[project.id])}
                        onToggleExpand={() => toggleExpandCard(project.id)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* =========================================================
            SECTION 3: EXPERIENCE
        ========================================================= */}
        <section
          id="experience"
          className="py-16 sm:py-20 border-b border-white/[0.08]"
          aria-labelledby="experience-title"
        >
          <div className="mb-10">
            <span className="text-xs font-mono tracking-widest uppercase text-[#E05A47] font-semibold">
              02 / Work History
            </span>
            <h2
              id="experience-title"
              className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F2EB] mt-1"
            >
              Professional Experience
            </h2>
          </div>

          <div className="space-y-8">
            {WORK_EXPERIENCE.map((exp, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-xl bg-[#131210] border border-white/[0.08] relative overflow-hidden"
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-6 border-b border-white/[0.06]">
                  <div>
                    <div className="inline-flex items-center gap-2 mb-1">
                      <Briefcase
                        size={16}
                        className="text-[#E05A47]"
                        aria-hidden="true"
                      />
                      <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#F5F2EB]">
                        {exp.role}
                      </h3>
                    </div>
                    <div className="text-base text-[#E05A47] font-medium">
                      {exp.company}
                    </div>
                  </div>

                  <div className="text-left sm:text-right font-mono text-xs sm:text-[13px] text-[#B5ADA0]">
                    <div>{exp.period}</div>
                    <div className="mt-0.5">{exp.location}</div>
                  </div>
                </div>

                {/* 4 Verified Bullets */}
                <div className="mt-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#B5ADA0] mb-4">
                    Key Contributions & Impact
                  </h4>
                  <ul className="space-y-3.5">
                    {exp.highlights.map((bullet, bulletIdx) => (
                      <li
                        key={bulletIdx}
                        className="flex items-start gap-3 text-[15px] text-[#F5F2EB]/90 leading-relaxed"
                      >
                        <span className="text-[#E05A47] font-mono text-xs pt-1 select-none">
                          0{bulletIdx + 1}
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Metrics Callout Strip */}
                <div className="mt-8 pt-6 border-t border-white/[0.06] grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {exp.metrics.map((metric, mIdx) => (
                    <div
                      key={mIdx}
                      className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]"
                    >
                      <div className="font-serif text-lg font-bold text-[#E05A47]">
                        {metric.value}
                      </div>
                      <div className="text-xs text-[#B5ADA0] font-mono mt-0.5">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================
            SECTION 4: SKILLS
        ========================================================= */}
        <section
          id="skills"
          className="py-16 sm:py-20 border-b border-white/[0.08]"
          aria-labelledby="skills-title"
        >
          <div className="mb-10">
            <span className="text-xs font-mono tracking-widest uppercase text-[#E05A47] font-semibold">
              03 / Technical Stack
            </span>
            <h2
              id="skills-title"
              className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F2EB] mt-1"
            >
              Skills & Expertise
            </h2>
            <p className="text-sm text-[#B5ADA0] mt-1">
              Production-tested languages, frameworks, models, and
              infrastructure.
            </p>
          </div>

          {/* Grouped Chips */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="p-5 rounded-xl bg-[#131210] border border-white/[0.08] hover:border-white/15 transition-colors"
              >
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/[0.06]">
                  <Cpu
                    size={15}
                    className="text-[#E05A47]"
                    aria-hidden="true"
                  />
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#F5F2EB] font-semibold">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs font-mono font-medium rounded-md bg-white/[0.04] text-[#F5F2EB] border border-white/[0.08] hover:border-[#E05A47]/40 hover:bg-[#E05A47]/10 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================
            SECTION 5: EDUCATION & CERTIFICATIONS
        ========================================================= */}
        <section
          id="education"
          className="py-16 sm:py-20 border-b border-white/[0.08]"
          aria-labelledby="education-title"
        >
          <div className="mb-10">
            <span className="text-xs font-mono tracking-widest uppercase text-[#E05A47] font-semibold">
              04 / Background
            </span>
            <h2
              id="education-title"
              className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F2EB] mt-1"
            >
              Education & Certifications
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Education Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <GraduationCap
                  size={18}
                  className="text-[#E05A47]"
                  aria-hidden="true"
                />
                <h3 className="font-serif text-xl font-bold text-[#F5F2EB]">
                  Education
                </h3>
              </div>

              <div className="space-y-4">
                {EDUCATION_LIST.map((edu, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-[#131210] border border-white/[0.08]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-serif font-semibold text-base sm:text-lg text-[#F5F2EB]">
                        {edu.degree}
                      </h4>
                      <span className="text-xs font-mono text-[#B5ADA0] whitespace-nowrap">
                        {edu.period}
                      </span>
                    </div>

                    <div className="text-sm text-[#B5ADA0] mt-1">
                      {edu.institution}
                    </div>

                    <div className="mt-3 inline-block px-2.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-[#E05A47] font-medium">
                      {edu.grade}
                    </div>
                  </div>
                ))}
              </div>

              {/* Honors Card */}
              {HONORS_LIST.map((honor, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-white/[0.02] border border-[#E05A47]/30"
                >
                  <div className="flex items-center gap-2 text-[#E05A47] text-xs font-mono uppercase tracking-wider font-semibold mb-1">
                    <Award size={14} aria-hidden="true" />
                    <span>Honor & Recognition</span>
                  </div>
                  <h4 className="font-serif font-semibold text-base text-[#F5F2EB]">
                    {honor.title} ({honor.year})
                  </h4>
                  <p className="text-xs sm:text-[13px] text-[#B5ADA0] mt-1.5 leading-relaxed">
                    {honor.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Certifications Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <Award
                  size={18}
                  className="text-[#E05A47]"
                  aria-hidden="true"
                />
                <h3 className="font-serif text-xl font-bold text-[#F5F2EB]">
                  Certifications
                </h3>
              </div>

              <div className="space-y-3">
                {CERTIFICATIONS_LIST.map((cert, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#131210] border border-white/[0.08] flex items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`text-sm mt-0.5 ${
                          cert.status === "Completed"
                            ? "text-emerald-400"
                            : "text-[#E05A47]"
                        }`}
                        aria-hidden="true"
                      >
                        {cert.status === "Completed" ? "✓" : "◔"}
                      </span>
                      <div>
                        <div className="text-sm font-medium text-[#F5F2EB]">
                          {cert.name}
                        </div>
                        {cert.note && (
                          <div className="text-[11px] font-mono text-[#E05A47]/80 mt-0.5">
                            {/* Verified note for reviewer / student */}
                            {cert.note}
                          </div>
                        )}
                      </div>
                    </div>

                    <span className="text-xs font-mono text-[#B5ADA0] whitespace-nowrap">
                      {cert.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            HOW I WORK PARAGRAPH (Professional 2-3 line philosophy)
        ========================================================= */}
        <section
          className="py-12 border-b border-white/[0.08]"
          aria-labelledby="how-i-work-title"
        >
          <div className="p-6 sm:p-8 rounded-xl bg-gradient-to-r from-[#131210] to-[#181614] border border-white/[0.08]">
            <span
              id="how-i-work-title"
              className="text-xs font-mono uppercase tracking-widest text-[#E05A47] font-semibold"
            >
              How I Work
            </span>
            <p className="font-serif text-lg sm:text-xl text-[#F5F2EB] mt-3 leading-relaxed">
              I focus on clean seams between client, API, and data, shipping
              reliable features first and polishing with telemetry. Production
              code should be predictable, well-tested, and maintainable.
            </p>
          </div>
        </section>

        {/* =========================================================
            SECTION 6: CONTACT
        ========================================================= */}
        <section
          id="contact"
          className="py-16 sm:py-24"
          aria-labelledby="contact-heading"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono tracking-widest uppercase text-[#E05A47] font-semibold">
                05 / Get in Touch
              </span>
              <h2
                id="contact-heading"
                className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F2EB] mt-2 mb-4 leading-tight"
              >
                {CONTACT_DATA.heading}
              </h2>
              <p className="text-base text-[#B5ADA0] max-w-lg mb-8 leading-relaxed">
                {CONTACT_DATA.subheading}
              </p>

              {/* Direct Email Action with Copy button */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#E05A47] hover:bg-[#ef6e5d] text-[#0A0908] font-semibold text-sm sm:text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E05A47]"
                >
                  <Mail size={18} aria-hidden="true" />
                  <span>{CONTACT_DATA.email}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>

                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-sm font-medium text-[#F5F2EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47]"
                  aria-label="Copy email address to clipboard"
                >
                  {copiedEmail ? (
                    <>
                      <Check
                        size={16}
                        className="text-emerald-400"
                        aria-hidden="true"
                      />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Contact Details & Links */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
              <a
                href={CONTACT_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[#131210] border border-white/[0.08] hover:border-[#E05A47]/40 flex items-center justify-between group transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47]"
              >
                <div className="flex items-center gap-3">
                  <Linkedin
                    size={18}
                    className="text-[#B5ADA0] group-hover:text-[#E05A47] transition-colors"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs text-[#B5ADA0] font-mono uppercase">
                      LinkedIn
                    </div>
                    <div className="text-sm font-medium text-[#F5F2EB]">
                      linkedin.com/in/shanjaimr
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-[#B5ADA0] group-hover:text-[#F5F2EB] transition-colors"
                  aria-hidden="true"
                />
              </a>

              <a
                href={CONTACT_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[#131210] border border-white/[0.08] hover:border-[#E05A47]/40 flex items-center justify-between group transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47]"
              >
                <div className="flex items-center gap-3">
                  <Github
                    size={18}
                    className="text-[#B5ADA0] group-hover:text-[#E05A47] transition-colors"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs text-[#B5ADA0] font-mono uppercase">
                      GitHub
                    </div>
                    <div className="text-sm font-medium text-[#F5F2EB]">
                      github.com/Shanjai24
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-[#B5ADA0] group-hover:text-[#F5F2EB] transition-colors"
                  aria-hidden="true"
                />
              </a>

              <a
                href={CONTACT_DATA.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[#131210] border border-white/[0.08] hover:border-[#E05A47]/40 flex items-center justify-between group transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47]"
              >
                <div className="flex items-center gap-3">
                  <Code2
                    size={18}
                    className="text-[#B5ADA0] group-hover:text-[#E05A47] transition-colors"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs text-[#B5ADA0] font-mono uppercase">
                      LeetCode
                    </div>
                    <div className="text-sm font-medium text-[#F5F2EB]">
                      leetcode.com/Shanjai24
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-[#B5ADA0] group-hover:text-[#F5F2EB] transition-colors"
                  aria-hidden="true"
                />
              </a>

              <a
                href={`tel:${CONTACT_DATA.phoneRaw}`}
                className="p-4 rounded-xl bg-[#131210] border border-white/[0.08] hover:border-[#E05A47]/40 flex items-center justify-between group transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47]"
              >
                <div className="flex items-center gap-3">
                  <Phone
                    size={18}
                    className="text-[#B5ADA0] group-hover:text-[#E05A47] transition-colors"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs text-[#B5ADA0] font-mono uppercase">
                      Phone
                    </div>
                    <div className="text-sm font-medium text-[#F5F2EB]">
                      {CONTACT_DATA.phone}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-[#B5ADA0] group-hover:text-[#F5F2EB] transition-colors"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          FOOTER
      ========================================================= */}
      <footer className="border-t border-white/[0.08] py-8 text-xs font-mono text-[#B5ADA0]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>© 2026 Shanjai M R · SDE &amp; AI Engineer</div>
          <div className="text-[#B5ADA0]/80">
            Set in Fraunces, Inter &amp; JetBrains Mono
          </div>
        </div>
      </footer>
    </div>
  );
}

/* =========================================================
   PROJECT CARD SUB-COMPONENT
========================================================= */

function ProjectCard({
  project,
  isExpanded,
  onToggleExpand,
}: {
  project: Project;
  isExpanded: boolean;
  onToggleExpand: () => void;
}) {
  const hasLiveLink = isValidLink(project.liveUrl);
  const hasGithubLink = isValidLink(project.githubUrl);

  return (
    <article className="p-6 sm:p-7 rounded-xl bg-[#131210] border border-white/[0.08] hover:border-white/20 transition-all flex flex-col justify-between h-full group">
      <div>
        {/* Card Header: Title and One-line Summary */}
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#F5F2EB] group-hover:text-[#E05A47] transition-colors">
          {project.title}
        </h3>
        <p className="text-sm sm:text-[15px] text-[#B5ADA0] mt-2 leading-relaxed">
          {project.summary}
        </p>

        {/* ONE Bold Metric or Outcome */}
        <div className="my-4 p-3 rounded-lg bg-white/[0.025] border-l-2 border-[#E05A47] text-xs sm:text-[13px] font-mono text-[#F5F2EB] leading-snug">
          <span className="text-[#E05A47] font-semibold">Outcome: </span>
          {project.metric}
        </div>

        {/* Tech Chips */}
        <div
          className="flex flex-wrap gap-1.5 mb-5"
          aria-label="Technologies used"
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-white/[0.04] text-[#B5ADA0] border border-white/[0.06]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div>
        {/* Expandable Problem / What I built / Result */}
        <div className="pt-3 border-t border-white/[0.06]">
          <button
            onClick={onToggleExpand}
            className="w-full flex items-center justify-between py-1 text-xs font-mono text-[#B5ADA0] hover:text-[#F5F2EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47] rounded-sm"
            aria-expanded={isExpanded}
          >
            <span>
              {isExpanded ? "Hide case details" : "Problem · Solution · Result"}
            </span>
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>

          {isExpanded && (
            <div className="mt-3 space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[#B5ADA0] p-3 rounded-lg bg-black/40 border border-white/[0.04]">
              <div>
                <strong className="text-[#F5F2EB] font-medium font-mono text-[11px] block uppercase text-[#E05A47]">
                  Problem
                </strong>
                <p className="mt-0.5">{project.problem}</p>
              </div>
              <div>
                <strong className="text-[#F5F2EB] font-medium font-mono text-[11px] block uppercase text-[#E05A47]">
                  What I Built
                </strong>
                <p className="mt-0.5">{project.whatIBuilt}</p>
              </div>
              <div>
                <strong className="text-[#F5F2EB] font-medium font-mono text-[11px] block uppercase text-[#E05A47]">
                  Result
                </strong>
                <p className="mt-0.5">{project.result}</p>
              </div>
            </div>
          )}
        </div>

        {/* Links: Live Demo & GitHub */}
        {(hasLiveLink || hasGithubLink) && (
          <div className="flex items-center gap-3 pt-4 mt-2">
            {hasLiveLink && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#E05A47] hover:bg-[#ef6e5d] text-[#0A0908] text-xs font-semibold font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47]"
              >
                <span>Live Demo</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            )}

            {hasGithubLink && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[#F5F2EB] text-xs font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47]"
              >
                <Github size={13} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
