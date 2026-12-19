import React, { useState } from 'react';
import { Mail, Briefcase, Code2, MapPin, ArrowRight, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const contactMethods = [
    {
      icon: <Mail size={16} />,
      label: 'EMAIL',
      value: 'nuhitag6@gmail.com',
      href: 'mailto:nuhitag6@gmail.com',
    },
    {
      icon: <Briefcase size={16} />,
      label: 'LINKEDIN',
      value: 'linkedin.com/in/gajula-nuhita-89653633a',
      href: 'https://www.linkedin.com/in/gajula-nuhita-89653633a/',
    },
    {
      icon: <Code2 size={16} />,
      label: 'GITHUB',
      value: 'github.com/nuhita-netizen',
      href: 'https://github.com/nuhita-netizen',
    },
    {
      icon: <MapPin size={16} />,
      label: 'LOCATION',
      value: 'Hyderabad, Telangana, India',
      href: null,
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:nuhitag6@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 border-t border-[#2c2623]/12 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-stretch gsap-reveal">
          {/* Left Column */}
          <div className="lg:col-span-4 lg:pr-8 lg:border-r lg:border-[#2c2623]/12 flex flex-col justify-between space-y-6">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.26em] text-[#2c2623]">
                Contact
              </h2>
              <div className="w-7 h-[2px] bg-[#1b4d3e] mt-3" />
            </div>
            <p className="text-sm text-[#5c534b] leading-relaxed">
              Open to software engineering and machine learning internships, technical collaborations, and entry-level developer opportunities.
            </p>
          </div>

          {/* Middle Contact Links */}
          <div className="lg:col-span-4 lg:px-8 space-y-4">
            {contactMethods.map((method) => {
              const inner = (
                <div className="flex items-start gap-3.5 group">
                  <span className="p-2 rounded border border-[#2c2623]/15 bg-white text-[#1b4d3e] shrink-0 group-hover:border-[#1b4d3e] transition-colors">
                    {method.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-[#7c7268]">
                      {method.label}
                    </p>
                    <p className="text-xs sm:text-sm text-[#2c2623] group-hover:text-[#1b4d3e] truncate mt-0.5">
                      {method.value}
                    </p>
                  </div>
                </div>
              );

              if (!method.href) return <div key={method.label}>{inner}</div>;
              return (
                <a
                  key={method.label}
                  href={method.href}
                  target={method.label === 'EMAIL' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="block"
                >
                  {inner}
                </a>
              );
            })}
          </div>

          {/* Right Framed Action Box */}
          <div className="lg:col-span-4 lg:pl-8 flex flex-col">
            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="w-full h-full min-h-[168px] border border-[#1b4d3e]/40 bg-white hover:bg-[#f3efe6] p-6 flex flex-col justify-between text-left transition-colors cursor-pointer"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2c2623] leading-relaxed max-w-[200px]">
                Internships, collaborations &amp; career inquiries
              </span>
              <div className="flex items-center justify-between pt-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1b4d3e]">
                  {showForm ? 'Hide message form' : 'Write a message'}
                </span>
                <ArrowRight size={16} className="text-[#1b4d3e]" />
              </div>
            </button>
          </div>
        </div>

        {showForm && (
          <div className="mt-8 matte-panel rounded-2xl p-6 sm:p-8">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#5c534b] mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2 rounded-md border border-[#2c2623]/15 bg-[#faf8f3] text-[#2c2623] placeholder-[#a89f94] text-sm focus:ring-1 focus:ring-[#1b4d3e] outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#5c534b] mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2 rounded-md border border-[#2c2623]/15 bg-[#faf8f3] text-[#2c2623] placeholder-[#a89f94] text-sm focus:ring-1 focus:ring-[#1b4d3e] outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-[#5c534b] mb-1.5">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Internship or Collaboration Inquiry"
                    className="w-full px-3.5 py-2 rounded-md border border-[#2c2623]/15 bg-[#faf8f3] text-[#2c2623] placeholder-[#a89f94] text-sm focus:ring-1 focus:ring-[#1b4d3e] outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#5c534b] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details about the role or collaboration..."
                  className="w-full px-3.5 py-2 rounded-md border border-[#2c2623]/15 bg-[#faf8f3] text-[#2c2623] placeholder-[#a89f94] text-sm focus:ring-1 focus:ring-[#1b4d3e] outline-none resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-md bg-[#1b4d3e] hover:bg-[#143a2e] text-[#f7f5ef] font-semibold text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  Send Message
                  <Send size={14} />
                </button>
                {submitted && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1b4d3e]">
                    <CheckCircle2 size={15} />
                    Opening email client to nuhitag6@gmail.com
                  </span>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
