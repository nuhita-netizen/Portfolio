import React from 'react';
import { ArrowDownRight, ArrowUpRight, Bookmark, ExternalLink, FolderOpen } from 'lucide-react';

const FRONT_FILES = [
  { id: 'about', index: '01', label: 'About Me' },
  { id: 'projects', index: '02', label: 'Projects' },
  { id: 'skills', index: '03', label: 'Skills' },
];

const BACK_FILES = [
  { id: 'education', index: '04', label: 'Education' },
  { id: 'certs', index: '05', label: 'Certifications' },
  { id: 'contact', index: '06', label: 'Contact' },
];

const PROJECT_BOOKMARKS = [
  { idx: 0, name: 'World Happiness Report', tag: 'R² = 0.824 · Python' },
  { idx: 4, name: 'VIC Overseas', tag: 'Live · Vercel', live: 'https://vic-website-pi.vercel.app' },
  { idx: 1, name: 'BrewSpare', tag: 'TCS Hack · FastAPI' },
  { idx: 2, name: 'GrindRoom', tag: 'WebSockets · v1.4' },
  { idx: 3, name: 'BenefitBuddy', tag: 'XGBoost · Gemini' },
];

export default function Hero({ onOpenSection, onOpenProject, onOpenResume }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 px-4 sm:px-8 editorial-grid-bg overflow-hidden"
    >
      {/* Subtle warm radial glow behind the center folder */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[420px] rounded-full bg-[#1b4d3e]/[0.06] blur-[110px]"
      />

      <div aria-hidden="true" className="h-2" />

      {/* Centerpiece Executive Folder Containing Interactive Files */}
      <div className="relative z-10 w-full max-w-[650px] mx-auto my-auto pt-10 pb-6 gsap-hero">
        <div className="relative w-full select-none">
          <div
            aria-hidden="true"
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[88%] h-12 rounded-full bg-[#2c2623]/20 blur-2xl"
          />

          {/* LAYER 1: Warm Champagne Stone Back Folder Shell */}
          <div className="relative mx-auto w-[94%] rounded-2xl rounded-tr-none bg-gradient-to-b from-[#dfd8cc] via-[#e9e3d9] to-[#d4ccc0] border border-[#2c2623]/15 shadow-[0_24px_56px_rgba(44,38,35,0.16)] pt-3 px-3 sm:px-5 pb-4">
            <div
              aria-hidden="true"
              className="absolute -top-6 right-0 w-32 sm:w-44 h-6 rounded-t-xl bg-gradient-to-b from-[#d3cbbd] to-[#dfd8cc] border-t border-x border-[#2c2623]/15 flex items-center justify-end pr-4"
            >
              <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" className="text-[#1b4d3e]">
                <path d="M8 2L14 13H10.6L8 8.3L5.4 13H2L8 2Z" />
              </svg>
            </div>

            <div className="flex items-center justify-between text-[#5c534b] px-1 pb-2">
              <ArrowDownRight size={15} strokeWidth={1.8} />
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#5c534b]">
                Open a file to inspect
              </span>
            </div>

            {/* Back Row of Peeking Sage Files */}
            <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-3 px-1 sm:px-2 -mb-3">
              {BACK_FILES.map((file) => (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => onOpenSection(file.id)}
                  className="group relative text-left rounded-t-xl bg-gradient-to-b from-[#d9e5de] to-[#c7d8ce] border border-b-0 border-[#1b4d3e]/25 px-2.5 sm:px-3.5 pt-2.5 pb-6 shadow-[0_-6px_16px_rgba(44,38,35,0.08)] transition-all duration-200 hover:-translate-y-3 hover:border-[#1b4d3e]/60 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[9px] font-mono font-semibold text-[#1b4d3e]/80">
                      {file.index}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1b4d3e]/40 group-hover:bg-[#1b4d3e] transition-colors" />
                  </div>
                  <p className="text-[11px] sm:text-xs font-semibold text-[#163e32] mt-1 truncate">
                    {file.label}
                  </p>
                  <div className="w-5 h-[2px] bg-[#1b4d3e]/25 group-hover:bg-[#1b4d3e] mt-1.5 transition-colors" />
                </button>
              ))}
            </div>

            {/* Front Row of Peeking Ivory Files */}
            <div className="relative z-20 grid grid-cols-3 gap-2 sm:gap-3 px-1 sm:px-2 -mb-5">
              {FRONT_FILES.map((file) => (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => onOpenSection(file.id)}
                  className="group relative text-left rounded-t-xl bg-gradient-to-b from-[#ffffff] to-[#f7f4ec] text-[#2c2623] border border-b-0 border-[#2c2623]/20 px-2.5 sm:px-4 pt-3 pb-7 shadow-[0_-8px_22px_rgba(44,38,35,0.12)] transition-all duration-200 hover:-translate-y-4 hover:border-[#1b4d3e] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[9px] font-mono font-bold text-[#7c7268] group-hover:text-[#1b4d3e]">
                      FILE {file.index}
                    </span>
                    <FolderOpen size={12} className="text-[#7c7268] group-hover:text-[#1b4d3e] transition-colors" />
                  </div>
                  <p className="text-xs sm:text-sm font-bold tracking-tight text-[#2c2623] mt-1 truncate">
                    {file.label}
                  </p>
                  <div className="w-6 h-[2px] bg-[#2c2623]/20 group-hover:bg-[#1b4d3e] mt-1.5 transition-colors" />
                </button>
              ))}
            </div>
          </div>

          {/* LAYER 2: Foreground Deep Forest-Pine Matte Folder Cover */}
          <div className="relative z-30 -mt-3 rounded-2xl bg-gradient-to-br from-[#215947] via-[#1b4d3e] to-[#13382d] border border-[#e8e2d8]/25 shadow-[0_-10px_28px_rgba(27,77,62,0.22),0_26px_48px_rgba(27,77,62,0.28)] px-6 sm:px-10 pt-7 pb-6 sm:pt-9 sm:pb-7">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-4 right-6 w-52 h-4 rounded-t-xl bg-gradient-to-b from-[#25624e] to-[#215947] border-t border-x border-[#e8e2d8]/25"
            />

            <div className="space-y-2.5">
              <p className="text-[10px] sm:text-xs font-medium text-[#d8e6de] tracking-wide uppercase">
                Data Science &amp; ML Pipelines &nbsp;|&nbsp; Full-Stack Systems &nbsp;|&nbsp; Quantum Computing
              </p>
              <h1 className="text-[2.3rem] sm:text-[3.6rem] md:text-[4.2rem] font-bold tracking-[-0.04em] text-[#f7f5ef] leading-[0.95]">
                Gajula Nuhita
              </h1>
              <p className="text-xs sm:text-sm text-[#dce9e1] max-w-xl pt-0.5 leading-relaxed">
                I build reproducible statistical ML pipelines, real-time WebSocket platforms, and deployed web apps —
                backed by live codebases and testable benchmarks.
              </p>
            </div>

            <div className="mt-7 pt-4 border-t border-[#f7f5ef]/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[11px] sm:text-xs font-medium text-[#d8e6de]">
                <button
                  type="button"
                  onClick={() => onOpenSection('projects')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#f7f5ef] text-[#163e32] hover:bg-white font-semibold transition-colors cursor-pointer"
                >
                  <span>Inspect 5 Projects</span>
                  <ArrowUpRight size={13} />
                </button>
                <a
                  href="https://github.com/nuhita-netizen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/gajula-nuhita-89653633a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Resume.pdf
                </button>
              </div>
              <span className="text-xs font-semibold text-[#e6efe9] tracking-wider">CLASS OF 2028</span>
            </div>
          </div>

          {/* Compact Archival Project Bookmark Tags tucked beneath the Folder */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 px-1">
            {PROJECT_BOOKMARKS.map((item) => (
              <div
                key={item.name}
                className="group inline-flex items-center rounded-l-md rounded-r-full bg-white border border-[#2c2623]/15 shadow-xs hover:border-[#1b4d3e] hover:-translate-y-0.5 transition-all duration-150"
              >
                <button
                  type="button"
                  onClick={() => onOpenProject(item.idx)}
                  className="inline-flex items-center gap-2 pl-2.5 pr-3 py-1.5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]"
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#f6f4ef] border border-[#1b4d3e]/60 shrink-0"
                  />
                  <Bookmark size={12} className="text-[#1b4d3e] shrink-0 fill-[#e6efe9]" />
                  <span className="text-xs font-semibold text-[#2c2623] group-hover:text-[#1b4d3e] whitespace-nowrap">
                    {item.name}
                  </span>
                  <span className="text-[10px] font-mono text-[#7c7268] border-l border-[#2c2623]/12 pl-2 whitespace-nowrap hidden sm:inline">
                    {item.tag}
                  </span>
                </button>
                {item.live && (
                  <a
                    href={item.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Visit ${item.name} live site`}
                    aria-label={`Visit ${item.name} live site`}
                    className="pr-2.5 pl-1 py-1.5 text-[#1b4d3e] hover:text-[#143a2e] transition-colors"
                  >
                    <ExternalLink size={11} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Corner Identity Signature */}
      <div className="relative z-10 max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 text-[11px] tracking-[0.22em] text-[#6b6259] uppercase">
        <div>
          <span className="text-[#2c2623] font-semibold">GAJULA NUHITA</span>
          <span className="mx-2 text-[#a89f94]">|</span>
          <span>B.TECH CSE · JNTU HYDERABAD · 2028</span>
        </div>
        <button
          type="button"
          onClick={() => onOpenSection('skills')}
          className="text-[#1b4d3e] hover:underline font-semibold cursor-pointer"
        >
          Filter Skills by Build →
        </button>
      </div>
    </section>
  );
}
