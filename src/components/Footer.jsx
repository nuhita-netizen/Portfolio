import React from 'react';

export default function Footer() {
  return (
    <footer className="py-10 border-t border-[#2c2623]/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs tracking-wide text-[#7c7268]">
        <div>
          GAJULA NUHITA · COMPUTER SCIENCE &amp; ENGINEERING, JNTU HYDERABAD (CLASS OF 2028)
        </div>
        <div className="flex items-center gap-5 font-medium text-[#5c534b]">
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
          <a
            href="mailto:nuhitag6@gmail.com"
            className="hover:text-[#1b4d3e] transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
