import { useState } from "react";
import { Terminal, BarChart3, Globe, Wrench, Cpu } from "lucide-react";

// Every skill is tied to the projects where it was actually used (from the resume).
const PROJECTS = ["Roomora", "VIC Overseas", "Happiness Report", "GrindRoom"];

const GROUPS = [
  {
    icon: Terminal,
    title: "Languages",
    note: "What I write day to day",
    skills: [
      { name: "Python", used: ["Happiness Report"] },
      { name: "TypeScript", used: ["Roomora", "VIC Overseas"] },
      { name: "JavaScript", used: ["Roomora", "VIC Overseas", "GrindRoom"] },
      { name: "HTML / CSS", used: ["VIC Overseas"] },
    ],
  },
  {
    icon: BarChart3,
    title: "Data & ML",
    note: "From raw CSVs to tested conclusions",
    skills: [
      { name: "Pandas", used: ["Happiness Report"] },
      { name: "Scikit-Learn", used: ["Happiness Report"] },
      { name: "Matplotlib / Seaborn", used: ["Happiness Report"] },
      { name: "Hypothesis testing", used: ["Happiness Report"] },
    ],
  },
  {
    icon: Globe,
    title: "Web & Backend",
    note: "Interfaces, servers and real-time sync",
    skills: [
      { name: "React", used: ["Roomora", "VIC Overseas"] },
      { name: "Tailwind CSS", used: ["VIC Overseas"] },
      { name: "Node.js / Express", used: ["Roomora", "VIC Overseas", "GrindRoom"] },
      { name: "PostgreSQL", used: ["Roomora"] },
      { name: "Socket.IO", used: ["Roomora", "GrindRoom"] },
    ],
  },
  {
    icon: Wrench,
    title: "APIs & Tools",
    note: "Integrations and shipping",
    skills: [
      { name: "Gemini API", used: ["Roomora"] },
      { name: "fal.ai", used: ["Roomora"] },
      { name: "Git / GitHub", used: PROJECTS },
      { name: "Vite", used: ["VIC Overseas"] },
      { name: "Nodemailer", used: ["VIC Overseas"] },
      { name: "Railway", used: ["GrindRoom"] },
      { name: "Vercel", used: ["VIC Overseas"] },
    ],
  },
];

const LEARNING = ["Qiskit (IBM)", "IQM Quantum School"];

export default function Skills() {
  const [project, setProject] = useState(null);

  const toggle = (p) => setProject((cur) => (cur === p ? null : p));
  const isLit = (skill) => !project || skill.used.includes(project);
  const totalSkills = GROUPS.reduce((sum, g) => sum + g.skills.length, 0);
  const litSkillsCount = GROUPS.reduce(
    (sum, g) => sum + g.skills.filter((s) => isLit(s)).length,
    0
  );

  return (
    <section
      id="skills"
      className="py-12 sm:py-16 scroll-mt-16"
      aria-labelledby="skills-title"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header + Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#2c2623]/12 gsap-reveal">
          <div>
            <h2
              id="skills-title"
              className="text-xs font-semibold uppercase tracking-[0.26em] text-[#2c2623]"
            >
              Technical Skills
            </h2>
            <div className="w-7 h-[2px] bg-[#1b4d3e] mt-3" />
            <p className="mt-4 max-w-lg text-sm text-[#5c534b]">
              {project
                ? `Showing ${litSkillsCount} of ${totalSkills} tools verified directly in ${project}.`
                : "Everything here comes from something I built. Pick a project to see the tools behind it."}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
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
                    "rounded-md px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all cursor-pointer " +
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e] " +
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
                Show all skills
              </button>
            )}
          </div>
        </div>

        {/* Hairline-divided 2-column Editorial Toolkit */}
        <div className="grid grid-cols-1 md:grid-cols-2 md:divide-x md:divide-[#2c2623]/12 border-b border-[#2c2623]/12">
          {GROUPS.map((g, idx) => {
            const Icon = g.icon;
            const isTopRow = idx < 2;
            return (
              <div
                key={g.title}
                className={
                  "gsap-reveal py-8 " +
                  (idx % 2 === 0 ? "md:pr-10" : "md:pl-10") +
                  (isTopRow ? " border-b border-[#2c2623]/12" : "")
                }
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-8 h-8 rounded-full border border-[#2c2623]/15 bg-white flex items-center justify-center text-[#1b4d3e]">
                    <Icon size={15} />
                  </span>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#2c2623]">
                      {g.title}
                    </h3>
                    <p className="text-[11px] text-[#7c7268]">{g.note}</p>
                  </div>
                </div>

                <ul className="space-y-3">
                  {g.skills.map((s) => {
                    const lit = isLit(s);
                    return (
                      <li
                        key={s.name}
                        className={
                          "flex items-center justify-between gap-4 transition-opacity duration-200 motion-reduce:transition-none " +
                          (lit ? "opacity-100" : "opacity-30")
                        }
                      >
                        <span className="text-xs uppercase tracking-[0.12em] font-medium text-[#2c2623]">
                          {s.name}
                        </span>
                        <div className="flex-1 max-w-[140px] h-[2px] bg-[#2c2623]/10 overflow-hidden">
                          <div
                            className={
                              "h-full transition-all duration-300 " +
                              (lit ? "w-full bg-[#1b4d3e]" : "w-1/4 bg-[#a89f94]")
                            }
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Currently learning row */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 gsap-reveal">
          <div className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-full border border-[#1b4d3e]/25 bg-[#e6efe9] flex items-center justify-center text-[#1b4d3e] shrink-0">
              <Cpu size={15} />
            </span>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#2c2623]">
                Currently learning: quantum computing
              </h3>
              <p className="mt-0.5 text-xs text-[#6b6259]">
                Coursework so far, no shipped projects yet.
              </p>
            </div>
          </div>

          <ul className="flex flex-wrap gap-2">
            {LEARNING.map((l) => (
              <li
                key={l}
                className="rounded border border-[#1b4d3e]/25 bg-white px-3 py-1.5 text-xs font-medium text-[#1b4d3e]"
              >
                {l}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
