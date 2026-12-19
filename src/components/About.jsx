import React from 'react';
import { GraduationCap, Award, Cpu, Code2, MapPin, Download } from 'lucide-react';
import Skills from './Skills';

const COURSEWORK = [
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Operating Systems',
  'Statistical Methods',
  'Discrete Mathematics',
];

const CREDENTIALS = [
  {
    title: 'NASSCOM Certified: AI & Data Analytics',
    org: 'Skill India Digital Hub',
  },
  {
    title: 'YUVA Data Analytics Internship',
    org: '5-Week Statistical Capstone',
  },
  {
    title: 'Forage Virtual Experience',
    org: 'Software Engineering Workflows',
  },
  {
    title: 'Coursera Specialization',
    org: 'C for Beginners & Programming Foundations',
  },
];

const INTERESTS = [
  'Full-Stack Web Development (React, Next.js, FastAPI)',
  'Applied Machine Learning & Statistical Analysis',
  'Quantum Computing Foundations (Qiskit, IQM)',
];

export default function About() {
  return (
    <section id="about" className="py-20 border-t border-[#2c2623]/12 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Two-Column Hybrid Overview: Bio + Interests | Education + Credentials */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-start">
          {/* Left Rail: Concise Profile & Professional Interests */}
          <div className="lg:col-span-5 lg:pr-10 lg:border-r lg:border-[#2c2623]/12 space-y-6 gsap-reveal">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.26em] text-[#2c2623]">
                About Me
              </h2>
              <div className="w-7 h-[2px] bg-[#1b4d3e] mt-3" />
            </div>

            <p className="text-sm sm:text-base text-[#463f39] leading-relaxed">
              I&apos;m <span className="font-semibold text-[#2c2623]">Gajula Nuhita</span>, a Computer Science &amp;
              Engineering student at <span className="font-semibold text-[#2c2623]">JNTU Hyderabad</span>{' '}
              graduating in <span className="font-semibold text-[#1b4d3e]">2028</span>. I build full-stack web
              applications and machine learning projects, focusing on clean code and practical problem-solving.
            </p>

            {/* Professional Interests */}
            <div className="space-y-2.5 pt-2 border-t border-[#2c2623]/10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7c7268]">
                Professional Interests
              </p>
              <ul className="space-y-2">
                {INTERESTS.map((interest) => (
                  <li key={interest} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2c2623]">
                    <Cpu size={14} className="text-[#1b4d3e] mt-0.5 shrink-0" />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#2c2623]/10 text-xs text-[#5c534b]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-[#1b4d3e]" />
                Hyderabad, India
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Code2 size={14} className="text-[#1b4d3e]" />
                nuhita-netizen
              </span>
            </div>
          </div>

          {/* Right Column: Education, Coursework & Verified Experience */}
          <div className="lg:col-span-7 lg:pl-10 space-y-6 gsap-reveal">
            {/* Education Card */}
            <div className="matte-panel rounded-xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="p-2 rounded-lg bg-[#e6efe9] text-[#1b4d3e] shrink-0">
                    <GraduationCap size={18} />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#2c2623]">
                      B.Tech in Computer Science &amp; Engineering
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5c534b] mt-0.5">
                      Jawaharlal Nehru Technological University (JNTU), Hyderabad
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded bg-[#f3efe6] border border-[#2c2623]/12 text-xs font-semibold text-[#1b4d3e]">
                  Graduation: 2028
                </span>
              </div>

              <div className="pt-3 border-t border-[#2c2623]/10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7c7268] mb-2">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {COURSEWORK.map((course) => (
                    <span
                      key={course}
                      className="px-2.5 py-1 rounded border border-[#2c2623]/12 bg-[#faf8f3] text-xs text-[#2c2623]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Experience & Certifications Compact Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CREDENTIALS.map((cred) => (
                <div key={cred.title} className="matte-subpanel rounded-xl p-4 flex items-start gap-3">
                  <Award size={16} className="text-[#1b4d3e] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#2c2623]">{cred.title}</p>
                    <p className="text-[11px] text-[#5c534b] mt-0.5">{cred.org}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p className="text-xs text-[#5c534b]">
                Full academic summary and project overview available as a downloadable PDF resume.
              </p>
              <a
                href="/Gajula_Nuhita_Resume.pdf"
                download="Gajula_Nuhita_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1b4d3e] hover:bg-[#143a2e] text-[#f7f5ef] text-xs font-semibold transition-colors"
              >
                <Download size={14} />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>

        {/* Consolidated Technical Skills inside About */}
        <div className="pt-8 border-t border-[#2c2623]/12 gsap-reveal">
          <Skills embedded />
        </div>
      </div>
    </section>
  );
}
