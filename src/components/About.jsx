import React from 'react';
import { Download } from 'lucide-react';
import Skills from './Skills';

const COURSEWORK = [
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Operating Systems',
  'Statistical Methods',
  'Discrete Mathematics',
];

const CREDENTIALS = [
  { text: 'NASSCOM Certified: AI & Data Analytics — Skill India Digital Hub', featured: true },
  { text: 'YUVA Data Analytics Internship — 5-Week Statistical Capstone', featured: false },
  { text: 'Forage Virtual Experience — Software Engineering Workflows', featured: false },
  { text: 'Coursera Specialization — C for Beginners & Programming Foundations', featured: false },
];

const INTERESTS = [
  'Full-Stack Web Development (React, Next.js, FastAPI)',
  'Applied Machine Learning & Statistical Analysis',
  'Quantum Computing Foundations (Qiskit, IQM)',
];

function PaperClip() {
  return (
    <svg
      width="30"
      height="54"
      viewBox="0 0 34 62"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_4px_6px_rgba(44,38,35,0.28)]"
      aria-hidden="true"
    >
      <path
        d="M11 22V11C11 6.029 15.029 2 20 2C24.971 2 29 6.029 29 11V44C29 51.732 22.732 58 15 58C7.268 58 1 51.732 1 44V16C1 11.582 4.582 8 9 8C13.418 8 17 11.582 17 16V42C17 44.761 14.761 47 12 47C9.239 47 7 44.761 7 42V19"
        stroke="#71717a"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M11 22V11C11 6.029 15.029 2 20 2C24.971 2 29 6.029 29 11V44C29 51.732 22.732 58 15 58"
        stroke="#d4d4d8"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BinderClip() {
  return (
    <svg
      width="56"
      height="46"
      viewBox="0 0 64 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_6px_10px_rgba(44,38,35,0.28)]"
      aria-hidden="true"
    >
      {/* Wire Handles */}
      <path
        d="M28 19 C42 12, 58 10, 59 17 C60 22, 46 24, 30 24"
        stroke="#a1a1aa"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M28 33 C42 40, 58 42, 59 35 C60 30, 46 28, 30 28"
        stroke="#71717a"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Clip Clamp Body */}
      <rect x="6" y="10" width="24" height="32" rx="3" fill="#3f3a36" />
      <rect x="10" y="12" width="16" height="28" rx="2" fill="#57514c" />
      <rect x="6" y="10" width="5" height="32" rx="2" fill="#2c2623" />
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="py-20 border-t border-[#2c2623]/12 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-0 items-stretch">
          {/* Left Rail: About Me + Highlighted Experience & Certifications below */}
          <div className="lg:pr-10 lg:border-r lg:border-[#2c2623]/12 space-y-7 gsap-reveal flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.26em] text-[#2c2623]">
                  About Me
                </h2>
                <div className="w-7 h-[2px] bg-[#1b4d3e] mt-3" />
              </div>

              <p className="text-sm sm:text-base text-[#463f39] leading-relaxed">
                I&apos;m <span className="font-semibold text-[#2c2623]">Gajula Nuhita</span>, a Computer Science &amp;
                Engineering student at <span className="font-semibold text-[#2c2623]">JNTU Hyderabad</span>{' '}
                graduating in <span className="font-semibold text-[#1b4d3e]">2029</span>. I build full-stack web
                applications and machine learning projects, focusing on clean code and practical problem-solving.
              </p>

              <div className="space-y-2.5 pt-4 border-t border-[#2c2623]/10">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7c7268]">
                  Professional Interests
                </h3>
                <ul className="space-y-1.5 list-disc list-inside text-xs sm:text-sm text-[#2c2623]">
                  {INTERESTS.map((interest) => (
                    <li key={interest}>{interest}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#2c2623]/10">
              <span className="text-xs text-[#5c534b]">Hyderabad, India</span>
              <a
                href="/Gajula.Nuhita_Resume.pdf"
                download="Gajula.Nuhita_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1b4d3e] hover:bg-[#143a2e] text-[#f7f5ef] text-xs font-semibold transition-colors"
              >
                <Download size={14} />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Stacked Clipped Paper Sheet (Paperclip + Binder Clip) for CSE + Highlighted Experience Below */}
          <div className="lg:pl-10 gsap-reveal flex flex-col justify-between space-y-8">
            {/* Clipped Stacked Paper Document for B.Tech CSE */}
            <div className="relative mx-1 sm:mx-3 pt-2">
              {/* Angled Back Sheets peeking underneath */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#efeae0] border border-[#2c2623]/15 rounded-xl -rotate-2 shadow-sm"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#f9f6ef] border border-[#2c2623]/15 rounded-xl rotate-2 shadow-sm"
              />

              {/* Top-left Paperclip */}
              <div className="absolute -top-4 left-5 z-30 pointer-events-none">
                <PaperClip />
              </div>

              {/* Right-side Binder Clip */}
              <div className="hidden sm:block absolute -right-5 top-1/2 -translate-y-1/2 z-30 pointer-events-none">
                <BinderClip />
              </div>

              {/* Main Textured Ivory Document Sheet */}
              <div className="relative z-20 rounded-xl bg-[#ffffff] border border-[#2c2623]/18 p-6 sm:p-8 shadow-[0_14px_34px_rgba(44,38,35,0.1)] space-y-4">
                <div className="flex items-center justify-between gap-2 pl-8">
                  <span className="inline-block rounded-full border border-[#1b4d3e]/35 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1b4d3e]">
                    Education · Class of 2029
                  </span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#2c2623] leading-snug">
                    B.Tech in{' '}
                    <span className="relative inline-block px-1.5 py-0.5 bg-[#e6efe9] text-[#1b4d3e] border border-[#1b4d3e]/30">
                      <span aria-hidden="true" className="absolute -top-1 -left-1 w-1.5 h-1.5 rounded-full bg-[#1b4d3e]" />
                      <span aria-hidden="true" className="absolute -bottom-1 -right-1 w-1.5 h-1.5 rounded-full bg-[#1b4d3e]" />
                      Computer Science &amp; Engineering
                    </span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#463f39] mt-2">
                    Jawaharlal Nehru Technological University (JNTU), Hyderabad
                  </p>
                </div>

                <div className="pt-3 border-t border-[#2c2623]/10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7c7268] mb-2">
                    Relevant Coursework
                  </p>
                  <ul className="space-y-1 list-disc list-inside text-xs sm:text-sm text-[#463f39]">
                    {COURSEWORK.map((course) => (
                      <li key={course}>{course}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Lightly Highlighted Experience & Certifications right below the CSE Document */}
            <div className="border-l-4 border-[#1b4d3e] bg-[#e6efe9]/55 rounded-r-xl px-5 py-4 space-y-2.5">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1b4d3e]">
                Experience &amp; Certifications
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#2c2623]">
                {CREDENTIALS.map((cred) => (
                  <li key={cred.text} className="flex items-start gap-2">
                    <span className="text-[#1b4d3e] font-bold">•</span>
                    <span className={cred.featured ? 'font-semibold text-[#163e32]' : 'text-[#463f39]'}>
                      {cred.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Technical Skills (Enlarged Point-Wise Document List with Board Pins) */}
        <div className="pt-8 border-t border-[#2c2623]/12 gsap-reveal">
          <Skills embedded />
        </div>
      </div>
    </section>
  );
}
