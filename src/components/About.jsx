import React from 'react';
import { GraduationCap, Cpu, Code2, MapPin, Quote } from 'lucide-react';

export default function About() {
  const highlights = [
    { value: '5', label: 'Projects Shipped' },
    { value: '2028', label: 'Graduation Year' },
    { value: '4', label: 'Verified Credentials' },
  ];

  const facts = [
    { icon: <GraduationCap size={16} />, label: 'University', value: 'JNTU Hyderabad (B.Tech CSE)' },
    { icon: <Cpu size={16} />, label: 'Focus', value: 'Data Science, ML & Quantum Computing' },
    { icon: <Code2 size={16} />, label: 'GitHub', value: 'nuhita-netizen' },
    { icon: <MapPin size={16} />, label: 'Location', value: 'Hyderabad, India' },
  ];

  return (
    <section id="about" className="py-12 sm:py-16 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-start">
          {/* Left Rail */}
          <div className="lg:col-span-4 lg:pr-10 lg:border-r lg:border-[#2c2623]/12 space-y-6 gsap-reveal">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.26em] text-[#2c2623]">
                About Me
              </h2>
              <div className="w-7 h-[2px] bg-[#1b4d3e] mt-3" />
            </div>

            <p className="text-sm text-[#5c534b] leading-relaxed">
              Shipping statistical ML pipelines, FastAPI backends, WebSocket rooms, and live production React sites.
            </p>

            <ul className="space-y-3 pt-2 border-t border-[#2c2623]/10">
              {facts.map((fact) => (
                <li key={fact.label} className="flex items-start gap-3">
                  <span className="mt-0.5 text-[#1b4d3e] shrink-0">{fact.icon}</span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#7c7268]">{fact.label}</p>
                    <p className="text-xs sm:text-sm font-medium text-[#2c2623]">{fact.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Editorial Narrative + Impact Strip + Framed Quote */}
          <div className="lg:col-span-8 lg:pl-10 space-y-8 gsap-reveal">
            {/* Key metrics strip */}
            <div className="grid grid-cols-3 gap-6 pb-8 border-b border-[#2c2623]/12">
              {highlights.map((item) => (
                <div key={item.label}>
                  <p className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1b4d3e]">
                    {item.value}
                  </p>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#6b6259] mt-1.5">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#463f39] leading-relaxed">
              <p>
                I am a Computer Science &amp; Engineering undergraduate at{' '}
                <span className="font-semibold text-[#2c2623]">JNTU Hyderabad (Graduation: 2028)</span> focusing on
                Data Science, Machine Learning, and Quantum Computing.
              </p>
              <p>
                My engineering approach pairs statistical rigor—end-to-end data cleaning, parametric hypothesis
                testing, and comparative regression benchmarking—with practical full-stack execution across
                React, FastAPI, and real-time architectures.
              </p>
            </div>

            {/* Framed editorial quote box */}
            <div className="border border-[#2c2623]/15 bg-white p-5 sm:p-6 flex items-start gap-4 shadow-xs">
              <Quote size={24} className="text-[#1b4d3e] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm sm:text-base text-[#2c2623] italic leading-relaxed">
                  &ldquo;Exploring Data, Intelligent Technologies &amp; Quantum Computing.&rdquo;
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#7c7268] mt-2.5">
                  Gajula Nuhita · Class of 2028
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
