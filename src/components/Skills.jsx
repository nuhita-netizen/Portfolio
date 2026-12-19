import { useState } from "react";

const PROJECTS = [
  "VIC Overseas",
  "Happiness Report",
  "BrewSpare",
  "GrindRoom",
  "BenefitBuddy",
];

const GROUPS = [
  {
    title: "Languages",
    pinColor: "#1b4d3e",
    skills: [
      { name: "Python", used: ["Happiness Report", "BenefitBuddy"] },
      { name: "TypeScript", used: ["BrewSpare", "VIC Overseas"] },
      { name: "JavaScript", used: ["GrindRoom", "VIC Overseas"] },
      { name: "HTML / CSS", used: ["VIC Overseas"] },
      { name: "C (Coursework & Coursera)", used: [] },
    ],
  },
  {
    title: "Data & ML",
    pinColor: "#c9a66b",
    skills: [
      { name: "Pandas", used: ["Happiness Report"] },
      { name: "Scikit-Learn", used: ["Happiness Report"] },
      { name: "XGBoost", used: ["BenefitBuddy"] },
      { name: "SciPy / Hypothesis testing", used: ["Happiness Report"] },
      { name: "Matplotlib / Seaborn", used: ["Happiness Report"] },
    ],
  },
  {
    title: "Web & Backend",
    pinColor: "#d97757",
    skills: [
      { name: "React", used: ["BrewSpare", "GrindRoom", "VIC Overseas"] },
      { name: "Next.js", used: ["BrewSpare"] },
      { name: "FastAPI", used: ["BrewSpare", "GrindRoom", "BenefitBuddy"] },
      { name: "Node.js", used: ["GrindRoom"] },
      { name: "Tailwind CSS", used: ["VIC Overseas"] },
      { name: "PostgreSQL", used: ["BenefitBuddy"] },
      { name: "SQLAlchemy / SQLite", used: ["BrewSpare"] },
      { name: "Socket.IO", used: ["GrindRoom"] },
    ],
  },
  {
    title: "APIs & Tools",
    pinColor: "#4d7c0f",
    skills: [
      { name: "Gemini API", used: ["BenefitBuddy"] },
      { name: "Git / GitHub", used: PROJECTS },
      { name: "Vite", used: ["VIC Overseas"] },
      { name: "React Router", used: ["VIC Overseas"] },
      { name: "Vercel", used: ["VIC Overseas"] },
      { name: "Railway", used: ["GrindRoom"] },
    ],
  },
];

const LEARNING = ["Qiskit (IBM)", "IQM Quantum School"];

function BoardPin({ color = "#1b4d3e" }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 mt-0.5 drop-shadow-[0_3px_4px_rgba(44,38,35,0.3)]"
      aria-hidden="true"
    >
      <path d="M13 17 L9 25" stroke="#5c534b" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="15" cy="13" rx="6.5" ry="4.5" transform="rotate(24 15 13)" fill="#2c2623" opacity="0.28" />
      <path d="M13 11 L19 5" stroke={color} strokeWidth="4.2" strokeLinecap="round" />
      <ellipse cx="19.5" cy="5.5" rx="5" ry="3.5" transform="rotate(24 19.5 5.5)" fill={color} />
      <ellipse cx="18.8" cy="4.8" rx="2" ry="1.2" transform="rotate(24 18.8 4.8)" fill="#f7f5ef" opacity="0.8" />
    </svg>
  );
}

export default function Skills({ embedded = false }) {
  const [project, setProject] = useState(null);

  const toggle = (p) => setProject((cur) => (cur === p ? null : p));
  const isLit = (skill) => !project || skill.used.includes(project);

  const totalSkills = GROUPS.reduce((sum, g) => sum + g.skills.length, 0);
  const litSkillsCount = GROUPS.reduce(
    (sum, g) => sum + g.skills.filter((s) => isLit(s)).length,
    0
  );

  const content = (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#2c2623]/10">
        <div>
          <h3
            id="skills-title"
            className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2c2623]"
          >
            Technical Skills
          </h3>
          <p className="mt-1.5 text-sm text-[#5c534b]">
            {project
              ? `Showing ${litSkillsCount} of ${totalSkills} tools used in ${project}.`
              : "Filter by project to inspect the stack behind each build."}
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter skills by project"
        >
          {PROJECTS.map((p) => {
            const active = project === p;
            return (
              <button
                key={p}
                type="button"
                aria-pressed={active}
                onClick={() => toggle(p)}
                className={
                  "rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer " +
                  (active
                    ? "nav-box-active"
                    : "border border-[#2c2623]/15 bg-white text-[#5c534b] hover:text-[#1b4d3e] hover:border-[#1b4d3e]/40")
                }
              >
                {p}
              </button>
            );
          })}
          {project && (
            <button
              type="button"
              onClick={() => setProject(null)}
              className="px-2 text-xs font-semibold text-[#1b4d3e] hover:underline underline-offset-4 cursor-pointer"
            >
              Show all
            </button>
          )}
        </div>
      </div>

      {/* Larger Typography Point-Wise Skills Presented with Board Pins */}
      <ul className="space-y-4">
        {GROUPS.map((g) => (
          <li key={g.title} className="flex items-start gap-3 text-base sm:text-lg leading-relaxed text-[#2c2623]">
            <BoardPin color={g.pinColor} />
            <div>
              <span className="font-bold text-[#2c2623]">{g.title}:</span>{" "}
              {g.skills.map((s, i) => {
                const lit = isLit(s);
                return (
                  <span
                    key={s.name}
                    className={
                      "transition-opacity duration-200 " +
                      (lit
                        ? project
                          ? "text-[#1b4d3e] font-semibold opacity-100"
                          : "text-[#463f39] opacity-100"
                        : "text-[#8f857b] opacity-35")
                    }
                  >
                    {s.name}
                    {i < g.skills.length - 1 ? ", " : ""}
                  </span>
                );
              })}
            </div>
          </li>
        ))}
        <li className="flex items-start gap-3 text-base sm:text-lg leading-relaxed text-[#2c2623]">
          <BoardPin color="#6b5839" />
          <div>
            <span className="font-bold text-[#2c2623]">Currently learning:</span>{" "}
            <span className="text-[#463f39]">
              Quantum Computing ({LEARNING.join(", ")}) — coursework so far, no shipped projects yet
            </span>
          </div>
        </li>
      </ul>
    </div>
  );

  if (embedded) return content;

  return (
    <section id="skills" className="py-16 scroll-mt-16" aria-labelledby="skills-title">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">{content}</div>
    </section>
  );
}
