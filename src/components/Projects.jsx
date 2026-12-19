import React, { useState, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Code2,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ArrowUpRight,
  Cpu,
  FolderOpen,
} from 'lucide-react';

const PROJECTS = [
  {
    index: '01',
    category: 'Real-World',
    featured: true,
    shortTitle: 'VIC Overseas Education',
    proofBadge: 'Real-World · Live Client Site',
    title: 'VIC Overseas Education: Study Abroad Consultancy Platform',
    subtitle: 'Client Web Platform · Deployed on Vercel',
    teaser:
      'Responsive study abroad consultancy platform built for VIC Overseas (Secunderabad) featuring multi-country guides, exam portals, and WhatsApp lead workflows.',
    problem:
      'Give an overseas education consultancy a fast, mobile-friendly production website that guides prospective students through country destinations, entrance exams, and adviser enquiries.',
    engineering:
      'Built modular multi-route React UI with React Router covering 6 country pages, exams, and scholarships portals; styled with Tailwind CSS and Framer Motion transitions; integrated WhatsApp-prefilled enquiry flows and shipped on Vercel.',
    contributions: [
      'Built multi-route React UI covering 6 country destination pages, exams, and scholarships portals',
      'Implemented an interactive 8-stage study abroad application roadmap with Framer Motion transitions',
      'Wired WhatsApp-prefilled lead enquiry forms and deployed the SEO-ready Vite bundle to Vercel',
    ],
    metrics: [
      { k: 'Scope', v: '6 country routes · 8-stage roadmap' },
      { k: 'Lead Flow', v: 'WhatsApp-prefilled enquiries' },
      { k: 'Status', v: 'Live production on Vercel' },
    ],
    features: [
      '6 country destination guides plus exams and scholarships portals',
      'Step-by-step 8-stage study abroad application roadmap',
      'Responsive mobile layout with smooth transitions and direct WhatsApp lead forms',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'Vercel'],
    github: 'https://github.com/nuhita-netizen/VIC-Website',
    live: 'https://vic-website-pi.vercel.app',
  },
  {
    index: '02',
    category: 'Academic',
    featured: false,
    shortTitle: 'World Happiness Report',
    proofBadge: 'Academic · R² = 0.824',
    title: 'World Happiness Report: Statistical Inference & ML Capstone',
    subtitle: 'Data Science Capstone · YUVA Internship',
    teaser:
      '5-week data pipeline cleaning 2015–2022 global datasets, running t-tests, and comparing 5 regression models.',
    problem:
      'Determine which socio-economic factors best predict national happiness scores and check whether models hold up under collinearity diagnostics.',
    engineering:
      'Built a reproducible Pandas and SciPy data-cleaning pipeline, verified low multicollinearity (VIF < 3.2), ran a two-sample t-test (t = 16.84, p < 0.0001), and compared OLS, Ridge, Lasso, ElasticNet, and Random Forest models using R², RMSE, and residual plots.',
    metrics: [
      { k: 'Two-Sample t-Test', v: 't = 16.84 (p < 0.0001)' },
      { k: 'Best Fit (Random Forest)', v: 'R² = 0.824 · RMSE = 0.38' },
      { k: 'Collinearity Check', v: 'VIF < 3.2 across features' },
    ],
    features: [
      'Missing-value auditing and data validation across multiple years',
      'Four plots: regional distributions, scatter, correlation heatmap, and top-vs-bottom groups',
      'Comparison of 5 regression models (OLS, Ridge, Lasso, ElasticNet, Random Forest)',
      'Residual diagnostics, feature importance charts, and requirements.txt setup',
    ],
    tech: ['Python', 'Pandas', 'Scikit-Learn', 'SciPy', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/nuhita-netizen/Happiness-report',
  },
  {
    index: '03',
    category: 'Real-World',
    featured: false,
    shortTitle: 'BrewSpare',
    proofBadge: 'Real-World · TCS Hackathon',
    title: 'BrewSpare: Brewery Maintenance & Spare-Parts Planning Engine',
    subtitle: 'TCS Hackathon Project',
    teaser:
      'Local-first industrial maintenance and spare-parts planner linking equipment condition risk, demand forecasts, and holding costs.',
    problem:
      'Help manufacturing teams prevent unexpected equipment downtime without over-ordering expensive spare parts.',
    engineering:
      'Built a Next.js (TypeScript) frontend connected to a FastAPI backend with SQLAlchemy and SQLite for local persistence. Linked maintenance schedules to supplier lead-time formulas and what-if delay scenarios.',
    metrics: [
      { k: 'Stack', v: 'Next.js + FastAPI + SQLite' },
      { k: 'Forecasting', v: 'Lead-time & maintenance driven' },
      { k: 'Cost Tracking', v: 'Slow-moving inventory detector' },
    ],
    features: [
      'Dashboard scoring equipment maintenance risk across plant assets',
      'Spare-parts demand calculator tied to supplier lead times',
      'Procurement planner saving structured local planning records',
      'Scenario simulator modeling shipping delays and production spikes',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'SQLite'],
    github: 'https://github.com/nuhita-netizen/BrewSpare-hack',
  },
  {
    index: '04',
    category: 'Personal',
    featured: false,
    shortTitle: 'GrindRoom',
    proofBadge: 'Personal · Socket.IO v1.4',
    title: 'GrindRoom: Real-Time Collaborative Focus Platform',
    subtitle: 'Real-Time Study App · Feb – June 2026',
    teaser:
      'Collaborative study rooms with shared Pomodoro timers, live member presence, and Socket.IO synchronization.',
    problem:
      'Keep remote study groups working on the same focus schedule without timer drift across browsers.',
    engineering:
      'Implemented room-state broadcasts over Socket.IO with Node.js and FastAPI services so connected participants share synchronized Pomodoro timers, join/leave updates, and session logs hosted on Railway.',
    metrics: [
      { k: 'Real-Time Sync', v: 'Socket.IO room events' },
      { k: 'Timers', v: 'Shared multi-room Pomodoro ticks' },
      { k: 'Deployment', v: 'Live v1.4 on Railway' },
    ],
    features: [
      'Synchronized Pomodoro focus and break timers across active rooms',
      'Room creation and live member presence updates',
      'Session time tracking across collaborative study blocks',
    ],
    tech: ['React', 'Node.js', 'FastAPI', 'Socket.IO', 'Railway'],
    github: 'https://github.com/nuhita-netizen/Studybuddy',
  },
  {
    index: '05',
    category: 'Academic',
    featured: false,
    shortTitle: 'BenefitBuddy',
    proofBadge: 'Academic · XGBoost + FastAPI',
    title: 'BenefitBuddy: AI Government Scheme Eligibility Platform',
    subtitle: 'UTKARSH 1.0 / IIT-B Honeywell Hackathon',
    teaser:
      'Hybrid rule engine and XGBoost ranker matching citizens to eligible government welfare and insurance schemes.',
    problem:
      'Help citizens quickly find public schemes they actually qualify for instead of manually reading long PDF guidelines.',
    engineering:
      'Separated hard eligibility criteria (handled by a deterministic rule engine to avoid false matches) from scheme ranking (scored with XGBoost), paired with Gemini API summaries and FastAPI + PostgreSQL storage.',
    metrics: [
      { k: 'Eligibility Filter', v: 'Deterministic rule engine' },
      { k: 'Ranking Model', v: 'XGBoost relevance score' },
      { k: 'Test Profiles', v: 'Farmer & student scenarios' },
    ],
    features: [
      'Two-stage pipeline: deterministic rule filter followed by XGBoost ranking',
      'Combined public scheme matching and insurance comparison per profile',
      'Tested on real eligibility cases including farmer subsidies and student scholarships',
    ],
    tech: ['Python', 'XGBoost', 'FastAPI', 'Gemini API', 'PostgreSQL'],
    github: 'https://github.com/nuhita-netizen',
  },
];

const CATEGORIES = ['All', 'Real-World', 'Academic', 'Personal'];

export default function Projects({ externalSelectedIdx = null, onClearExternalSelection }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [activeCategory]);

  useEffect(() => {
    if (externalSelectedIdx !== null && externalSelectedIdx !== undefined) {
      setSelectedIdx(externalSelectedIdx);
    }
  }, [externalSelectedIdx]);

  const closeModal = () => {
    setSelectedIdx(null);
    if (onClearExternalSelection) onClearExternalSelection();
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

  const featuredProject = PROJECTS[0];
  const otherProjects = PROJECTS.slice(1).filter(
    (p) => activeCategory === 'All' || p.category === activeCategory
  );
  const showFeaturedInFilter = activeCategory === 'All' || activeCategory === 'Real-World';
  const selected = selectedIdx !== null ? PROJECTS[selectedIdx] : null;

  return (
    <section id="projects" className="py-20 border-t border-[#2c2623]/12 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#2c2623]/12 gsap-reveal">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.26em] text-[#2c2623]">
              Projects
            </h2>
            <div className="w-7 h-[2px] bg-[#1b4d3e] mt-3" />
            <p className="text-sm text-[#5c534b] mt-3 max-w-xl">
              Real-world client software, academic research capstones, and personal web applications organized as project folders.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                    active
                      ? 'nav-box-active'
                      : 'border border-[#2c2623]/15 bg-white text-[#5c534b] hover:text-[#1b4d3e] hover:border-[#1b4d3e]/40'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* FEATURED REAL-WORLD PROJECT FOLDER: VIC Overseas Education */}
        {showFeaturedInFilter && (
          <div className="relative pt-7 gsap-reveal">
            {/* Champagne Stone Back Folder Shell + Protruding Tab */}
            <div className="relative mx-auto rounded-2xl rounded-tl-none bg-gradient-to-b from-[#dfd8cc] via-[#e9e3d9] to-[#d4ccc0] border border-[#2c2623]/15 shadow-[0_20px_48px_rgba(44,38,35,0.14)] pt-3 px-3 sm:px-5 pb-3">
              {/* Protruding Top-Left Folder Tab */}
              <div className="absolute -top-7 left-0 inline-flex items-center gap-2 px-4 h-7 rounded-t-xl bg-gradient-to-b from-[#dfd8cc] to-[#d6cec0] border-t border-x border-[#2c2623]/15 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1b4d3e]">
                <FolderOpen size={12} />
                <span>Featured Real-World Folder</span>
              </div>

              {/* Peeking Ivory "My Contributions" Sheet inside Folder */}
              <div className="relative z-10 rounded-t-xl bg-gradient-to-b from-[#ffffff] to-[#f8f5ee] border border-b-0 border-[#2c2623]/18 p-5 sm:p-6 pb-8 -mb-4 shadow-[0_-6px_20px_rgba(44,38,35,0.08)]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1b4d3e]">
                    My Contributions
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#e6efe9] border border-[#1b4d3e]/20 text-[#1b4d3e] text-[10px] font-mono font-semibold">
                    {featuredProject.category} · Live Production
                  </span>
                </div>
                <ul className="space-y-2">
                  {featuredProject.contributions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2c2623]">
                      <CheckCircle2 size={15} className="text-[#1b4d3e] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Foreground Deep Forest-Pine Folder Cover */}
            <div className="relative z-20 -mt-3 rounded-2xl bg-gradient-to-br from-[#215947] via-[#1b4d3e] to-[#13382d] border border-[#e8e2d8]/25 shadow-[0_-10px_28px_rgba(27,77,62,0.2),0_22px_44px_rgba(27,77,62,0.24)] p-6 sm:p-8 text-[#f7f5ef]">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-3.5 right-8 w-44 h-3.5 rounded-t-lg bg-[#25624e] border-t border-x border-[#e8e2d8]/25"
              />

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#c4d8cd]">
                    FILE 01 · {featuredProject.subtitle}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#f7f5ef] mt-1">
                    {featuredProject.shortTitle}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={featuredProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#f7f5ef] hover:bg-white text-[#163e32] text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
                  >
                    <ExternalLink size={14} />
                    Live Site
                  </a>
                  <a
                    href={featuredProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-[#f7f5ef]/35 bg-[#f7f5ef]/10 hover:bg-[#f7f5ef]/20 text-[#f7f5ef] text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
                  >
                    <Code2 size={14} />
                    View Code
                  </a>
                </div>
              </div>

              <p className="text-sm text-[#dce9e1] leading-relaxed mt-3 max-w-3xl">
                {featuredProject.teaser}
              </p>

              <div className="mt-5 pt-4 border-t border-[#f7f5ef]/15 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {featuredProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded bg-[#f7f5ef]/12 border border-[#f7f5ef]/20 text-[#e6efe9] text-xs font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIdx(0)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#f7f5ef] hover:underline cursor-pointer"
                >
                  <span>Open full case study</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CATEGORIZED MINI PROJECT FOLDERS (Academic, Personal, Real-World) */}
        {otherProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10 pt-2 gsap-reveal">
            {otherProjects.map((project) => {
              const actualIdx = PROJECTS.findIndex((p) => p.index === project.index);
              return (
                <div key={project.index} className="group relative pt-6 flex flex-col">
                  {/* Champagne Stone Back Folder Tab + Peeking Document Header */}
                  <div className="relative rounded-t-2xl bg-gradient-to-b from-[#dfd8cc] via-[#e9e3d9] to-[#d4ccc0] border border-[#2c2623]/15 px-3 pt-2.5 pb-4 shadow-[0_14px_30px_rgba(44,38,35,0.1)] transition-transform duration-200 group-hover:-translate-y-1">
                    {/* Left Folder Tab with Category */}
                    <div className="absolute -top-6 left-0 inline-flex items-center gap-1.5 px-3.5 h-6 rounded-t-lg bg-gradient-to-b from-[#dfd8cc] to-[#d6cec0] border-t border-x border-[#2c2623]/15 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1b4d3e]">
                      <FolderOpen size={11} />
                      <span>{project.category}</span>
                    </div>

                    {/* Peeking Ivory Sheet inside Mini Folder */}
                    <div className="rounded-t-lg bg-gradient-to-b from-[#ffffff] to-[#f8f5ee] border border-b-0 border-[#2c2623]/15 px-4 pt-3 pb-5 -mb-4 flex items-center justify-between gap-2 transition-transform duration-200 group-hover:-translate-y-1">
                      <span className="text-[10px] font-mono font-semibold text-[#7c7268]">
                        FILE {project.index} · {project.subtitle}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-[#1b4d3e]" />
                    </div>
                  </div>

                  {/* Foreground Matte Folder Front Cover */}
                  <div className="relative z-10 -mt-2 flex-1 rounded-2xl bg-gradient-to-br from-[#215947] via-[#1b4d3e] to-[#13382d] border border-[#e8e2d8]/25 shadow-[0_-6px_18px_rgba(27,77,62,0.16),0_16px_32px_rgba(27,77,62,0.2)] p-5 text-[#f7f5ef] flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-[#f7f5ef] leading-snug">
                        {project.shortTitle}
                      </h3>
                      <p className="text-sm text-[#dce9e1] mt-2 leading-relaxed">
                        {project.teaser}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 5).map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded bg-[#f7f5ef]/12 border border-[#f7f5ef]/20 text-[#e6efe9] text-[11px] font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-[#f7f5ef]/15 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedIdx(actualIdx)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#f7f5ef] hover:underline cursor-pointer"
                        >
                          <span>Open folder</span>
                          <ArrowUpRight size={13} />
                        </button>

                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#d8e6de] hover:text-white"
                        >
                          <Code2 size={13} />
                          Code
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Opened Project Detail Modal */}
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
            <div className="flex items-start justify-between gap-4 border-b border-[#2c2623]/10 pb-4">
              <div>
                <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] text-[#1b4d3e] font-semibold">
                  <span>{selected.category}</span>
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

            <div className="space-y-3">
              <div className="matte-subpanel rounded-xl p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#7c7268] mb-1">Problem</p>
                <p className="text-xs sm:text-sm text-[#2c2623] font-medium">{selected.problem}</p>
              </div>

              <div className="rounded-xl border border-[#1b4d3e]/20 bg-[#e6efe9]/50 p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#1b4d3e] font-semibold mb-1.5 flex items-center gap-1.5">
                  <Cpu size={13} />
                  Implementation
                </p>
                <p className="text-xs sm:text-sm text-[#2c2623] leading-relaxed">{selected.engineering}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {selected.metrics.map((m) => (
                <div key={m.k} className="matte-subpanel rounded-xl p-3.5">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#7c7268]">{m.k}</p>
                  <p className="text-xs sm:text-sm font-semibold text-[#1b4d3e] mt-1">{m.v}</p>
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6b6259] mb-3">
                Key Features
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
                  View Code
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
