import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ArrowLeft } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import { EducationSection, CertificationsSection } from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

const VALID_PAGES = ['home', 'about', 'projects', 'skills', 'education', 'certs', 'contact'];

const FOLDER_FILES = [
  { id: 'about', label: 'About Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'certs', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

function getInitialPage() {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace('#', '').toLowerCase();
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

function App() {
  const rootRef = useRef(null);
  const [activePage, setActivePage] = useState(getInitialPage);
  const [initialProjectIdx, setInitialProjectIdx] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const navigate = useCallback((pageId, projectIdx = null) => {
    const next = VALID_PAGES.includes(pageId) ? pageId : 'home';
    setInitialProjectIdx(projectIdx);
    setActivePage(next);
    if (typeof window !== 'undefined') {
      const targetHash = next === 'home' ? '#home' : `#${next}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getInitialPage());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.gsap-hero, .gsap-reveal', {
          opacity: 0,
          y: 18,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [activePage]);

  return (
    <div ref={rootRef} className="min-h-screen editorial-grid-bg text-[#2c2623] flex flex-col">
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' ? (
          <Hero
            onOpenSection={navigate}
            onOpenProject={(idx) => navigate('projects', idx)}
            onOpenResume={() => setResumeOpen(true)}
          />
        ) : (
          <div className="pt-24">
            {/* Folder Return Bar + Quick File Switcher */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-4">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2c2623]/12 pb-4">
                <button
                  type="button"
                  onClick={() => navigate('home')}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#5c534b] hover:text-[#1b4d3e] transition-colors cursor-pointer"
                >
                  <ArrowLeft size={15} />
                  <span>Back to Folder</span>
                </button>

                <div className="flex flex-wrap items-center gap-1.5">
                  {FOLDER_FILES.map((file) => {
                    const current = activePage === file.id;
                    return (
                      <button
                        key={file.id}
                        type="button"
                        onClick={() => navigate(file.id)}
                        className={`px-3 py-1 rounded text-[11px] font-medium tracking-wide transition-colors cursor-pointer ${
                          current
                            ? 'nav-box-active'
                            : 'text-[#5c534b] hover:text-[#1b4d3e] hover:bg-white'
                        }`}
                      >
                        {file.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {activePage === 'about' && <About />}
            {activePage === 'projects' && (
              <Projects
                initialProjectIdx={initialProjectIdx}
                onClearInitialProject={() => setInitialProjectIdx(null)}
              />
            )}
            {activePage === 'skills' && <Skills />}
            {activePage === 'education' && <EducationSection />}
            {activePage === 'certs' && (
              <CertificationsSection onOpenResume={() => setResumeOpen(true)} />
            )}
            {activePage === 'contact' && <Contact />}
          </div>
        )}
      </main>

      {activePage !== 'home' && <Footer />}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
