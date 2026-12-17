import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar({ activePage, onNavigate, onOpenResume }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#f6f4ef]/90 backdrop-blur-md border-b border-[#2c2623]/10 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between md:justify-center relative">
        {/* Mobile Brand */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="md:hidden text-xs font-semibold tracking-[0.2em] uppercase text-[#2c2623] whitespace-nowrap cursor-pointer"
        >
          Gajula Nuhita
        </button>

        {/* Clean Centered Bar */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`text-sm tracking-wide transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'nav-box-active rounded-md px-4 py-1.5 font-medium'
                    : 'px-2 py-1.5 text-[#5c534b] hover:text-[#1b4d3e] font-medium'
                }`}
              >
                {item.name}
              </button>
            );
          })}
          <button
            type="button"
            onClick={onOpenResume}
            className="px-2 py-1.5 text-sm tracking-wide text-[#5c534b] hover:text-[#1b4d3e] font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            Resume
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-md border border-[#2c2623]/15 bg-white text-[#2c2623] hover:text-[#1b4d3e] cursor-pointer"
        >
          {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-2 mx-4 rounded-xl bg-white border border-[#2c2623]/12 shadow-xl overflow-hidden">
          <div className="p-2 space-y-1">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                    isActive
                      ? 'nav-box-active font-medium'
                      : 'text-[#5c534b] hover:text-[#1b4d3e] hover:bg-[#f3efe6]'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full text-left px-3.5 py-2 rounded-lg text-sm text-[#5c534b] hover:text-[#1b4d3e] hover:bg-[#f3efe6] cursor-pointer"
            >
              Resume
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
