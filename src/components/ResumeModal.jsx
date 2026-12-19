import React, { useEffect } from 'react';
import { X, Download } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 bg-[#2c2623]/45 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl matte-panel p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#2c2623]/12 pb-4">
          <div>
            <h2 id="resume-modal-title" className="text-2xl font-bold text-[#2c2623]">
              Gajula Nuhita
            </h2>
            <p className="text-sm text-[#1b4d3e] font-semibold mt-0.5">
              B.Tech CSE · JNTU Hyderabad · Class of 2029
            </p>
            <p className="text-xs text-[#7c7268] mt-1">
              nuhitag6@gmail.com · github.com/nuhita-netizen · linkedin.com/in/gajula-nuhita-89653633a
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Resume Modal"
            className="p-2 rounded-lg text-[#5c534b] hover:text-[#2c2623] hover:bg-[#f3efe6] transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-5 text-sm text-[#463f39]">
          <div>
            <h3 className="font-semibold text-[#7c7268] uppercase tracking-wider text-xs mb-2">
              Education
            </h3>
            <p className="font-semibold text-[#2c2623]">
              Jawaharlal Nehru Technological University (JNTU), Hyderabad
            </p>
            <p className="text-[#5c534b]">B.Tech in Computer Science &amp; Engineering (Graduation Year: 2029)</p>
          </div>

          <div>
            <h3 className="font-semibold text-[#7c7268] uppercase tracking-wider text-xs mb-2">
              Key Projects
            </h3>
            <ul className="space-y-2 list-disc list-inside text-[#463f39]">
              <li>
                <span className="font-semibold text-[#2c2623]">World Happiness Report Capstone:</span> Two-sample
                t-test (t = 16.84, p &lt; 0.0001) and regression benchmarking (R² = 0.824, RMSE = 0.38).
              </li>
              <li>
                <span className="font-semibold text-[#2c2623]">BrewSpare (TCS Hackathon):</span> Predictive
                maintenance and spare-parts inventory planning with Next.js, FastAPI, and TypeScript.
              </li>
              <li>
                <span className="font-semibold text-[#2c2623]">VIC Overseas Education:</span> Responsive React, Vite,
                and Tailwind CSS web platform deployed on Vercel.
              </li>
              <li>
                <span className="font-semibold text-[#2c2623]">GrindRoom &amp; BenefitBuddy:</span> Real-time
                WebSocket focus rooms and XGBoost + Gemini API welfare scheme matcher.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#7c7268] uppercase tracking-wider text-xs mb-2">
              Certifications
            </h3>
            <ul className="space-y-1 list-disc list-inside text-[#463f39]">
              <li>NASSCOM Certified: AI &amp; Data Analytics (Skill India Digital Hub)</li>
              <li>Coursera Specialization: C for Beginners &amp; Programming Foundations</li>
              <li>YUVA Data Analytics Internship &amp; Forage Virtual Experience</li>
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-[#2c2623]/12 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[#2c2623]/15 text-[#463f39] text-sm font-medium hover:bg-[#f3efe6] cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1b4d3e] hover:bg-[#143a2e] text-[#f7f5ef] text-sm font-semibold cursor-pointer"
          >
            <Download size={16} />
            Print / Save PDF
          </button>
        </div>
      </div>
    </div>
  );
}
