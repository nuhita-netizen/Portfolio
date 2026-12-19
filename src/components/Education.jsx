import React from 'react';
import { Award, Download, Eye } from 'lucide-react';

const COURSES = [
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Operating Systems',
  'Statistical Methods',
  'Discrete Mathematics',
];

const EXPERIENCES = [
  {
    index: '01',
    title: 'Data Analytics Intern',
    org: 'YUVA Internship',
    summary:
      'Delivered a 5-week statistical inference capstone analyzing multi-year determinants of global well-being with automated cleaning pipelines, two-sample t-tests, and 5 regression models.',
  },
  {
    index: '02',
    title: 'Full-Stack & Predictive Ops Engineer — BrewSpare',
    org: 'TCS Hackathon',
    summary:
      'Built a local-first brewery maintenance and spare-parts planning application connecting equipment condition risk, part demand forecasting, and inventory scenarios using Next.js, FastAPI, and TypeScript.',
  },
  {
    index: '03',
    title: 'Project Leader — GrindRoom',
    org: 'Feb 2026 – June 2026',
    summary:
      'Led development of a real-time collaborative focus platform with synchronized Pomodoro timers over WebSockets and multi-room state synchronization.',
  },
  {
    index: '04',
    title: 'Software Engineering & Data Telemetry',
    org: 'Forage Experience',
    summary:
      'Completed simulated client-server telemetry validation, data aggregation, and visualization workflows.',
  },
];

const CERTIFICATIONS = [
  {
    index: '01',
    org: 'Skill India Digital · NASSCOM',
    title: 'NASSCOM Certified: AI & Data Analytics',
    summary:
      'Validation across exploratory data analysis, data cleaning pipelines, statistical hypothesis testing, and machine learning workflows.',
    featured: true,
  },
  {
    index: '02',
    org: 'Coursera Specialization',
    title: 'C for Beginners & Programming Foundations',
    summary: 'Core programming paradigms, memory management, data structures, and algorithmic execution.',
    featured: false,
  },
  {
    index: '03',
    org: 'Industry Internship',
    title: 'YUVA Data Analytics Capstone',
    summary: 'End-to-end data lifecycle, multi-year statistical cross-tabulation, and hypothesis testing.',
    featured: false,
  },
  {
    index: '04',
    org: 'Practical Simulation',
    title: 'Forage Virtual Internship',
    summary: 'Software engineering workflows, API integration, and telemetry validation.',
    featured: false,
  },
];

export function EducationSection() {
  return (
    <section id="education" className="py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-start">
          {/* Left Column: Formal Education */}
          <div className="lg:col-span-5 lg:pr-10 lg:border-r lg:border-[#2c2623]/12 space-y-6 gsap-reveal">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.26em] text-[#2c2623]">
                Education &amp; Experience
              </h2>
              <div className="w-7 h-[2px] bg-[#1b4d3e] mt-3" />
            </div>

            <div className="space-y-2 pt-2">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#7c7268]">Formal Education</p>
              <h3 className="text-xl font-bold text-[#2c2623]">Bachelor of Technology</h3>
              <p className="text-sm font-semibold text-[#1b4d3e]">Computer Science &amp; Engineering</p>
              <p className="text-sm text-[#5c534b]">
                Jawaharlal Nehru Technological University (JNTU), Hyderabad
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#2c2623]/12">
              <div>
                <p className="text-2xl font-bold text-[#1b4d3e]">2029</p>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#6b6259] mt-1">Graduation Year</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#1b4d3e]">4</p>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#6b6259] mt-1">
                  Internships &amp; Roles
                </p>
              </div>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#6b6259] mb-3">Relevant Coursework</p>
              <div className="flex flex-wrap gap-2">
                {COURSES.map((course) => (
                  <span
                    key={course}
                    className="px-2.5 py-1 rounded border border-[#2c2623]/12 bg-white text-xs text-[#2c2623]"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Experience Ledger */}
          <div className="lg:col-span-7 lg:pl-10 gsap-reveal">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7c7268] mb-6">
              Internships &amp; Leadership
            </p>

            <div className="divide-y divide-[#2c2623]/12">
              {EXPERIENCES.map((exp) => (
                <div key={exp.index} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-semibold text-[#1b4d3e] tabular-nums">{exp.index}</span>
                      <h3 className="text-sm sm:text-base font-bold text-[#2c2623]">{exp.title}</h3>
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#6b6259]">{exp.org}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5c534b] leading-relaxed pl-6">{exp.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CertificationsSection({ onOpenResume }) {
  return (
    <section id="certs" className="py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div>
          <div className="pb-8 border-b border-[#2c2623]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 gsap-reveal">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.26em] text-[#2c2623]">
                Certifications &amp; Achievements
              </h2>
              <div className="w-7 h-[2px] bg-[#1b4d3e] mt-3" />
              <p className="text-sm text-[#5c534b] mt-4 max-w-xl">
                Industry-verified credentials in Data Science, Analytics, and Computer Science foundations.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#5c534b]">
              <Award size={15} className="text-[#1b4d3e]" />
              4 Verified Credentials
            </span>
          </div>

          <div className="divide-y divide-[#2c2623]/12">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.index}
                className="gsap-reveal py-7 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex items-start gap-5 max-w-2xl">
                  <span className="text-xl font-light text-[#8f857b] tabular-nums leading-none pt-0.5">
                    {cert.index}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.08em] text-[#2c2623]">
                        {cert.title}
                      </h3>
                      {cert.featured && (
                        <span className="px-2 py-0.5 rounded bg-[#e6efe9] border border-[#1b4d3e]/30 text-[#1b4d3e] text-[10px] font-semibold uppercase tracking-widest">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#7c7268] mt-1 uppercase tracking-[0.14em]">{cert.org}</p>
                    <p className="text-xs sm:text-sm text-[#5c534b] mt-2 leading-relaxed">{cert.summary}</p>
                  </div>
                </div>

                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1b4d3e] shrink-0 pl-9 md:pl-0">
                  Verified ✓
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Resume CTA Banner */}
        <div className="gsap-reveal border border-[#2c2623]/15 bg-white p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-xs">
          <div className="space-y-2 max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#1b4d3e] font-semibold">
              Curriculum Vitae · Class of 2029
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2c2623] tracking-tight">
              Academic &amp; Engineering Resume
            </h2>
            <p className="text-sm text-[#5c534b] leading-relaxed">
              Complete summary of JNTU Hyderabad coursework, NASSCOM accreditation, statistical capstone, and
              full-stack projects.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1b4d3e] hover:bg-[#143a2e] text-[#f7f5ef] text-xs uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
            >
              <Eye size={15} />
              View Resume
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#2c2623]/20 hover:border-[#1b4d3e] text-[#2c2623] hover:text-[#1b4d3e] text-xs uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
            >
              <Download size={15} />
              Print PDF
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Education({ onOpenResume }) {
  return (
    <>
      <EducationSection />
      <CertificationsSection onOpenResume={onOpenResume} />
    </>
  );
}
