import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const rootRef = useRef(null);
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.gsap-hero', {
          opacity: 0,
          y: 20,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        gsap.utils.toArray('.gsap-reveal').forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                end: 'bottom 2%',
                toggleActions: 'play reverse play reverse',
              },
            }
          );
        });
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen editorial-grid-bg text-[#2c2623] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero onSelectProject={(idx) => setSelectedProjectIdx(idx)} />
        <About />
        <Projects
          externalSelectedIdx={selectedProjectIdx}
          onClearExternalSelection={() => setSelectedProjectIdx(null)}
        />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
