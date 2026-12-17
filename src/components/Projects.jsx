import React, { useState, useEffect } from 'react';
import {
  Code2,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ArrowUpRight,
  Cpu,
} from 'lucide-react';

const PROJECTS = [
  {
    index: '01',
    shortTitle: 'World Happiness Report',
    proofBadge: 't = 16.84 · R² = 0.824 · Python',
    title: 'World Happiness Report: Statistical Inference & ML Capstone',
    subtitle: 'Data Science Capstone · YUVA Internship',
    teaser:
      '5-week data pipeline auditing 2015–2022 global datasets, running parametric t-tests, and benchmarking 5 regression models.',
    problem:
      'Determine which socio-economic variables reliably drive national happiness scores and verify out-of-sample predictive accuracy without multicollinearity distortion.',
    engineering:
      'Built a reproducible Pandas/SciPy cleaning and schema-validation pipeline, checked Variance Inflation Factors (VIF < 3.2), proved group separation via a two-sample independent t-test (p = 1.14e-42), and benchmarked OLS, Ridge, Lasso, ElasticNet, and Random Forest regressors with residual diagnostics.',
    metrics: [
      { k: 'Two-Sample t-Test', v: 't = 16.84 (p < 0.0001)' },
      { k: 'Best Fit (Random Forest)', v: 'R² = 0.824 · RMSE = 0.38' },
      { k: 'Multicollinearity', v: 'VIF < 3.2 across indicators' },
    ],
    features: [
      'Automated missing-value auditing and multi-year schema harmonization',
      'Four statistical plots: regional distributions, scatter, heatmap, and top-vs-bottom cohort contrast',
      '5-model regression benchmark comparing OLS, Ridge, Lasso, ElasticNet, and Random Forest',
      'Reproducible environment via requirements.txt and automated Week 5 executive report',
    ],
    tech: ['Python', 'Pandas', 'Scikit-Learn', 'SciPy', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/nuhita-netizen/Happiness-report',
    tilt: '-rotate-6 md:-translate-y-4',
    pinColor: '#c9a66b',
  },
  {
    index: '02',
    shortTitle: 'BrewSpare',
    proofBadge: 'Next.js · FastAPI · TCS Hack',
    title: 'BrewSpare: Brewery Maintenance & Spare-Parts Planning Engine',
    subtitle: 'Predictive Ops · TCS Hackathon',
    teaser:
      'Local-first maintenance & spare-parts planner linking machine risk scoring, lead-time demand forecasting, and carrying costs.',
    problem:
      'Prevent costly manufacturing downtime through deterministic spare-parts planning while avoiding excess inventory carrying costs.',
    engineering:
      'Architected a decoupled Next.js (TypeScript) frontend backed by FastAPI + SQLAlchemy (SQLite) for zero-dependency local persistence. Modeled deterministic demand formulas tying maintenance schedules to supplier lead times and what-if disruption scenarios.',
    metrics: [
      { k: 'Architecture', v: 'Next.js + FastAPI + SQLite' },
      { k: 'Demand Forecast', v: 'Lead-time & cadence driven' },
      { k: 'Cost Engine', v: 'Slow-moving inventory detector' },
    ],
    features: [
      'Plant command center scoring equipment condition risk across production assets',
      'Deterministic spare-parts demand calculator tied to supplier lead times',
      'Procurement planner writing structured local planning records',
      'Disruption scenario simulator modeling shipping delays and throughput increases',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'SQLite'],
    github: 'https://github.com/nuhita-netizen/BrewSpare-hack',
    tilt: '-rotate-2 md:translate-y-3',
    pinColor: '#d97757',
  },
  {
    index: '03',
    shortTitle: 'GrindRoom',
    proofBadge: 'WebSockets · Live v1.4',
    title: 'GrindRoom: Real-Time Collaborative Focus Platform',
    subtitle: 'WebSocket Telemetry · Live v1.4',
    teaser:
      'Real-time collaborative study rooms with active focus telemetry, synchronized Pomodoro intervals, and multi-room WebSockets.',
    problem:
      'Keep distributed student cohorts synchronized in shared study sessions without drift across client clocks or room disconnects.',
    engineering:
      'Engineered authoritative room-state events over Socket.IO with Node.js/FastAPI services so all participants receive synchronized Pomodoro ticks, join/leave broadcasts, and live telemetry updates under Railway hosting.',
    metrics: [
      { k: 'Transport', v: 'Socket.IO bi-directional events' },
      { k: 'Room State', v: 'Synchronized multi-room timers' },
      { k: 'Deployment', v: 'Shipped v1.4 on Railway' },
    ],
    features: [
      'Synchronized Pomodoro focus and break timers broadcast across rooms',
      'Dynamic room creation, clustering, and live member presence state',
      'Active session telemetry tracking study blocks cleanly',
    ],
    tech: ['React', 'Node.js', 'FastAPI', 'Socket.IO', 'Railway'],
    github: 'https://github.com/nuhita-netizen/Studybuddy',
    tilt: 'rotate-3 md:translate-y-6',
    pinColor: '#a3b18a',
  },
  {
    index: '04',
    shortTitle: 'BenefitBuddy',
    proofBadge: 'XGBoost · FastAPI · Gemini',
    title: 'BenefitBuddy: AI Government Scheme Eligibility Platform',
    subtitle: 'Civic AI & NLP · UTKARSH 1.0 Hackathon',
    teaser:
      'Hybrid deterministic rule graph + XGBoost ML ranker matching citizens to eligible public schemes and insurance options.',
    problem:
      'Replace fragmented manual scheme searching with accurate eligibility filtering and clear multi-scheme ranking from a single citizen profile.',
    engineering:
      'Separated hard statutory constraints (handled by a deterministic rule engine to eliminate false positives) from relevance ranking (scored by XGBoost), paired with Gemini API contextual explanations and FastAPI + PostgreSQL storage.',
    metrics: [
      { k: 'Gatekeeper', v: 'Zero-hallucination hard rule engine' },
      { k: 'Ranking', v: 'XGBoost relevance & benefit score' },
      { k: 'Validation', v: 'Tested on farmer & student profiles' },
    ],
    features: [
      'Two-stage pipeline: deterministic rule filter before XGBoost scheme ranking',
      'Unified profile matching welfare schemes alongside insurance comparisons',
      'Automated validation concept refreshing rule criteria against official updates',
    ],
    tech: ['Python', 'XGBoost', 'FastAPI', 'Gemini API', 'PostgreSQL'],
    github: 'https://github.com/nuhita-netizen',
    tilt: '-rotate-3 md:-translate-y-1',
    pinColor: '#c9a66b',
  },
  {
    index: '05',
    shortTitle: 'VIC Overseas',
    proofBadge: 'Live on Vercel · React/Vite',
    title: 'VIC Overseas Website: Study Abroad Consultancy Platform',
    subtitle: 'Client Web Platform · Production SEO',
    teaser:
      'Shipped, SEO-ready React/Vite client website featuring 6 country routes, an 8-stage application flow, and WhatsApp lead routing.',
    problem:
      'Give a Secunderabad overseas education consultancy a fast, mobile-first production website that funnels prospects cleanly from country research to direct adviser WhatsApp enquiries.',
    engineering:
      'Built modular React Router multi-route architecture covering 6 countries, exams, and scholarships pages, optimized Vite bundle delivery on Vercel, and integrated prefilled WhatsApp enquiry payloads for zero-backend lead capture.',
    metrics: [
      { k: 'Architecture', v: '6 country routes · 8-stage flow' },
      { k: 'Lead Pipeline', v: 'WhatsApp-prefilled enquiries' },
      { k: 'Hosting', v: 'Live production on Vercel' },
    ],
    features: [
      '6 dedicated country destination pages plus exams & scholarships portals',
      'Interactive 8-stage study abroad application roadmap',
      'Responsive UI with Framer Motion transitions and instant WhatsApp routing',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'Vercel'],
    github: 'https://github.com/nuhita-netizen/VIC-Website',
    live: 'https://vic-website-pi.vercel.app',
    tilt: 'rotate-6 md:-translate-y-4',
    pinColor: '#d97757',
  },
];

function PushPin({ color = '#c9a66b' }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_4px_6px_rgba(44,38,35,0.35)]"
      aria-hidden="true"
    >
      <path d="M13 17 L9 25" stroke="#5c534b" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="15" cy="13" rx="6.5" ry="4.5" transform="rotate(24 15 13)" fill="#6b5839" />
      <path d="M13 11 L19 5" stroke={color} strokeWidth="4.2" strokeLinecap="round" />
      <ellipse cx="19.5" cy="5.5" rx="5" ry="3.5" transform="rotate(24 19.5 5.5)" fill={color} />
      <ellipse cx="18.8" cy="4.8" rx="2" ry="1.2" transform="rotate(24 18.8 4.8)" fill="#fffbeb" opacity="0.85" />
    </svg>
  );
}

export default function Projects({ initialProjectIdx = null, onClearInitialProject }) {
  const [selectedIdx, setSelectedIdx] = useState(initialProjectIdx);
  const selected = selectedIdx !== null ? PROJECTS[selectedIdx] : null;

  useEffect(() => {
    if (initialProjectIdx !== null && initialProjectIdx !== undefined) {
      setSelectedIdx(initialProjectIdx);
    }
  }, [initialProjectIdx]);

  const closeModal = () => {
    setSelectedIdx(null);
    if (onClearInitialProject) onClearInitialProject();
  };

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') setSelectedIdx((i) => (i + 1) % PROJECTS.length);
      if (e.key === 'ArrowLeft') setSelectedIdx((i) => (i - 1 + PROJECTS.length) % PROJECTS.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIdx]);

  return (
    <section
      id="projects"
      className="relative py-12 sm:py-16 overflow-hidden scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top editorial copy */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 mb-10 gsap-reveal">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.26em] text-[#2c2623]">
              Engineering Projects
            </h2>
            <div className="w-7 h-[2px] bg-[#1b4d3e] mt-3" />
          </div>

          <div className="sm:max-w-xs sm:text-right text-[11px] text-[#5c534b] leading-relaxed space-y-1">
            <p className="text-[#8f857b] tracking-widest">× × ×</p>
            <p>
              Statistical models, predictive maintenance engines, WebSocket rooms, and live client apps. Click any
              card to inspect architecture &amp; tradeoffs.
            </p>
            <p className="text-[10px] text-[#7c7268] tracking-wider uppercase">[ 5 Shipped Systems ]</p>
          </div>
        </div>

        {/* Stage: Subtle Display Type + Fanned Forest Pine Pinned Cards (No Grid Layout) */}
        <div className="relative py-10 sm:py-14 gsap-reveal">
          <div
            aria-hidden="true"
            className="pointer-events-none select-none text-center font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-[3.4rem] sm:text-[6.2rem] md:text-[7.8rem] text-[#2c2623]/[0.07]"
          >
            <div>SYSTEMS</div>
            <div>SHIPPED</div>
            <div>LIVE</div>
          </div>

          <div className="relative -mt-20 sm:-mt-32 md:-mt-40 flex flex-col md:flex-row items-center justify-center gap-5 md:gap-0 md:-space-x-5 lg:-space-x-6 px-2">
            {PROJECTS.map((project, idx) => (
              <button
                key={project.index}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                aria-label={`Open case study for ${project.shortTitle}`}
                style={{ zIndex: 10 + idx }}
                className={
                  `group relative w-full max-w-[270px] md:w-[215px] lg:w-[230px] aspect-square text-left p-5 flex flex-col justify-between ` +
                  `bg-gradient-to-br from-[#215947] via-[#1b4d3e] to-[#13382d] ` +
                  `border border-[#e8e2d8]/30 shadow-[0_22px_40px_rgba(27,77,62,0.26)] ` +
                  `transition-all duration-300 ease-out cursor-pointer ` +
                  `hover:!-translate-y-6 hover:!rotate-0 hover:!z-40 hover:border-[#f7f5ef]/70 ` +
                  `focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e] ` +
                  project.tilt
                }
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(247,245,239,0.09),transparent_60%)]"
                />

                {/* Top-right 3D Pushpin */}
                <span className="absolute -top-3 right-3 transition-transform duration-300 group-hover:scale-110">
                  <PushPin color={project.pinColor} />
                </span>

                {/* Concrete Stack/Proof Tag + Teaser */}
                <div className="relative z-10 pr-5 space-y-2">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#f7f5ef]/12 border border-[#f7f5ef]/20 text-[9px] font-mono text-[#e6efe9]">
                    {project.proofBadge}
                  </span>
                  <p className="text-[11px] sm:text-xs text-[#e2ece6] leading-relaxed">
                    {project.teaser}
                  </p>
                </div>

                {/* Bottom Card Title + Index */}
                <div className="relative z-10 flex items-end justify-between gap-2 pt-3">
                  <span className="text-[10px] font-mono text-[#b7cbc0]">[{project.index}]</span>
                  <div className="text-right">
                    <span className="block text-[9px] uppercase tracking-[0.16em] text-[#e6d5b8] opacity-0 group-hover:opacity-100 transition-opacity">
                      Open Case Study ↗
                    </span>
                    <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#f7f5ef] leading-tight">
                      {project.shortTitle}
                    </h3>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Micro Footer Annotation */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-8 gsap-reveal">
          <p className="text-xs text-[#6b6259]">
            Click any card above to inspect system architecture, metrics, and GitHub source repositories.
          </p>
          <div className="sm:max-w-xs sm:text-right text-[11px] text-[#5c534b] leading-relaxed space-y-1">
            <p className="text-[#8f857b] tracking-widest">× × ×</p>
            <p>Built from raw datasets, deterministic rules, REST APIs, and production React frontends.</p>
            <p className="text-[10px] text-[#7c7268] font-mono">[ {PROJECTS.length} Builds ]</p>
          </div>
        </div>
      </div>

      {/* Interactive Opened Engineering Case Study Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-[#2c2623]/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto matte-panel rounded-2xl p-6 sm:p-8 space-y-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-[#2c2623]/10 pb-4">
              <div>
                <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] text-[#1b4d3e] font-semibold">
                  <span>Build {selected.index}</span>
                  <span className="text-[#a89f94]">/</span>
                  <span className="text-[#5c534b] font-medium">{selected.subtitle}</span>
                </div>
                <h3 id="project-modal-title" className="text-xl sm:text-2xl font-bold text-[#2c2623] mt-2">
                  {selected.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close project details"
                className="p-2 rounded-lg text-[#5c534b] hover:text-[#2c2623] hover:bg-[#f3efe6] transition-colors cursor-pointer shrink-0"
              >
                <X size={20} />
              </button>
            </div>

            {/* Problem & Architecture */}
            <div className="space-y-3">
              <div className="matte-subpanel rounded-xl p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#7c7268] mb-1">Problem Solved</p>
                <p className="text-xs sm:text-sm text-[#2c2623] font-medium">{selected.problem}</p>
              </div>

              <div className="rounded-xl border border-[#1b4d3e]/20 bg-[#e6efe9]/50 p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#1b4d3e] font-semibold mb-1.5 flex items-center gap-1.5">
                  <Cpu size={13} />
                  How It Was Engineered
                </p>
                <p className="text-xs sm:text-sm text-[#2c2623] leading-relaxed">{selected.engineering}</p>
              </div>
            </div>

            {/* Verified Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {selected.metrics.map((m) => (
                <div key={m.k} className="matte-subpanel rounded-xl p-3.5">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#7c7268]">{m.k}</p>
                  <p className="text-xs sm:text-sm font-semibold text-[#1b4d3e] mt-1">{m.v}</p>
                </div>
              ))}
            </div>

            {/* Key Deliverables */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6b6259] mb-3">
                Shipped Deliverables
              </h4>
              <ul className="space-y-2">
                {selected.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#463f39]">
                    <CheckCircle2 size={15} className="text-[#1b4d3e] mt-0.5 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-[#2c2623]/10">
              {selected.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded border border-[#2c2623]/12 bg-[#f3efe6] text-[#2c2623] text-xs font-medium"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Footer Controls + Links */}
            <div className="pt-4 border-t border-[#2c2623]/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedIdx((i) => (i - 1 + PROJECTS.length) % PROJECTS.length)}
                  aria-label="Previous project"
                  className="p-2 rounded-md border border-[#2c2623]/15 hover:border-[#1b4d3e] text-[#463f39] hover:text-[#1b4d3e] cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-xs text-[#6b6259] font-mono px-1">
                  {selected.index} / 0{PROJECTS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIdx((i) => (i + 1) % PROJECTS.length)}
                  aria-label="Next project"
                  className="p-2 rounded-md border border-[#2c2623]/15 hover:border-[#1b4d3e] text-[#463f39] hover:text-[#1b4d3e] cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {selected.live && (
                  <a
                    href={selected.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#1b4d3e]/35 bg-[#e6efe9] hover:bg-[#d5e5db] text-[#1b4d3e] text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                  >
                    <ExternalLink size={14} />
                    Live Site
                  </a>
                )}
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1b4d3e] hover:bg-[#143a2e] text-[#f7f5ef] text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <Code2 size={14} />
                  View Source
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
