import React from 'react';
import { ArrowDownRight, ArrowUpRight, Bookmark, Download, ExternalLink, FolderOpen } from 'lucide-react';

const FOLDER_TABS = [
  { href: '#about', index: '01', label: 'About Me' },
  { href: '#projects', index: '02', label: 'Projects' },
  { href: '#contact', index: '03', label: 'Contact' },
];

const PROJECT_BOOKMARKS = [
  { idx: 0, name: 'VIC Overseas Education', tag: 'Real-World · Live', live: 'https://vic-website-pi.vercel.app' },
  { idx: 1, name: 'World Happiness Report', tag: 'Academic · Python' },
  { idx: 2, name: 'BrewSpare', tag: 'Real-World · FastAPI' },
  { idx: 3, name: 'GrindRoom', tag: 'Personal · Socket.IO' },
  { idx: 4, name: 'BenefitBuddy', tag: 'Academic · XGBoost' },
];

export default function Hero({ onSelectProject }) {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-1.5rem)] flex flex-col justify-between pt-16 pb-5 px-4 sm:px-6 editorial-grid-bg overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[420px] rounded-full bg-[#1b4d3e]/[0.06] blur-[110px]"
      />

      {/* Centerpiece Folder Containing Section Quick-Jump Tabs */}
      <div className="relative z-10 w-full max-w-[660px] mx-auto my-auto pt-4 pb-3 gsap-hero">
        <div className="relative w-full select-none">
          <div
            aria-hidden="true"
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[88%] h-12 rounded-full bg-[#2c2623]/20 blur-2xl"
          />

          {/* LAYER 1: Champagne Stone Back Folder Shell */}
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
                B.Tech CSE Portfolio · 2028
              </span>
            </div>

            {/* Peeking Ivory Section Tabs */}
            <div className="relative z-20 grid grid-cols-3 gap-2 sm:gap-3 px-1 sm:px-2 -mb-5">
              {FOLDER_TABS.map((tab) => (
                <a
                  key={tab.href}
                  href={tab.href}
                  className="group relative text-left rounded-t-xl bg-gradient-to-b from-[#ffffff] to-[#f7f4ec] text-[#2c2623] border border-b-0 border-[#2c2623]/20 px-2.5 sm:px-4 pt-3 pb-7 shadow-[0_-8px_22px_rgba(44,38,35,0.12)] transition-all duration-200 hover:-translate-y-4 hover:border-[#1b4d3e] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[9px] font-mono font-bold text-[#7c7268] group-hover:text-[#1b4d3e]">
                      SEC {tab.index}
                    </span>
                    <FolderOpen size={12} className="text-[#7c7268] group-hover:text-[#1b4d3e] transition-colors" />
                  </div>
                  <p className="text-xs sm:text-sm font-bold tracking-tight text-[#2c2623] mt-1 truncate">
                    {tab.label}
                  </p>
                  <div className="w-6 h-[2px] bg-[#2c2623]/20 group-hover:bg-[#1b4d3e] mt-1.5 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* LAYER 2: Foreground Deep Forest-Pine Matte Folder Cover */}
          <div className="relative z-30 -mt-3 rounded-2xl bg-gradient-to-br from-[#215947] via-[#1b4d3e] to-[#13382d] border border-[#e8e2d8]/25 shadow-[0_-10px_28px_rgba(27,77,62,0.22),0_26px_48px_rgba(27,77,62,0.28)] px-5 sm:px-8 pt-6 pb-5 sm:pt-7 sm:pb-6">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-4 right-6 w-52 h-4 rounded-t-xl bg-gradient-to-b from-[#25624e] to-[#215947] border-t border-x border-[#e8e2d8]/25"
            />

            <div className="space-y-2">
              <p className="text-[10px] sm:text-xs font-medium text-[#d8e6de] tracking-wide uppercase">
                CSE Student &amp; Software Developer &nbsp;|&nbsp; JNTU Hyderabad
              </p>
              <h1 className="text-[2.2rem] sm:text-[3.4rem] md:text-[4rem] font-bold tracking-[-0.04em] text-[#f7f5ef] leading-[0.95]">
                Gajula Nuhita
              </h1>
              <p className="text-xs sm:text-sm text-[#dce9e1] max-w-xl pt-0.5 leading-relaxed">
                Computer Science &amp; Engineering undergraduate building web applications and machine learning
                projects, seeking internship opportunities.
              </p>
            </div>

            <div className="mt-5 pt-3.5 border-t border-[#f7f5ef]/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#f7f5ef] text-[#163e32] hover:bg-white transition-colors"
                >
                  <span>View Projects</span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href="/Gajula_Nuhita_Resume.pdf"
                  download="Gajula_Nuhita_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-[#f7f5ef]/35 bg-[#f7f5ef]/10 text-[#f7f5ef] hover:bg-[#f7f5ef]/20 transition-colors"
                >
                  <Download size={14} />
                  <span>Download Resume</span>
                </a>
                <a
                  href="https://github.com/nuhita-netizen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1 text-[#d8e6de] hover:text-white transition-colors font-medium"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/gajula-nuhita-89653633a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1 text-[#d8e6de] hover:text-white transition-colors font-medium"
                >
                  LinkedIn
                </a>
              </div>
              <span className="text-xs font-semibold text-[#e6efe9] tracking-wider">CLASS OF 2028</span>
            </div>
          </div>

          {/* Compact Project Bookmark Tags (Scroll to Projects & Open Modal) */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 px-1">
            {PROJECT_BOOKMARKS.map((item) => (
              <div
                key={item.name}
                className="group inline-flex items-center rounded-l-md rounded-r-full bg-white border border-[#2c2623]/15 shadow-xs hover:border-[#1b4d3e] hover:-translate-y-0.5 transition-all duration-150"
              >
                <a
                  href="#projects"
                  onClick={() => onSelectProject(item.idx)}
                  className="inline-flex items-center gap-2 pl-2.5 pr-3 py-1.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]"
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
                </a>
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

      {/* Bottom Identity Signature */}
      <div className="relative z-10 max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 text-[11px] tracking-[0.22em] text-[#6b6259] uppercase">
        <div>
          <span className="text-[#2c2623] font-semibold">GAJULA NUHITA</span>
          <span className="mx-2 text-[#a89f94]">|</span>
          <span>B.TECH CSE · JNTU HYDERABAD · 2028</span>
        </div>
        <a
          href="#about"
          className="text-[#1b4d3e] hover:underline font-semibold"
        >
          Scroll to About Me ↓
        </a>
      </div>
    </section>
  );
}
