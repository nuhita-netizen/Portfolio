import React from 'react';
import { ArrowRight, Download } from 'lucide-react';

  export default function Hero() {
    return (
      <section
        id="home"
        className="relative min-h-[88vh] flex items-center pt-24 pb-16 px-4 sm:px-6"
      >
        <div className="w-full max-w-5xl mx-auto gsap-hero">
          <p className="text-xs sm:text-sm font-medium text-[#5c534b] tracking-wide">
            CSE Student · JNTU Hyderabad · Class of 2029
          </p>

              <h1 className="mt-5 text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.04em] leading-[0.95] text-[#2c2623]">
                Gajula Nuhita<span className="text-[#1b4d3e]">.</span>
              </h1>

                <p className="mt-6 max-w-xl text-base sm:text-lg text-[#463f39] leading-relaxed">
                  I build web apps and machine learning projects, and I&apos;m looking for an internship.
                </p>

              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1b4d3e] hover:bg-[#143a2e] text-[#f7f5ef] text-sm font-semibold transition-colors"
                >
                  View Projects
                  <ArrowRight size={16} />
                </a>
                <a
                  href="/Gajula.Nuhita_Resume.pdf"
                  download="Gajula.Nuhita_Resume.pdf"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2c2623] border-b border-[#2c2623]/30 hover:border-[#1b4d3e] hover:text-[#1b4d3e] pb-0.5 transition-colors"
                >
                  <Download size={15} />
                  Download Resume
                </a>
              </div>

                <div className="mt-16 pt-6 border-t border-[#2c2623]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#5c534b]">
                  <a
                    href="https://github.com/nuhita-netizen"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1b4d3e] transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/gajula-nuhita-89653633a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1b4d3e] transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a href="mailto:nuhitag6@gmail.com" className="hover:text-[#1b4d3e] transition-colors">
                    nuhitag6@gmail.com
                  </a>
                  <span className="sm:ml-auto text-[#7c7268]">Hyderabad, India</span>
                </div>
              </div>
            </section>
            );
}
