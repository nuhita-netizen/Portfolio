import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

const NAV_ITEMS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [activeHref, setActiveHref] = useState('#home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      if (window.scrollY < 160) {
        setActiveHref('#home');
        return;
      }

      for (const item of NAV_ITEMS) {
        const el = document.querySelector(item.href);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 120) {
            setActiveHref(item.href);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? 'bg-[#f6f4ef]/90 backdrop-blur-md border-b border-[#2c2623]/10 py-2'
          : 'bg-transparent py-3'
        }`}
    >
        <div className="w-full max-w-7xl mx-auto pl-3 pr-4 md:pl-4 md:pr-6 flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-3">
          <a
            href="#home"
            onClick={() => setActiveHref('#home')}
            className="justify-self-start text-xs sm:text-sm font-semibold tracking-[0.03em] uppercase text-[#2c2623] whitespace-nowrap shrink-0"
          >
            Gajula Nuhita
          </a>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center justify-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveHref(item.href)}
                  className={`px-1 py-1 text-sm tracking-wide border-b-2 transition-colors duration-200 whitespace-nowrap ${isActive
                      ? 'border-[#1b4d3e] text-[#1b4d3e] font-semibold'
                      : 'border-transparent text-[#5c534b] hover:text-[#1b4d3e] font-medium'
                    }`}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center justify-end">
            <a
              href="/Gajula_Nuhita_Resume.pdf"
              download="Gajula_Nuhita_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-1 py-1 text-sm font-semibold text-[#1b4d3e] hover:text-[#0f2f25] bg-transparent border-0 outline-none focus:outline-none focus-visible:underline transition-colors whitespace-nowrap"
            >
              <Download size={14} />
              <span>Resume</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-md border border-[#2c2623]/15 bg-white text-[#2c2623] hover:text-[#1b4d3e] cursor-pointer"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden mt-2 mx-4 rounded-xl bg-white border border-[#2c2623]/12 shadow-xl overflow-hidden">
            <div className="p-2 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveHref(item.href);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`block px-3 py-1.5 text-sm transition-colors ${isActive
                        ? 'text-[#1b4d3e] font-semibold underline decoration-2 underline-offset-4'
                        : 'text-[#5c534b] hover:text-[#1b4d3e] hover:bg-[#f3efe6] rounded-lg'
                      }`}
                  >
                    {item.name}
                  </a>
                );
              })}
              <a
                href="/Gajula_Nuhita_Resume.pdf"
                download="Gajula_Nuhita_Resume.pdf"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-left flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium text-[#1b4d3e] hover:bg-[#f3efe6]"
              >
                <Download size={14} />
                <span>Resume</span>
              </a>
            </div>
          </div>
        )}
    </header>
  );
}
