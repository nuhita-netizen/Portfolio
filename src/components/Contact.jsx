import React, { useState, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, ArrowRight, Send, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';

export default function Contact() {
  const [showForm, setShowForm] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    linkedin: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [showForm, status]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('nuhitag6@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedEmail = formData.email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const blockedDomains = ['example.com', 'test.com', 'mailinator.com'];
    const emailDomain = trimmedEmail.split('@')[1]?.toLowerCase() || '';

    if (!emailPattern.test(trimmedEmail) || blockedDomains.includes(emailDomain)) {
      setStatus('error');
      setStatusMessage('Please enter an active email ID (e.g. yourname@gmail.com).');
      return;
    }

    setStatus('sending');
    setStatusMessage('');

    try {
      const response = await fetch('https://formspree.io/f/xlgqrowo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: trimmedEmail,
          linkedin: formData.linkedin.trim() || 'Not provided',
          subject: formData.subject,
          message: formData.message,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        setStatus('sent');
        setStatusMessage('Message sent to nuhitag6@gmail.com.');
        setFormData({ name: '', email: '', linkedin: '', subject: '', message: '' });
      } else {
        const msg =
          Array.isArray(data?.errors) && data.errors.length > 0
            ? data.errors.map((err) => err.message).join(', ')
            : 'Could not deliver message automatically.';
        setStatus('error');
        setStatusMessage(msg);
      }
    } catch {
      setStatus('error');
      setStatusMessage('Network request was blocked or offline.');
    }
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&to=nuhitag6@gmail.com&su=${encodeURIComponent(
    formData.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nLinkedIn: ${formData.linkedin || 'Not provided'}\n\n${formData.message}`
  )}`;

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

          {/* Middle Contact Links: Email Icon + Email ID, LinkedIn Icon, GitHub Icon */}
          <div className="lg:col-span-4 lg:px-8 flex flex-col justify-center space-y-5">
            <div className="flex items-center gap-2">
              <a
                href="mailto:nuhitag6@gmail.com"
                className="inline-flex items-center gap-3 text-sm font-medium text-[#2c2623] hover:text-[#1b4d3e] transition-colors group"
              >
                <span className="p-2.5 rounded border border-[#2c2623]/15 bg-white text-[#1b4d3e] shrink-0 group-hover:border-[#1b4d3e] transition-colors">
                  <Mail size={16} />
                </span>
                <span>nuhitag6@gmail.com</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                title="Copy email"
                className="p-1.5 rounded text-[#5c534b] hover:text-[#1b4d3e] hover:bg-[#e6efe9]/60 transition-colors cursor-pointer"
              >
                {copied ? <Check size={14} className="text-[#1b4d3e]" /> : <Copy size={14} />}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/gajula-nuhita-89653633a/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
                className="p-2.5 rounded border border-[#2c2623]/15 bg-white text-[#1b4d3e] hover:border-[#1b4d3e] hover:bg-[#e6efe9] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

              <a
                href="https://github.com/nuhita-netizen"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub"
                className="p-2.5 rounded border border-[#2c2623]/15 bg-white text-[#1b4d3e] hover:border-[#1b4d3e] hover:bg-[#e6efe9] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Framed Action Box */}
          <div className="lg:col-span-4 lg:pl-8 flex flex-col">
            <button
              type="button"
              aria-expanded={showForm}
              onClick={() => setShowForm((v) => !v)}
              className="w-full h-full min-h-[156px] border border-[#1b4d3e]/40 bg-white hover:bg-[#f3efe6] p-6 flex flex-col justify-between text-left transition-colors cursor-pointer"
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    Professional Email ID (e.g. @gmail.com)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="yourname@gmail.com"
                    className="w-full px-3.5 py-2 rounded-md border border-[#2c2623]/15 bg-[#faf8f3] text-[#2c2623] placeholder-[#a89f94] text-sm focus:ring-1 focus:ring-[#1b4d3e] outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-linkedin" className="block text-xs font-medium text-[#5c534b] mb-1.5">
                    LinkedIn ID (so I can connect)
                  </label>
                  <input
                    id="contact-linkedin"
                    type="text"
                    value={formData.linkedin}
                    onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                    placeholder="linkedin.com/in/your-id"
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
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-md bg-[#1b4d3e] hover:bg-[#143a2e] disabled:opacity-60 text-[#f7f5ef] font-semibold text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                  <Send size={14} />
                </button>

                {status === 'sent' && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1b4d3e]">
                    <CheckCircle2 size={15} />
                    {statusMessage}
                  </span>
                )}

                {status === 'error' && (
                  <span className="inline-flex flex-wrap items-center gap-2 text-xs font-medium text-red-700">
                    <AlertCircle size={15} />
                    <span>{statusMessage}</span>
                    <a
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold text-[#1b4d3e]"
                    >
                      Send via Gmail
                    </a>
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
