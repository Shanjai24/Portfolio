import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo, useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  PawPrint,
  Sprout,
  Users,
  FileSearch2,
  FileText,
  Terminal,
  Code2,
  Sun,
  Moon,
  ShieldAlert,
  Menu,
  X,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shanjai M R | Full-Stack and AI Engineer" },
      {
        name: "description",
        content:
          "Final-year IT student building full-stack and applied AI products. React, Node, Python, RAG. Open to SDE and Intern roles.",
      },
      {
        property: "og:title",
        content: "Shanjai M R | Full-Stack and AI Engineer",
      },
      {
        property: "og:description",
        content:
          "Final-year IT student building full-stack and applied AI products. React, Node, Python, RAG. Open to SDE and Intern roles.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

/* =========================================================
   CONTENT & DATA
   Unified projects showing SDE, AI, and Full-Stack facets
========================================================= */

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const STANDARDS = [
  {
    n: "I",
    title: "Ship, then polish.",
    body: "A merged pull request beats a perfect branch. I build, gather telemetry, then optimize for speed and elegance - never in reverse.",
  },
  {
    n: "II",
    title: "Own the seams.",
    body: "The bugs live where a frontend meets an API meets a database schema. Writing the whole seam means nothing falls through it.",
  },
  {
    n: "III",
    title: "Read the code first.",
    body: "Before adding new lines, I read the existing context. Half of good engineering is avoiding duplicate implementations.",
  },
  {
    n: "IV",
    title: "Boring is a feature.",
    body: "Production systems should be silent at 3 a.m. Clever code is a liability that gets dressed up as a badge of honor.",
  },
];

const NUMBERS = [
  { v: 410, suffix: "+", label: "DSA problems solved" },
  { v: 7, suffix: " mo", label: "internship in prod" },
  { v: 4, suffix: "", label: "Projects completed" },
  { v: 30, suffix: "%", label: "fewer production bugs" },
];

const PROJECTS: ProjectItem[] = [
  {
    id: "agropredict",
    icon: Sprout,
    name: "AgroPredict (HarvestIQ)",
    meta: "Two-member team",
    problem:
      "Smallholder farmers struggle with uncertain rainfall, unpredictable borewell yields, and lack accessible, localized agronomy guidance.",
    whatIBuilt:
      "Crop recommendation, yield prediction, borewell risk, and advisory chat in Tamil, Hindi, and English. Built in a two-member team with React, Express, MongoDB, Flask, scikit-learn, ChromaDB, and Gemini.",
    stack: [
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
  },
  {
    id: "job",
    icon: FileSearch2,
    name: "AI Job Predictor and Resume Matcher",
    problem:
      "Traditional ATS systems rely on rigid keyword lookups that falsely reject qualified candidates and slow recruiter screening pipelines.",
    whatIBuilt:
      "Resume parsing with hybrid semantic and feature scoring, built with React, Node, FastAPI, MySQL, and sentence-transformers.",
    stack: ["React", "Node", "FastAPI", "MySQL", "sentence-transformers"],
  },
  {
    id: "wildlife",
    icon: PawPrint,
    name: "Wildlife Rescue",
    problem:
      "Bystander wildlife distress reports often lack precise species identification and injury severity, slowing volunteer veterinarian response times.",
    whatIBuilt:
      "Incident reporting and rescue coordination built with React, Flask, MySQL, Gemini Vision, and scikit-learn.",
    stack: ["React", "Flask", "MySQL", "Gemini Vision", "scikit-learn"],
    githubUrl: "https://github.com/Shanjai24/WildlifeRescue",
  },
  {
    id: "meets",
    icon: Users,
    name: "BIT-Meets",
    problem:
      "Academic facilities faced recurring double-bookings, manual room approval bottlenecks, and untracked attendance records.",
    whatIBuilt:
      "Scheduling, attendance, and email reminders built with React, Node, Express, MySQL, and Sequelize.",
    stack: ["React", "Node", "Express", "MySQL", "Sequelize"],
    githubUrl: "https://github.com/Shanjai24/MeetsOrganization",
  },
  {
    id: "mcpguard",
    icon: ShieldAlert,
    name: "MCPGuard",
    status: "In progress",
    problem:
      "MCP servers need static security checks to catch potential issues before deployment.",
    whatIBuilt:
      "Security scanner for MCP servers; static analyser with 23 rules and 60 tests, built with Python, Bandit, and YAML rules.",
    stack: ["Python", "Bandit", "YAML rules"],
  },
];

const EXPERIENCE = {
  role: "Full-Stack Development Intern",
  org: "Crayon'd",
  period: "Sep 2024 - Apr 2025",
  place: "Chennai, IN",
  notes: [
    "Shipped 10+ React.js + Tailwind components for a production web dashboard, backed by Node.js / Express APIs and MySQL, contributing to about 30% higher engagement.",
    "Cut data-retrieval latency 20% via optimized REST integration and considered state management.",
    "Eliminated 30% of critical production bugs through systematic debugging and root-cause work.",
    "Ran the full Agile cycle for seven months at a 95% sprint completion rate.",
  ],
};

const EDUCATION = [
  {
    school: "Bannari Amman Institute of Technology",
    detail: "B.Tech, Information Technology - CGPA 7.73",
    date: "2023 - 2027",
  },
  {
    school: "K.G. Matric Hr. Sec. School",
    detail: "HSC, Computer Science - 90.67%",
    date: "2022 - 2023",
  },
];

const CERTS = [
  { name: "SAP Certified: SAP Generative AI Developer", date: "Oct 2026" },
  { name: "OCI 2025 AI Foundations Associate", date: "" },
  { name: "Microsoft Azure AI Fundamentals", date: "" },
  { name: "Wipro TalentNext: Database Solutions Expert", date: "2026" },
  { name: "NPTEL Cloud Computing", date: "" },
  { name: "HackerRank JavaScript", date: "" },
  { name: "freeCodeCamp Responsive Web Design", date: "" },
];

// Color-coded skills categorization
const SKILLS_CATEGORIES = {
  sde: {
    label: "CS & Systems (SDE)",
    color: "#E05A47",
    skills: [
      "Java",
      "DSA",
      "OOP",
      "SQL",
      "MySQL",
      "PostgreSQL",
      "Git",
      "GitHub",
      "Docker",
      "Agile",
    ],
  },
  ai: {
    label: "Applied AI & Data",
    color: "#E5A93B",
    skills: [
      "Python",
      "Gemini API",
      "LangChain",
      "RAG",
      "scikit-learn",
      "NLP",
      "Pandas",
      "NumPy",
    ],
  },
  fullstack: {
    label: "Frontend & Product",
    color: "#8E9A68",
    skills: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "Tailwind",
      "Vite",
      "Node.js",
      "Express",
      "FastAPI",
      "Flask",
      "REST",
      "MongoDB",
      "Sequelize",
      "JWT",
      "OAuth 2.0",
    ],
  },
};

const ALL_SKILLS = [
  ...SKILLS_CATEGORIES.sde.skills,
  ...SKILLS_CATEGORIES.ai.skills,
  ...SKILLS_CATEGORIES.fullstack.skills,
];

/* =========================================================
   ANIMATION PRIMITIVES
========================================================= */

function LineReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <span
      ref={ref}
      className={className}
      style={{ display: "block", overflow: "hidden", paddingBottom: "0.12em" }}
    >
      <span
        style={{
          display: "inline-block",
          transform: shown ? "translateY(0)" : "translateY(105%)",
          transition: `transform 1.05s cubic-bezier(.2,.7,.15,1) ${delay}ms`,
        }}
      >
        {children}
      </span>
    </span>
  );
}

function Rise({
  children,
  delay = 0,
  y = 18,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : `translateY(${y}px)`,
        transition: `opacity .9s ease ${delay}ms, transform .9s cubic-bezier(.2,.7,.15,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Rule({
  delay = 0,
  color = "var(--rule)",
}: {
  delay?: number;
  color?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{
        position: "relative",
        height: 1,
        background: "transparent",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: color,
          transformOrigin: "left center",
          transform: `scaleX(${on ? 1 : 0})`,
          transition: `transform 1.1s cubic-bezier(.7,.02,.15,1) ${delay}ms`,
        }}
      />
    </div>
  );
}

function CountUp({
  to,
  suffix = "",
  duration = 1600,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(to * eased));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [to, duration]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

function Magnetic({
  children,
  strength = 0.25,
  className,
  style,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [t, setT] = useState({ x: 0, y: 0 });
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    setT({ x, y });
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setT({ x: 0, y: 0 })}
      className={className}
      style={{
        ...style,
        display: "inline-block",
        transform: `translate(${t.x}px, ${t.y}px)`,
        transition: "transform .4s cubic-bezier(.2,.7,.15,1)",
      }}
    >
      {children}
    </div>
  );
}

function CustomCursor() {
  const dot = useRef<HTMLDivElement | null>(null);
  const ring = useRef<HTMLDivElement | null>(null);
  const pos = useRef({ x: -100, y: -100 });
  const rpos = useRef({ x: -100, y: -100 });
  const scale = useRef(1);
  const target = useRef(1);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      const t = e.target as HTMLElement;
      target.current = t.closest("a,button,[data-hover]") ? 2.6 : 1;
    };
    window.addEventListener("mousemove", move);

    let raf = 0;
    const loop = () => {
      rpos.current.x += (pos.current.x - rpos.current.x) * 0.18;
      rpos.current.y += (pos.current.y - rpos.current.y) * 0.18;
      scale.current += (target.current - scale.current) * 0.15;
      if (dot.current) {
        dot.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
      }
      if (ring.current) {
        ring.current.style.transform = `translate(${rpos.current.x}px, ${rpos.current.y}px) translate(-50%, -50%) scale(${scale.current})`;
        ring.current.style.opacity = scale.current > 1.5 ? "1" : "0.55";
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;
  return (
    <>
      <div
        ref={ring}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 20,
          height: 20,
          borderRadius: "50%",
          border: "1px solid var(--ink)",
          pointerEvents: "none",
          zIndex: 9999,
          mixBlendMode: "difference",
          transition: "opacity .3s",
        }}
      />
      <div
        ref={dot}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: "var(--accent)",
          pointerEvents: "none",
          zIndex: 9999,
        }}
      />
    </>
  );
}

function ScrollLine() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? window.scrollY / h : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background: "transparent",
        zIndex: 100,
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${p * 100}%`,
          background: "var(--accent)",
          transition: "width .1s linear",
        }}
      />
    </div>
  );
}

/* =========================================================
   COMPONENTS
========================================================= */

// Interactive SVG Radar Chart visualizing SDE, AI, Full-Stack balances
function InteractiveRadar({
  activeAxis,
  setActiveAxis,
}: {
  activeAxis: string;
  setActiveAxis: (axis: string) => void;
}) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const containerRef = useRef<SVGSVGElement | null>(null);
  const isDragging = useRef(false);

  const vertices = {
    sde: { x: 0, y: -65, label: "Systems & SDE" },
    ai: { x: 56, y: 33, label: "Applied AI" },
    fullstack: { x: -56, y: 33, label: "Full-Stack" },
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    updateCoords(e);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    updateCoords(e);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  const updateCoords = (e: React.PointerEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const rawX = ((e.clientX - rect.left) / width) * 200 - 100;
    const rawY = ((e.clientY - rect.top) / height) * 200 - 100;

    const dist = Math.sqrt(rawX * rawX + rawY * rawY);
    let targetX = rawX;
    let targetY = rawY;
    if (dist > 70) {
      targetX = (rawX / dist) * 70;
      targetY = (rawY / dist) * 70;
    }

    setCoords({ x: targetX, y: targetY });

    const distToSde = Math.hypot(
      targetX - vertices.sde.x,
      targetY - vertices.sde.y,
    );
    const distToAi = Math.hypot(
      targetX - vertices.ai.x,
      targetY - vertices.ai.y,
    );
    const distToFs = Math.hypot(
      targetX - vertices.fullstack.x,
      targetY - vertices.fullstack.y,
    );

    const min = Math.min(distToSde, distToAi, distToFs);
    if (Math.hypot(targetX, targetY) < 15) {
      setActiveAxis("balanced");
    } else if (min === distToSde) {
      setActiveAxis("sde");
    } else if (min === distToAi) {
      setActiveAxis("ai");
    } else {
      setActiveAxis("fullstack");
    }
  };

  const values = useMemo(() => {
    const sdePct = Math.max(
      0,
      Math.min(
        100,
        Math.round(50 - coords.y * 0.7 + (activeAxis === "sde" ? 10 : 0)),
      ),
    );
    const aiPct = Math.max(
      0,
      Math.min(
        100,
        Math.round(
          25 + coords.y * 0.35 + coords.x * 0.6 + (activeAxis === "ai" ? 10 : 0),
        ),
      ),
    );
    const fsPct = Math.max(
      0,
      Math.min(
        100,
        Math.round(
          25 +
            coords.y * 0.35 -
            coords.x * 0.6 +
            (activeAxis === "fullstack" ? 10 : 0),
        ),
      ),
    );

    const total = sdePct + aiPct + fsPct || 1;
    return {
      sde: Math.round((sdePct / total) * 100),
      ai: Math.round((aiPct / total) * 100),
      fs: Math.round((fsPct / total) * 100),
    };
  }, [coords, activeAxis]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "min(240px, 72vw)",
          height: "min(240px, 72vw)",
        }}
      >
        <svg
          ref={containerRef}
          viewBox="-100 -100 200 200"
          style={{
            width: "100%",
            height: "100%",
            overflow: "visible",
            cursor: "crosshair",
            touchAction: "none",
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          <polygon
            points="0,-65 56,33 -56,33"
            fill="var(--rule)"
            fillOpacity="0.05"
            stroke="var(--ink)"
            strokeWidth="1"
            strokeOpacity="0.15"
          />
          <polygon
            points="0,-43 37,22 -37,22"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="0.8"
            strokeOpacity="0.1"
            strokeDasharray="2 3"
          />
          <polygon
            points="0,-21 18,11 -18,11"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="0.8"
            strokeOpacity="0.1"
            strokeDasharray="1 2"
          />

          <line
            x1="0"
            y1="0"
            x2="0"
            y2="-65"
            stroke="var(--ink)"
            strokeWidth="0.8"
            strokeOpacity="0.15"
          />
          <line
            x1="0"
            y1="0"
            x2="56"
            y2="33"
            stroke="var(--ink)"
            strokeWidth="0.8"
            strokeOpacity="0.15"
          />
          <line
            x1="0"
            y1="0"
            x2="-56"
            y2="33"
            stroke="var(--ink)"
            strokeWidth="0.8"
            strokeOpacity="0.15"
          />

          <polygon
            points={`0,${-65 * (values.sde / 100)} ${56 * (values.ai / 100)},${33 * (values.ai / 100)} ${-56 * (values.fs / 100)},${33 * (values.fs / 100)}`}
            fill="var(--accent)"
            fillOpacity="0.18"
            stroke="var(--accent)"
            strokeWidth="1.5"
            style={{ transition: "all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)" }}
          />

          {Object.entries(vertices).map(([key, node]) => {
            const isSel = activeAxis === key;
            const markerColor =
              key === "sde"
                ? SKILLS_CATEGORIES.sde.color
                : key === "ai"
                  ? SKILLS_CATEGORIES.ai.color
                  : SKILLS_CATEGORIES.fullstack.color;
            return (
              <g key={key}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isSel ? 7 : 4}
                  fill={isSel ? markerColor : "var(--ink)"}
                  style={{ transition: "all 0.25s" }}
                />
                <text
                  x={node.x * 1.25}
                  y={node.y * 1.25 + (key === "sde" ? -4 : 4)}
                  textAnchor="middle"
                  className="mono"
                  style={{
                    fontSize: 8.5,
                    fontWeight: isSel ? "bold" : "normal",
                    fill: isSel ? markerColor : "var(--muted)",
                    transition: "fill 0.25s",
                    letterSpacing: 0.5,
                  }}
                >
                  {node.label.toUpperCase()}
                </text>
              </g>
            );
          })}

          <g transform={`translate(${coords.x}, ${coords.y})`}>
            <circle
              r="14"
              fill="var(--accent)"
              fillOpacity="0.08"
              stroke="var(--accent)"
              strokeWidth="0.8"
              strokeDasharray="2 2"
            />
            <circle
              r="6"
              fill="var(--bg)"
              stroke="var(--accent)"
              strokeWidth="2.5"
              style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.15))" }}
            />
          </g>
        </svg>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 12,
          width: "100%",
          maxWidth: 280,
          textAlign: "center",
        }}
      >
        <div style={{ borderRight: "1px solid var(--rule)" }}>
          <div
            className="serif"
            style={{
              fontSize: 18,
              fontWeight: 600,
              color:
                activeAxis === "sde" ? SKILLS_CATEGORIES.sde.color : "inherit",
            }}
          >
            {values.sde}%
          </div>
          <div
            className="mono"
            style={{ fontSize: 9, letterSpacing: 0.5, color: "var(--muted)" }}
          >
            SDE CORE
          </div>
        </div>
        <div style={{ borderRight: "1px solid var(--rule)" }}>
          <div
            className="serif"
            style={{
              fontSize: 18,
              fontWeight: 600,
              color:
                activeAxis === "ai" ? SKILLS_CATEGORIES.ai.color : "inherit",
            }}
          >
            {values.ai}%
          </div>
          <div
            className="mono"
            style={{ fontSize: 9, letterSpacing: 0.5, color: "var(--muted)" }}
          >
            APPLIED AI
          </div>
        </div>
        <div>
          <div
            className="serif"
            style={{
              fontSize: 18,
              fontWeight: 600,
              color:
                activeAxis === "fullstack"
                  ? SKILLS_CATEGORIES.fullstack.color
                  : "inherit",
            }}
          >
            {values.fs}%
          </div>
          <div
            className="mono"
            style={{ fontSize: 9, letterSpacing: 0.5, color: "var(--muted)" }}
          >
            FULL-STACK
          </div>
        </div>
      </div>
      <div
        className="mono"
        style={{ fontSize: 10, color: "var(--muted)", fontStyle: "italic" }}
      >
        Drag the target to adjust your focus
      </div>
    </div>
  );
}

// Draggable Interactive CLI Terminal widget
interface HistoryItem {
  cmd: string;
  res: ReactNode;
}
function TerminalConsole() {
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      cmd: "help",
      res: "Available commands: about, skills, projects, contact, matrix, clear",
    },
  ]);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(true);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [matrixActive, setMatrixActive] = useState(false);
  const termBodyRef = useRef<HTMLDivElement | null>(null);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCmd = input.trim().toLowerCase();
    if (!cleanCmd) return;

    let response: ReactNode = "";
    if (cleanCmd === "clear") {
      setHistory([]);
      setInput("");
      setMatrixActive(false);
      return;
    } else if (cleanCmd === "matrix") {
      setMatrixActive(true);
      response = "Digital rain simulated. Type 'clear' or command to reset.";
    } else if (cleanCmd === "help") {
      response =
        "Available commands: about, skills, projects, contact, matrix, clear";
      setMatrixActive(false);
    } else if (cleanCmd === "about") {
      response = (
        <div>
          Shanjai M R - Final-year IT student (2027), open to SDE and Intern
          roles.
          <br />
          410+ DSA problems solved. Location: Coimbatore, India.
          <br />
          Focus: Decoupled reliable architectures, practical AI models, and
          clean user experience.
        </div>
      );
      setMatrixActive(false);
    } else if (cleanCmd === "skills") {
      response = (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "82px 1fr",
            gap: 8,
          }}
        >
          <span style={{ color: "var(--accent)" }}>[SDE]</span>
          <span>Java, DSA, OOP, MySQL, PostgreSQL, Git</span>
          <span style={{ color: "var(--olive)" }}>[AI/ML]</span>
          <span>Python, Gemini API, LangChain, RAG, scikit-learn, NLP</span>
          <span style={{ color: "var(--muted)" }}>[FullStack]</span>
          <span>React, TypeScript, Node.js, FastAPI, Flask, REST</span>
        </div>
      );
      setMatrixActive(false);
    } else if (cleanCmd === "projects") {
      response = (
        <div>
          - AgroPredict (HarvestIQ): Crop, yield, borewell risk &amp; advisory
          chat (Tamil, Hindi, English).
          <br />
          - AI Job Predictor and Resume Matcher: Hybrid semantic and feature
          scoring.
          <br />
          - Wildlife Rescue: React, Flask, MySQL, Gemini Vision, scikit-learn.
          <br />
          - BIT-Meets: Scheduling, attendance, email reminders.
          <br />- MCPGuard (In progress): Static analyser for MCP servers (23
          rules, 60 tests).
        </div>
      );
      setMatrixActive(false);
    } else if (cleanCmd === "contact") {
      response =
        "Email: shanjaimr245@gmail.com | GitHub: @Shanjai24 | LeetCode: leetcode.com/Shanjai24";
      setMatrixActive(false);
    } else {
      response = `Command not recognized: '${cleanCmd}'. Type 'help' for options.`;
    }

    setHistory((prev) => [...prev, { cmd: input, res: response }]);
    setInput("");
  };

  useEffect(() => {
    if (termBodyRef.current) {
      termBodyRef.current.scrollTop = termBodyRef.current.scrollHeight;
    }
  }, [history, matrixActive]);

  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });

  const onPointerDown = (e: React.PointerEvent) => {
    if (
      (e.target as HTMLElement).closest(".term-controls") ||
      (e.target as HTMLElement).closest("input")
    )
      return;
    isDragging.current = true;
    dragStart.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    setPos({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y,
    });
  };

  const onPointerUp = () => {
    isDragging.current = false;
  };

  if (!isOpen)
    return (
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Open terminal console"
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          zIndex: 1000,
          background: "var(--ink)",
          color: "var(--bg)",
          border: "none",
          width: 50,
          height: 50,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
          cursor: "pointer",
        }}
      >
        <Terminal size={22} />
      </button>
    );

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      style={{
        position: "relative",
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        width: "100%",
        maxWidth: 420,
        background: "rgba(10, 9, 8, 0.95)",
        border: "1px solid var(--rule)",
        borderRadius: 8,
        color: "#1dfb1d",
        overflow: "hidden",
        boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
        zIndex: 50,
      }}
    >
      <div
        onPointerDown={onPointerDown}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "8px 12px",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          background: "rgba(30, 30, 30, 0.5)",
          cursor: "move",
          userSelect: "none",
        }}
      >
        <div style={{ display: "flex", gap: 6 }} className="term-controls">
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Minimize terminal"
            style={{
              border: "none",
              background: "#ff5f56",
              width: 10,
              height: 10,
              borderRadius: "50%",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <X size={6} style={{ color: "transparent" }} />
          </button>
          <button
            onClick={() => setPos({ x: 0, y: 0 })}
            aria-label="Reset terminal position"
            style={{
              border: "none",
              background: "#ffbd2e",
              width: 10,
              height: 10,
              borderRadius: "50%",
              cursor: "pointer",
            }}
          />
          <button
            aria-hidden="true"
            tabIndex={-1}
            style={{
              border: "none",
              background: "#27c93f",
              width: 10,
              height: 10,
              borderRadius: "50%",
            }}
          />
        </div>
        <div
          className="mono"
          style={{ fontSize: 9.5, color: "var(--muted)", letterSpacing: 0.8 }}
        >
          shanjai@terminal: ~
        </div>
        <Terminal size={12} style={{ color: "var(--muted)" }} />
      </div>

      <div
        ref={termBodyRef}
        className="mono"
        style={{
          padding: 16,
          height: 230,
          overflowY: "auto",
          fontSize: 11,
          lineHeight: 1.5,
          position: "relative",
        }}
      >
        {matrixActive && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              opacity: 0.15,
              overflow: "hidden",
              color: "#1dfb1d",
            }}
          >
            {Array(10)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="matrix-rain"
                  style={{
                    position: "absolute",
                    top: -200,
                    left: `${i * 10}%`,
                    animation: `matrixFall ${2 + Math.random() * 3}s linear infinite`,
                    animationDelay: `${Math.random() * 2}s`,
                    whiteSpace: "pre-line",
                  }}
                >
                  {Array(15)
                    .fill(0)
                    .map(() =>
                      String.fromCharCode(33 + Math.floor(Math.random() * 93)),
                    )
                    .join("\n")}
                </div>
              ))}
          </div>
        )}

        <div>shanjai_os v1.0.4 - Initialized successfully.</div>
        <div>Type &apos;help&apos; to begin.</div>

        {history.map((h, idx) => (
          <div key={idx} style={{ marginTop: 8 }}>
            <div style={{ display: "flex", gap: 6 }}>
              <span style={{ color: "var(--muted)" }}>$</span>
              <span>{h.cmd}</span>
            </div>
            <div style={{ marginTop: 2, color: "#fff", opacity: 0.9 }}>
              {h.res}
            </div>
          </div>
        ))}

        <form
          onSubmit={handleCommand}
          style={{ display: "flex", gap: 6, marginTop: 10 }}
        >
          <span style={{ color: "var(--accent)" }}>$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "#1dfb1d",
              fontSize: 11,
              minWidth: 0,
            }}
            className="mono"
            placeholder="Type command..."
            aria-label="Terminal command input"
          />
        </form>
      </div>
    </div>
  );
}

// Project Bento Cards
interface ProjectItem {
  id: string;
  name: string;
  meta?: string;
  status?: string;
  problem: string;
  whatIBuilt: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  icon: typeof PawPrint;
}

function BentoProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const Icon = project.icon;
  const hasLinks = Boolean(project.liveUrl || project.githubUrl);

  return (
    <Rise delay={index * 120}>
      <div
        className="project-bento-card"
        style={{
          background: "var(--card-bg)",
          border: "1px solid var(--card-border)",
          borderRadius: 16,
          padding: "clamp(18px, 3vw, 24px)",
          display: "flex",
          flexDirection: "column",
          gap: 18,
          position: "relative",
          height: "100%",
          minWidth: 0,
          transition: "box-shadow 0.3s, border-color 0.3s",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "start",
            gap: 12,
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Icon
                size={18}
                strokeWidth={2}
                style={{ color: "var(--accent)", flexShrink: 0 }}
              />
              <h3
                className="serif"
                style={{
                  fontSize: "clamp(20px, 3vw, 24px)",
                  fontWeight: 500,
                  margin: 0,
                }}
              >
                {project.name}
              </h3>
            </div>
            {project.meta && (
              <div
                className="mono"
                style={{
                  fontSize: 10.5,
                  color: "var(--muted)",
                  letterSpacing: 0.6,
                  marginTop: 6,
                }}
              >
                {project.meta}
              </div>
            )}
          </div>
          {project.status && (
            <span
              className="mono"
              style={{
                fontSize: 9.5,
                letterSpacing: 1.1,
                textTransform: "uppercase",
                padding: "4px 9px",
                borderRadius: 999,
                border: "1px solid var(--accent)",
                color: "var(--accent)",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {project.status}
            </span>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <div
              className="mono"
              style={{
                fontSize: 10,
                letterSpacing: 1.4,
                textTransform: "uppercase",
                color: "var(--muted)",
                marginBottom: 4,
              }}
            >
              Problem
            </div>
            <p
              style={{
                margin: 0,
                fontSize: 14,
                lineHeight: 1.55,
                color: "var(--ink)",
                opacity: 0.88,
              }}
            >
              {project.problem}
            </p>
          </div>

          <div>
            <div
              className="mono"
              style={{
                fontSize: 10,
                letterSpacing: 1.4,
                textTransform: "uppercase",
                color: "var(--muted)",
                marginBottom: 4,
              }}
            >
              What I built
            </div>
            <p
              style={{
                margin: 0,
                fontSize: 14,
                lineHeight: 1.55,
                color: "var(--ink)",
                opacity: 0.88,
              }}
            >
              {project.whatIBuilt}
            </p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            marginTop: "auto",
          }}
        >
          {project.stack.map((s) => (
            <span
              key={s}
              className="mono"
              style={{
                fontSize: 9.5,
                padding: "3px 8px",
                background: "rgba(0,0,0,0.03)",
                border: "1px solid var(--rule)",
                borderRadius: 999,
                color: "var(--muted)",
              }}
            >
              {s}
            </span>
          ))}
        </div>

        {hasLinks && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              paddingTop: 14,
              borderTop: "1px solid var(--rule)",
            }}
          >
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                data-hover
                className="mono"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "8px 14px",
                  borderRadius: 999,
                  background: "var(--ink)",
                  color: "var(--bg)",
                  fontSize: 11,
                  letterSpacing: 0.8,
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                Live
                <ExternalLink size={12} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-hover
                className="mono"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "8px 14px",
                  borderRadius: 999,
                  border: "1px solid var(--rule)",
                  background: "transparent",
                  color: "var(--ink)",
                  fontSize: 11,
                  letterSpacing: 0.8,
                  textTransform: "uppercase",
                }}
              >
                <Github size={12} />
                Code
              </a>
            )}
          </div>
        )}
      </div>
    </Rise>
  );
}

/* =========================================================
   3D CONSTELLATION SKILL SPHERE
========================================================= */

function Constellation({ activeAxis }: { activeAxis: string }) {
  const box = useRef<HTMLDivElement | null>(null);
  const rot = useRef({ x: -0.15, y: 0, vx: 0.0006, vy: 0.0022 });
  const drag = useRef({ active: false, lx: 0, ly: 0 });
  const [, tick] = useState(0);
  const [hov, setHov] = useState<string | null>(null);
  const R = 175;

  const pts = useMemo(() => {
    const n = ALL_SKILLS.length;
    const phi = Math.PI * (Math.sqrt(5) - 1);
    return ALL_SKILLS.map((s, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = phi * i;
      return { x: Math.cos(th) * r, y, z: Math.sin(th) * r, name: s };
    });
  }, []);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      if (!drag.current.active) {
        rot.current.x += rot.current.vx;
        rot.current.y += rot.current.vy;
      }
      tick((n) => (n + 1) % 1e9);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const down = (e: PointerEvent) => {
      drag.current.active = true;
      drag.current.lx = e.clientX;
      drag.current.ly = e.clientY;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag.current.active) return;
      const dx = e.clientX - drag.current.lx;
      const dy = e.clientY - drag.current.ly;
      drag.current.lx = e.clientX;
      drag.current.ly = e.clientY;
      rot.current.y += dx * 0.005;
      rot.current.x += dy * 0.005;
      rot.current.vy = dx * 0.0004;
      rot.current.vx = dy * 0.0004;
    };
    const up = (e: PointerEvent) => {
      drag.current.active = false;
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        /* noop */
      }
      if (Math.abs(rot.current.vy) < 0.0008) rot.current.vy = 0.0022;
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  const cx = Math.cos(rot.current.x),
    sx = Math.sin(rot.current.x);
  const cy = Math.cos(rot.current.y),
    sy = Math.sin(rot.current.y);

  const rendered = pts
    .map((p, i) => {
      const x = p.x * cy + p.z * sy;
      let z = -p.x * sy + p.z * cy;
      const y = p.y * cx - z * sx;
      z = p.y * sx + z * cx;
      const depth = (z + 1) / 2;
      return { i, x: x * R, y: y * R, depth, name: p.name };
    })
    .sort((a, b) => a.depth - b.depth);

  const getSkillCategory = (name: string) => {
    if (SKILLS_CATEGORIES.sde.skills.includes(name)) return "sde";
    if (SKILLS_CATEGORIES.ai.skills.includes(name)) return "ai";
    return "fullstack";
  };

  const getCategoryColor = (cat: string) => {
    if (cat === "sde") return "#E05A47";
    if (cat === "ai") return "#E5A93B";
    return "#8E9A68";
  };

  return (
    <div
      ref={box}
      data-hover
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 440,
        aspectRatio: "1 / 1",
        margin: "0 auto",
        touchAction: "none",
        userSelect: "none",
        cursor: drag.current.active ? "grabbing" : "grab",
        overflow: "hidden",
      }}
    >
      <svg
        viewBox="-200 -200 400 400"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      >
        <ellipse
          cx="0"
          cy="0"
          rx="180"
          ry="180"
          fill="none"
          stroke="var(--ink)"
          strokeOpacity="0.05"
        />
        <ellipse
          cx="0"
          cy="0"
          rx="180"
          ry="55"
          fill="none"
          stroke="var(--ink)"
          strokeOpacity="0.08"
          strokeDasharray="2 4"
        />
      </svg>
      {rendered.map((r) => {
        const cxp = 50 + (r.x / R) * 44;
        const cyp = 50 + (r.y / R) * 44;
        const isHov = hov === r.name;
        const s = 0.65 + r.depth * 0.55;
        const op = 0.3 + r.depth * 0.7;

        const category = getSkillCategory(r.name);
        const isActiveCat = activeAxis === "balanced" || activeAxis === category;
        const skillColor = getCategoryColor(category);

        return (
          <span
            key={r.i}
            onMouseEnter={() => setHov(r.name)}
            onMouseLeave={() => setHov(null)}
            style={{
              position: "absolute",
              left: `${cxp}%`,
              top: `${cyp}%`,
              transform: `translate(-50%, -50%) scale(${isHov ? s * 1.15 : s})`,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10.5,
              letterSpacing: 0.2,
              color: isHov
                ? "var(--bg)"
                : isActiveCat
                  ? "var(--ink)"
                  : "var(--muted)",
              background: isHov ? skillColor : "transparent",
              padding: isHov ? "3px 8px" : "2px 6px",
              border: `1px solid ${isHov ? skillColor : isActiveCat ? "rgba(0,0,0,0.06)" : "transparent"}`,
              opacity: isHov ? 1 : isActiveCat ? op : op * 0.25,
              whiteSpace: "nowrap",
              transition:
                "background .2s, color .2s, border-color .2s, opacity .3s",
              zIndex: Math.floor(r.depth * 100),
              cursor: "pointer",
            }}
          >
            {r.name}
          </span>
        );
      })}
    </div>
  );
}

/* =========================================================
   PORTFOLIO MAIN COMPONENT
========================================================= */

function Portfolio() {
  const [activeAxis, setActiveAxis] = useState<string>("balanced");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [clock, setClock] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const upd = () => {
      const d = new Date();
      const t = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      }).format(d);
      setClock(t);
    };
    upd();
    const id = setInterval(upd, 1000);
    return () => clearInterval(id);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const rootStyle: CSSProperties = {
    ["--bg" as string]: theme === "dark" ? "#0A0908" : "#EDE7DA",
    ["--ink" as string]: theme === "dark" ? "#F5F2EB" : "#141110",
    ["--muted" as string]: theme === "dark" ? "#8E867A" : "#6E655A",
    ["--rule" as string]: theme === "dark" ? "#262421" : "#CFC7B6",
    ["--accent" as string]: theme === "dark" ? "#E05A47" : "#B0432B",
    ["--olive" as string]: theme === "dark" ? "#8E9A68" : "#6B7355",
    ["--card-bg" as string]: theme === "dark" ? "#121110" : "#F5EFE4",
    ["--card-border" as string]:
      theme === "dark" ? "rgba(245,242,243,0.08)" : "rgba(20,17,16,0.08)",

    minHeight: "100vh",
    background: "var(--bg)",
    color: "var(--ink)",
    position: "relative",
    overflow: "hidden",
    transition: "background-color 0.4s, color 0.4s",
  };

  return (
    <div style={rootStyle}>
      <style>{`
        * { box-sizing: border-box; }
        html, body { margin: 0; background: var(--bg); transition: background-color 0.4s; }
        body { font-family: 'Inter Tight Variable', system-ui, sans-serif; color: var(--ink); }
        .serif { font-family: 'Fraunces', Georgia, serif; font-variation-settings: "SOFT" 30, "WONK" 0; }
        .mono { font-family: 'JetBrains Mono', ui-monospace, monospace; }
        .ink { color: var(--ink); }
        .muted { color: var(--muted); }
        .accent { color: var(--accent); }
        .kicker { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; letter-spacing: 2.4px; text-transform: uppercase; color: var(--muted); }
        a { color: inherit; text-decoration: none; }
        ::selection { background: var(--accent); color: var(--bg); }
        @media (pointer: fine) { body, a, button { cursor: none; } }

        .paper-noise::before {
          content: ""; position: absolute; inset: 0; pointer-events: none; opacity: ${theme === "dark" ? 0.08 : 0.22};
          background-image: radial-gradient(rgba(20,17,16,0.35) 1px, transparent 1px);
          background-size: 3px 3px;
          mix-blend-mode: multiply;
        }

        .marquee { display: flex; gap: 56px; white-space: nowrap; animation: mq 55s linear infinite; }
        @keyframes mq { to { transform: translateX(-50%); } }

        .link-u { position: relative; }
        .link-u::after {
          content: ""; position: absolute; left: 0; right: 0; bottom: -3px; height: 1px;
          background: var(--ink); transform: scaleX(1); transform-origin: right center;
          transition: transform .5s cubic-bezier(.7,0,.15,1);
        }
        .link-u:hover::after { transform: scaleX(0); transform-origin: left center; }

        @keyframes matrixFall {
          0% { transform: translateY(-200px); }
          100% { transform: translateY(300px); }
        }

        .spinning-symbol {
          display: inline-block;
          animation: spinSymbol 2s linear infinite;
        }
        @keyframes spinSymbol {
          to { transform: rotate(360deg); }
        }

        .project-bento-card:hover {
          box-shadow: 0 10px 30px rgba(0,0,0, ${theme === "dark" ? "0.2" : "0.05"});
          border-color: var(--accent) !important;
        }

        /* Responsive editorial grids */
        .page-shell {
          position: relative;
          z-index: 2;
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 clamp(20px, 5vw, 88px);
        }
        .side-rail {
          position: fixed;
          left: 0;
          top: 0;
          bottom: 0;
          width: 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          padding: 24px 0;
          z-index: 10;
          pointer-events: none;
        }
        .header-desktop-nav {
          display: flex;
          align-items: center;
          gap: 18px;
        }
        .header-mobile-controls {
          display: none;
          align-items: center;
          gap: 10px;
        }
        .hero-top-grid {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 40px;
          align-items: start;
        }
        .hero-bottom-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 40px;
          margin-top: 60px;
          align-items: center;
        }
        .hero-numbers-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }
        .hero-terminal-wrap {
          display: flex;
          justify-content: flex-end;
        }
        .hero-section-label {
          padding-top: 14px;
        }
        .section-head-grid {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 32px;
          align-items: baseline;
          margin-bottom: 50px;
        }
        .standards-grid {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 60px;
          margin-bottom: 120px;
        }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr));
          gap: 28px;
          margin-bottom: 120px;
        }
        .skills-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          margin-bottom: 120px;
        }
        .experience-grid {
          display: grid;
          grid-template-columns: 180px 1fr 220px;
          gap: 40px;
          padding: 32px 0;
          border-top: 1px solid var(--rule);
        }
        .education-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          margin-bottom: 120px;
        }
        .cert-row {
          padding: 18px 0;
          border-top: 1px solid var(--rule);
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 20px;
        }
        .contact-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 60px;
          padding-top: 60px;
        }
        .footer-row {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 20px;
          margin-top: 100px;
          padding-top: 24px;
          border-top: 1px solid var(--rule);
        }
        .footer-right {
          text-align: right;
        }

        @media (max-width: 1024px) {
          .header-desktop-nav {
            display: none;
          }
          .header-mobile-controls {
            display: flex;
          }
        }

        @media (max-width: 960px) {
          .hero-top-grid,
          .hero-bottom-grid,
          .skills-grid,
          .experience-grid,
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .hero-terminal-wrap {
            justify-content: center;
          }
        }

        @media (max-width: 840px) {
          .standards-grid,
          .education-grid {
            grid-template-columns: 1fr;
            gap: 40px;
            margin-bottom: 84px;
          }
          .projects-grid,
          .skills-grid,
          .education-section-spacer {
            margin-bottom: 84px;
          }
        }

        @media (max-width: 768px) {
          .side-rail {
            display: none;
          }
          .hero-title-row {
            flex-direction: column;
            gap: 8px !important;
          }
          .hero-section-label {
            padding-top: 0;
          }
          .section-head-grid {
            grid-template-columns: 1fr;
            gap: 10px;
            margin-bottom: 32px;
          }
        }

        @media (max-width: 640px) {
          .hero-numbers-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .standard-row {
            grid-template-columns: 42px 1fr !important;
            gap: 12px !important;
          }
          .cert-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 6px;
          }
          .footer-row {
            flex-direction: column;
            align-items: flex-start;
            margin-top: 64px;
          }
          .footer-right {
            text-align: left;
          }
        }

        @media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
      `}</style>

      <CustomCursor />
      <ScrollLine />

      <div
        className="paper-noise"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <div className="side-rail">
        <div
          className="mono"
          style={{ fontSize: 10, letterSpacing: 2, color: "var(--muted)" }}
        >
          SMR
        </div>
        <div
          className="mono"
          style={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            fontSize: 10,
            letterSpacing: 3,
            color: "var(--muted)",
          }}
        >
          COIMBATORE - 22°N
        </div>
        <div
          className="mono"
          style={{ fontSize: 10, letterSpacing: 2, color: "var(--accent)" }}
        >
          *
        </div>
      </div>

      <div className="page-shell">
        <header style={{ padding: "24px 0 20px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
            }}
          >
            <a
              href="#"
              className="serif"
              style={{
                fontSize: 20,
                fontWeight: 500,
                letterSpacing: -0.3,
                whiteSpace: "nowrap",
              }}
            >
              Shanjai{" "}
              <span style={{ fontStyle: "italic", fontWeight: 400 }}>
                M<span className="accent">.</span>R
              </span>
            </a>

            <nav
              aria-label="Main navigation"
              className="header-desktop-nav"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  data-hover
                  className="mono link-u"
                  style={{
                    fontSize: 10.5,
                    letterSpacing: 1.4,
                    textTransform: "uppercase",
                    color: "var(--muted)",
                  }}
                >
                  {item.label}
                </a>
              ))}

              <span
                className="mono"
                style={{
                  fontSize: 10.5,
                  letterSpacing: 1.4,
                  color: "var(--muted)",
                  opacity: 0.75,
                  whiteSpace: "nowrap",
                }}
              >
                IST · {clock}
              </span>

              <button
                onClick={toggleTheme}
                aria-label={
                  theme === "light"
                    ? "Switch to dark theme"
                    : "Switch to light theme"
                }
                style={{
                  background: "var(--card-bg)",
                  border: "1px solid var(--rule)",
                  borderRadius: "50%",
                  width: 32,
                  height: 32,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: "var(--ink)",
                  transition: "all 0.2s",
                  flexShrink: 0,
                }}
                data-hover
              >
                {theme === "light" ? <Moon size={14} /> : <Sun size={14} />}
              </button>

              <a
                href="/resume.pdf"
                download="Shanjai_MR_Resume.pdf"
                data-hover
                className="mono"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "7px 14px",
                  borderRadius: 999,
                  border: "1px solid var(--rule)",
                  background: "var(--card-bg)",
                  fontSize: 10.5,
                  letterSpacing: 1.2,
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                }}
              >
                <FileText size={12} />
                Resume
              </a>
            </nav>

            <div className="header-mobile-controls">
              <a
                href="/resume.pdf"
                download="Shanjai_MR_Resume.pdf"
                className="mono"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "6px 11px",
                  borderRadius: 999,
                  border: "1px solid var(--rule)",
                  background: "var(--card-bg)",
                  fontSize: 10,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                }}
              >
                <FileText size={11} />
                Resume
              </a>

              <button
                onClick={toggleTheme}
                aria-label={
                  theme === "light"
                    ? "Switch to dark theme"
                    : "Switch to light theme"
                }
                style={{
                  background: "var(--card-bg)",
                  border: "1px solid var(--rule)",
                  borderRadius: "50%",
                  width: 32,
                  height: 32,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: "var(--ink)",
                }}
              >
                {theme === "light" ? <Moon size={14} /> : <Sun size={14} />}
              </button>

              <button
                onClick={() => setMobileMenuOpen((o) => !o)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                style={{
                  background: "var(--card-bg)",
                  border: "1px solid var(--rule)",
                  borderRadius: 8,
                  width: 34,
                  height: 34,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: "var(--ink)",
                }}
              >
                {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav
              aria-label="Mobile navigation"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                padding: "16px 0 6px",
                marginTop: 14,
                borderTop: "1px solid var(--rule)",
              }}
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mono"
                  style={{
                    fontSize: 12,
                    letterSpacing: 1.4,
                    textTransform: "uppercase",
                    color: "var(--ink)",
                    padding: "4px 0",
                  }}
                >
                  {item.label}
                </a>
              ))}
              <div
                className="mono"
                style={{
                  fontSize: 10.5,
                  letterSpacing: 1.4,
                  color: "var(--muted)",
                  paddingTop: 6,
                }}
              >
                IST · {clock}
              </div>
            </nav>
          )}
        </header>
        <Rule />

        <section style={{ padding: "56px 0 84px", position: "relative" }}>
          <div className="hero-top-grid">
            <div style={{ minWidth: 0 }}>
              <div
                className="hero-title-row"
                style={{ display: "flex", gap: 24, alignItems: "start" }}
              >
                <div
                  className="mono hero-section-label"
                  style={{
                    fontSize: 11,
                    letterSpacing: 2,
                    color: "var(--muted)",
                    whiteSpace: "nowrap",
                  }}
                >
                  Section 01
                </div>
                <h1
                  className="serif"
                  style={{
                    margin: 0,
                    fontWeight: 500,
                    fontSize: "clamp(42px, 6.5vw, 102px)",
                    lineHeight: 0.94,
                    letterSpacing: -3,
                    fontVariationSettings: '"SOFT" 40, "opsz" 144',
                  }}
                >
                  <LineReveal delay={100}>Software that</LineReveal>
                  <LineReveal delay={260}>
                    <span
                      style={{
                        fontStyle: "italic",
                        fontWeight: 400,
                        color: "var(--accent)",
                      }}
                    >
                      works.
                    </span>
                  </LineReveal>
                </h1>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: 40,
                  marginTop: 40,
                  alignItems: "start",
                }}
              >
                <Rise delay={400}>
                  <div className="kicker" style={{ marginBottom: 10 }}>
                    Final-year IT student (2027), open to SDE and Intern roles
                  </div>
                  <p
                    className="serif"
                    style={{
                      fontSize: "clamp(18px, 1.8vw, 25px)",
                      lineHeight: 1.5,
                      fontWeight: 400,
                      margin: 0,
                      maxWidth: 700,
                      color: "var(--ink)",
                    }}
                  >
                    I build products at the intersection of core software
                    systems, machine intelligence, and complete user interfaces.
                    Java and Python at the core, 410+ DSA problems solved, seven
                    months shipping production features end-to-end.
                  </p>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      gap: "18px 24px",
                      marginTop: 34,
                    }}
                  >
                    <Magnetic strength={0.4}>
                      <a
                        href="#contact"
                        data-hover
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 12,
                          padding: "14px 24px",
                          background: "var(--ink)",
                          color: "var(--bg)",
                          borderRadius: 999,
                          fontSize: 14,
                          letterSpacing: 0.2,
                          fontWeight: 500,
                          transition: "all 0.2s",
                        }}
                      >
                        Start a conversation
                        <ArrowUpRight size={16} />
                      </a>
                    </Magnetic>
                    <a
                      href="/resume.pdf"
                      download="Shanjai_MR_Resume.pdf"
                      data-hover
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "13px 20px",
                        border: "1px solid var(--rule)",
                        background: "var(--card-bg)",
                        color: "var(--ink)",
                        borderRadius: 999,
                        fontSize: 13.5,
                        fontWeight: 500,
                        transition: "all 0.2s",
                      }}
                    >
                      <FileText size={15} />
                      Download Resume
                    </a>
                    <a
                      href="https://github.com/Shanjai24"
                      target="_blank"
                      rel="noreferrer"
                      data-hover
                      className="mono link-u"
                      style={{
                        fontSize: 12,
                        letterSpacing: 1.4,
                        textTransform: "uppercase",
                      }}
                    >
                      Code - Github
                    </a>
                    <a
                      href="https://leetcode.com/Shanjai24"
                      target="_blank"
                      rel="noreferrer"
                      data-hover
                      className="mono link-u"
                      style={{
                        fontSize: 12,
                        letterSpacing: 1.4,
                        textTransform: "uppercase",
                      }}
                    >
                      LeetCode
                    </a>
                  </div>
                </Rise>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <InteractiveRadar
                activeAxis={activeAxis}
                setActiveAxis={setActiveAxis}
              />
            </div>
          </div>

          <div className="hero-bottom-grid">
            <Rise delay={500}>
              <div className="hero-numbers-grid">
                {NUMBERS.map((n) => (
                  <div key={n.label}>
                    <div
                      className="serif"
                      style={{
                        fontSize: 32,
                        fontWeight: 500,
                        letterSpacing: -1,
                      }}
                    >
                      <CountUp to={n.v} suffix={n.suffix} />
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: 10,
                        letterSpacing: 1.6,
                        textTransform: "uppercase",
                        color: "var(--muted)",
                        marginTop: 2,
                      }}
                    >
                      {n.label}
                    </div>
                  </div>
                ))}
              </div>
            </Rise>

            <Rise delay={550} className="hero-terminal-wrap">
              <TerminalConsole />
            </Rise>
          </div>
        </section>

        <div
          style={{
            position: "relative",
            overflow: "hidden",
            borderTop: "1px solid var(--rule)",
            borderBottom: "1px solid var(--rule)",
            padding: "14px 0",
            margin: "0 0 80px",
          }}
        >
          <div
            className="marquee serif"
            style={{
              fontSize: 20,
              fontStyle: "italic",
              color: "var(--ink)",
              opacity: 0.75,
              fontWeight: 400,
            }}
          >
            {Array(2)
              .fill(0)
              .map((_, k) => (
                <div
                  key={k}
                  style={{ display: "flex", gap: 56, paddingRight: 56 }}
                >
                  {[
                    "systems engineering",
                    "applied machine learning",
                    "full-stack development",
                    "ship, then polish",
                    "own the seams",
                    "boring is a feature",
                  ].map((w, i) => (
                    <span
                      key={i}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 56,
                      }}
                    >
                      <span>{w}</span>
                      <span className="mono accent" style={{ fontSize: 11 }}>
                        *
                      </span>
                    </span>
                  ))}
                </div>
              ))}
          </div>
        </div>

        <section id="work" style={{ scrollMarginTop: 32 }}>
          <SectionHead
            n="02"
            kicker="Standards"
            title={
              <>
                The way <em style={{ color: "var(--accent)" }}>I work.</em>
              </>
            }
          />
          <div className="standards-grid">
            <Rise>
              <p
                className="serif"
                style={{
                  fontSize: 20,
                  lineHeight: 1.55,
                  margin: 0,
                  fontWeight: 400,
                }}
              >
                Four core principles that drive my architecture, pull requests,
                and debugging. Not aesthetic rules, but engineering standards
                that make code reliable at scale.
              </p>
              <div
                className="mono"
                style={{
                  marginTop: 32,
                  fontSize: 11,
                  letterSpacing: 2,
                  color: "var(--muted)",
                }}
              >
                - THE SHANJAI STANDARD
              </div>
            </Rise>
            <div>
              {STANDARDS.map((s, i) => (
                <Rise key={s.n} delay={i * 90}>
                  <div
                    className="standard-row"
                    style={{
                      padding: "22px 0",
                      borderTop: "1px solid var(--rule)",
                      display: "grid",
                      gridTemplateColumns: "62px 1fr",
                      gap: 20,
                      alignItems: "baseline",
                    }}
                  >
                    <div
                      className="serif"
                      style={{
                        fontSize: 26,
                        color: "var(--accent)",
                        fontStyle: "italic",
                        fontWeight: 400,
                      }}
                    >
                      {s.n}
                    </div>
                    <div>
                      <div
                        className="serif"
                        style={{
                          fontSize: 22,
                          fontWeight: 500,
                          letterSpacing: -0.4,
                        }}
                      >
                        {s.title}
                      </div>
                      <div
                        style={{
                          fontSize: 14.5,
                          color: "var(--muted)",
                          marginTop: 8,
                          lineHeight: 1.6,
                          maxWidth: 560,
                        }}
                      >
                        {s.body}
                      </div>
                    </div>
                  </div>
                </Rise>
              ))}
              <Rule />
            </div>
          </div>
        </section>

        <section id="projects" style={{ scrollMarginTop: 32 }}>
          <SectionHead
            n="03"
            kicker="Unified Case Files"
            title={
              <>
                Selected <em style={{ color: "var(--accent)" }}>products.</em>
              </>
            }
          />
          <div className="projects-grid">
            {PROJECTS.map((project, idx) => (
              <BentoProjectCard
                key={project.id}
                project={project}
                index={idx}
              />
            ))}
          </div>
        </section>

        <section id="skills" style={{ scrollMarginTop: 32 }}>
          <SectionHead
            n="04"
            kicker="The Toolbox Sphere"
            title={
              <>
                Tools I <em style={{ color: "var(--accent)" }}>work with.</em>
              </>
            }
          />
          <div className="skills-grid">
            <Rise>
              <p
                className="serif"
                style={{
                  fontSize: 20,
                  lineHeight: 1.55,
                  margin: 0,
                  fontWeight: 400,
                  maxWidth: 460,
                }}
              >
                Languages, frameworks, databases and tools I have used.
              </p>
              <div
                style={{
                  marginTop: 32,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  maxWidth: 400,
                }}
              >
                {Object.entries(SKILLS_CATEGORIES).map(([key, cat]) => {
                  const isSelected =
                    activeAxis === "balanced" || activeAxis === key;
                  return (
                    <div
                      key={key}
                      onMouseEnter={() => setActiveAxis(key)}
                      onMouseLeave={() => setActiveAxis("balanced")}
                      style={{
                        padding: "12px 16px",
                        border: "1px solid var(--rule)",
                        borderRadius: 8,
                        background: isSelected
                          ? "rgba(255,255,255,0.02)"
                          : "transparent",
                        borderColor: isSelected ? cat.color : "var(--rule)",
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <span
                          className="mono font-bold"
                          style={{
                            fontSize: 11.5,
                            letterSpacing: 1,
                            color: cat.color,
                          }}
                        >
                          {cat.label.toUpperCase()}
                        </span>
                        <span
                          className="mono"
                          style={{ fontSize: 10, color: "var(--muted)" }}
                        >
                          {cat.skills.length.toString().padStart(2, "0")} skills
                        </span>
                      </div>
                      <div
                        className="mono"
                        style={{
                          fontSize: 10,
                          color: "var(--muted)",
                          marginTop: 6,
                          lineHeight: 1.4,
                        }}
                      >
                        {cat.skills.slice(0, 7).join(", ")}...
                      </div>
                    </div>
                  );
                })}
              </div>
            </Rise>
            <Rise delay={120}>
              <Constellation activeAxis={activeAxis} />
            </Rise>
          </div>
        </section>

        <section id="experience" style={{ scrollMarginTop: 32 }}>
          <SectionHead
            n="05"
            kicker="Professional Log"
            title={
              <>
                Shipped in{" "}
                <em style={{ color: "var(--accent)" }}>production.</em>
              </>
            }
          />
          <div style={{ marginBottom: 120 }} className="education-section-spacer">
            <Rise>
              <div className="experience-grid">
                <div>
                  <div
                    className="mono accent"
                    style={{
                      fontSize: 11,
                      letterSpacing: 1.6,
                      textTransform: "uppercase",
                    }}
                  >
                    {EXPERIENCE.period.split("-")[0].trim()} -
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: 11,
                      letterSpacing: 1.6,
                      textTransform: "uppercase",
                      color: "var(--muted)",
                    }}
                  >
                    {EXPERIENCE.period.split("-")[1].trim()}
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: 11,
                      letterSpacing: 1.6,
                      textTransform: "uppercase",
                      color: "var(--muted)",
                      marginTop: 10,
                    }}
                  >
                    {EXPERIENCE.place}
                  </div>
                </div>
                <div>
                  <div
                    className="serif"
                    style={{
                      fontSize: 32,
                      fontWeight: 500,
                      letterSpacing: -0.8,
                      lineHeight: 1.1,
                    }}
                  >
                    {EXPERIENCE.role}
                  </div>
                  <div
                    className="serif"
                    style={{
                      fontSize: 20,
                      fontStyle: "italic",
                      color: "var(--accent)",
                      marginTop: 6,
                      fontWeight: 400,
                    }}
                  >
                    {EXPERIENCE.org}
                  </div>
                  <ul
                    style={{
                      margin: "24px 0 0",
                      padding: 0,
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: 14,
                    }}
                  >
                    {EXPERIENCE.notes.map((n, i) => (
                      <li
                        key={i}
                        style={{
                          display: "grid",
                          gridTemplateColumns: "36px 1fr",
                          fontSize: 15,
                          lineHeight: 1.55,
                          color: "var(--ink)",
                        }}
                      >
                        <span
                          className="mono"
                          style={{
                            color: "var(--muted)",
                            fontSize: 11,
                            paddingTop: 4,
                          }}
                        >
                          0{i + 1}
                        </span>
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="kicker" style={{ marginBottom: 10 }}>
                    Sprint Velocity
                  </div>
                  <div
                    className="serif"
                    style={{
                      fontSize: 56,
                      fontWeight: 500,
                      letterSpacing: -1.6,
                      lineHeight: 1,
                      color: "var(--accent)",
                    }}
                  >
                    <CountUp to={95} suffix="%" />
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "var(--muted)",
                      marginTop: 6,
                      lineHeight: 1.5,
                    }}
                  >
                    Agile cycle completion rate across seven months of shipped
                    React and REST integrations.
                  </div>
                </div>
              </div>
              <Rule />
            </Rise>
          </div>
        </section>

        <section id="education" style={{ scrollMarginTop: 32 }}>
          <SectionHead
            n="06"
            kicker="Credentials"
            title={
              <>
                Education &amp;{" "}
                <em style={{ color: "var(--accent)" }}>certifications.</em>
              </>
            }
          />
          <div className="education-grid">
            <div>
              <div className="kicker" style={{ marginBottom: 18 }}>
                Education
              </div>
              {EDUCATION.map((e, i) => (
                <Rise key={e.school} delay={i * 90}>
                  <div
                    style={{
                      padding: "22px 0",
                      borderTop: "1px solid var(--rule)",
                    }}
                  >
                    <div
                      className="serif"
                      style={{
                        fontSize: 20,
                        fontWeight: 500,
                        letterSpacing: -0.3,
                      }}
                    >
                      {e.school}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        color: "var(--ink)",
                        marginTop: 6,
                      }}
                    >
                      {e.detail}
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: 11,
                        letterSpacing: 1.4,
                        color: "var(--muted)",
                        marginTop: 8,
                        textTransform: "uppercase",
                      }}
                    >
                      {e.date}
                    </div>
                  </div>
                </Rise>
              ))}
              <Rule />
            </div>
            <div>
              <div className="kicker" style={{ marginBottom: 18 }}>
                Certifications
              </div>
              {CERTS.map((c, i) => (
                <Rise key={c.name} delay={i * 70}>
                  <div className="cert-row">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: 12,
                      }}
                    >
                      <span
                        className="mono"
                        style={{
                          fontSize: 10.5,
                          color: "var(--accent)",
                          letterSpacing: 1.2,
                        }}
                      >
                        ✓
                      </span>
                      <span
                        className="serif"
                        style={{ fontSize: 16, fontWeight: 500 }}
                      >
                        {c.name}
                      </span>
                    </div>
                    {c.date && (
                      <span
                        className="mono"
                        style={{
                          fontSize: 10,
                          letterSpacing: 1.2,
                          color: "var(--muted)",
                          textTransform: "uppercase",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {c.date}
                      </span>
                    )}
                  </div>
                </Rise>
              ))}
              <Rule />

              <Rise delay={350}>
                <div
                  style={{
                    marginTop: 34,
                    padding: "22px 24px",
                    border: "1px solid var(--rule)",
                    borderRadius: 8,
                    background: "rgba(255,255,255,0.02)",
                  }}
                >
                  <div className="kicker accent" style={{ marginBottom: 8 }}>
                    Honors
                  </div>
                  <div
                    className="serif"
                    style={{ fontSize: 18, fontWeight: 500 }}
                  >
                    Shortlisted - Amazon ML Summer School{" "}
                    <span className="accent">2026</span>
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "var(--muted)",
                      marginTop: 6,
                      lineHeight: 1.5,
                    }}
                  >
                    Shortlisted via resume and SOP screening; completed the
                    coding assessment round.
                  </div>
                </div>
              </Rise>
            </div>
          </div>
        </section>

        <section
          id="contact"
          style={{ padding: "40px 0 60px", position: "relative", scrollMarginTop: 32 }}
        >
          <Rule />
          <div className="contact-grid">
            <div>
              <div className="kicker" style={{ marginBottom: 20 }}>
                Section 07 - Contact
              </div>
              <h2
                className="serif"
                style={{
                  margin: 0,
                  fontSize: "clamp(40px, 7.5vw, 100px)",
                  fontWeight: 500,
                  lineHeight: 0.94,
                  letterSpacing: -3,
                }}
              >
                <LineReveal>Let&apos;s build</LineReveal>
                <LineReveal delay={140}>
                  <span
                    style={{
                      fontStyle: "italic",
                      color: "var(--accent)",
                      fontWeight: 400,
                    }}
                  >
                    something clean.
                  </span>
                </LineReveal>
              </h2>
              <div style={{ marginTop: 40 }}>
                <Magnetic strength={0.35}>
                  <a
                    href="mailto:shanjaimr245@gmail.com"
                    data-hover
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 14,
                      padding: "16px 24px",
                      background: "var(--ink)",
                      color: "var(--bg)",
                      borderRadius: 999,
                      fontSize: "clamp(13px, 3.5vw, 15px)",
                      letterSpacing: 0.3,
                      fontWeight: 500,
                      transition: "all 0.2s",
                      maxWidth: "100%",
                    }}
                  >
                    <Mail size={16} style={{ flexShrink: 0 }} />
                    <span style={{ overflowWrap: "anywhere" }}>
                      shanjaimr245@gmail.com
                    </span>
                    <ArrowUpRight size={16} style={{ flexShrink: 0 }} />
                  </a>
                </Magnetic>
              </div>
            </div>

            <div>
              <div className="kicker" style={{ marginBottom: 20 }}>
                Elsewhere
              </div>
              {[
                {
                  Icon: Github,
                  label: "github.com/Shanjai24",
                  href: "https://github.com/Shanjai24",
                },
                {
                  Icon: Linkedin,
                  label: "linkedin.com/in/shanjaimr",
                  href: "https://linkedin.com/in/shanjaimr",
                },
                {
                  Icon: Code2,
                  label: "leetcode.com/Shanjai24",
                  href: "https://leetcode.com/Shanjai24",
                },
                {
                  Icon: Phone,
                  label: "+91 86828 59436",
                  href: "tel:+918682859436",
                },
              ].map(({ Icon, label, href }, i) => (
                <Rise key={label} delay={i * 80}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    data-hover
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 12,
                      padding: "18px 0",
                      borderTop: "1px solid var(--rule)",
                    }}
                    onMouseEnter={(e) => {
                      const a = e.currentTarget.querySelector(
                        "[data-arrow]",
                      ) as HTMLElement | null;
                      if (a) a.style.transform = "translate(4px, -4px)";
                    }}
                    onMouseLeave={(e) => {
                      const a = e.currentTarget.querySelector(
                        "[data-arrow]",
                      ) as HTMLElement | null;
                      if (a) a.style.transform = "translate(0, 0)";
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        minWidth: 0,
                      }}
                    >
                      <Icon
                        size={16}
                        strokeWidth={1.5}
                        style={{ flexShrink: 0 }}
                      />
                      <span
                        className="mono"
                        style={{
                          fontSize: 13,
                          letterSpacing: 0.4,
                          overflowWrap: "anywhere",
                        }}
                      >
                        {label}
                      </span>
                    </div>
                    <ArrowUpRight
                      data-arrow
                      size={18}
                      strokeWidth={1.4}
                      style={{
                        flexShrink: 0,
                        transition: "transform .4s cubic-bezier(.2,.7,.15,1)",
                      }}
                    />
                  </a>
                </Rise>
              ))}
              <Rule />
            </div>
          </div>

          <div className="footer-row">
            <div
              className="mono"
              style={{
                fontSize: 10,
                letterSpacing: 1.6,
                color: "var(--muted)",
                textTransform: "uppercase",
                lineHeight: 1.7,
              }}
            >
              <div>Colophon -</div>
              <div>Set in Fraunces &amp; Inter Tight.</div>
              <div>Built with React &amp; Tailwind. Draggable CLI included.</div>
            </div>
            <div
              className="mono footer-right"
              style={{
                fontSize: 10,
                letterSpacing: 1.6,
                color: "var(--muted)",
                textTransform: "uppercase",
                lineHeight: 1.7,
              }}
            >
              <div>© {new Date().getFullYear()} S.M.R</div>
              <div>Coimbatore - IN</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function SectionHead({
  n,
  kicker,
  title,
}: {
  n: string;
  kicker: string;
  title: ReactNode;
}) {
  return (
    <div className="section-head-grid">
      <div
        className="mono"
        style={{ fontSize: 11, letterSpacing: 2, color: "var(--muted)" }}
      >
        Section {n}
      </div>
      <div>
        <div className="kicker" style={{ marginBottom: 14 }}>
          {kicker}
        </div>
        <Rule />
        <h2
          className="serif"
          style={{
            margin: "22px 0 0",
            fontSize: "clamp(34px, 5.5vw, 68px)",
            fontWeight: 500,
            letterSpacing: -1.6,
            lineHeight: 1,
          }}
        >
          <LineReveal>{title}</LineReveal>
        </h2>
      </div>
    </div>
  );
}
