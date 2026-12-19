import { useState } from "react";
import { Terminal, BarChart3, Globe, Wrench, Cpu } from "lucide-react";

const PROJECTS = [
  "VIC Overseas",
  "Happiness Report",
  "BrewSpare",
  "GrindRoom",
  "BenefitBuddy",
];

const GROUPS = [
  {
    icon: Terminal,
    title: "Languages",
    note: "Used across projects & CSE coursework",
    skills: [
      { name: "Python", used: ["Happiness Report", "BenefitBuddy"] },
      { name: "TypeScript", used: ["BrewSpare", "VIC Overseas"] },
      { name: "JavaScript", used: ["GrindRoom", "VIC Overseas"] },
      { name: "HTML / CSS", used: ["VIC Overseas"] },
      { name: "C (Coursera & DSA)", used: [], coursework: true },
    ],
  },
  {
    icon: BarChart3,
    title: "Data & ML",
    note: "Data cleaning, statistics, and modeling",
    skills: [
      { name: "Pandas", used: ["Happiness Report"] },
      { name: "Scikit-Learn", used: ["Happiness Report"] },
      { name: "XGBoost", used: ["BenefitBuddy"] },
      { name: "SciPy / Hypothesis testing", used: ["Happiness Report"] },
      { name: "Matplotlib / Seaborn", used: ["Happiness Report"] },
    ],
  },
  {
    icon: Globe,
    title: "Web & Backend",
    note: "Frontend UI, REST APIs, and databases",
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
    icon: Wrench,
    title: "APIs & Tools",
    note: "Integrations and deployment",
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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#2c2623]/12">
        <div>
          <h3
            id="skills-title"
            className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2c2623]"
          >
            Technical Skills
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-[#5c534b]">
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {GROUPS.map((g) => {
          const Icon = g.icon;
          return (
            <div key={g.title} className="matte-panel rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className="w-7 h-7 rounded-full border border-[#2c2623]/15 bg-[#f6f4ef] flex items-center justify-center text-[#1b4d3e]">
                  <Icon size={14} />
                </span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#2c2623]">
                    {g.title}
                  </h4>
                  <p className="text-[11px] text-[#7c7268]">{g.note}</p>
                </div>
              </div>

              <ul className="flex flex-wrap gap-1.5">
                {g.skills.map((s) => {
                  const lit = isLit(s);
                  return (
                    <li
                      key={s.name}
                      className={
                        "rounded-md border px-2.5 py-1 text-xs font-medium transition-opacity duration-200 " +
                        (lit
                          ? "border-[#2c2623]/15 bg-[#faf8f3] text-[#2c2623] opacity-100"
                          : "border-[#2c2623]/8 bg-[#f3efe6] text-[#8f857b] opacity-35")
                      }
                    >
                      {s.name}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-full border border-[#1b4d3e]/25 bg-[#e6efe9] flex items-center justify-center text-[#1b4d3e] shrink-0">
            <Cpu size={14} />
          </span>
          <p className="text-xs text-[#5c534b]">
            <span className="font-semibold text-[#2c2623]">Currently learning:</span> Quantum Computing (coursework, no shipped projects yet)
          </p>
        </div>

        <ul className="flex flex-wrap gap-1.5 shrink-0">
          {LEARNING.map((l) => (
            <li
              key={l}
              className="rounded border border-[#1b4d3e]/25 bg-white px-2.5 py-1 text-xs font-medium text-[#1b4d3e]"
            >
              {l}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  if (embedded) return content;

  return (
    <section id="skills" className="py-16 scroll-mt-16" aria-labelledby="skills-title">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">{content}</div>
    </section>
  );
}
