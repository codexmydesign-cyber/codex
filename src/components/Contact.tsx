import React, { useState } from 'react';
import { STUDIO_INFO, FAQS } from '../data/portfolioData';
import { Mail, Copy, Check, Send, ArrowUpRight, Sparkles, ChevronDown, MessageSquare } from 'lucide-react';

interface ContactProps {
  initialService?: string;
}

export const Contact: React.FC<ContactProps> = ({ initialService }) => {
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  
  // Quick Inquiry Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    brandUrl: '',
    service: initialService || 'Shopify Development',
    budget: '$500 - $1,000',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(STUDIO_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.name) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-t border-[#1C1C1C]">
      {/* Big Closing Header */}
      <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full emerald-badge text-xs font-mono uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 text-[#E5C158]" />
          <span>Let's Craft Something Extraordinary</span>
        </div>

        <h2 className="font-serif-custom text-4xl sm:text-6xl md:text-7xl text-[#FAF8F5] leading-tight">
          Ready to elevate your store into a luxury flagship?
        </h2>

        <p className="text-base sm:text-lg text-[#B0B0A8] font-sans-custom max-w-xl mx-auto">
          We accept a limited number of high-craft Shopify builds each quarter to ensure uncompromising quality.
        </p>

        {/* Big Email Card */}
        <div className="inline-flex flex-wrap items-center justify-center gap-4 p-3 rounded-full bg-[#121212] border border-[#222]">
          <a
            href={`mailto:${STUDIO_INFO.email}`}
            className="flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-mono text-[#E5C158] hover:underline"
          >
            <Mail className="w-4 h-4 text-[#10B981]" />
            <span>{STUDIO_INFO.email}</span>
          </a>

          <button
            onClick={handleCopyEmail}
            className="px-5 py-2.5 rounded-full bg-[#0F3D2E] hover:bg-[#1B4D3E] text-[#EAE8E3] text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#10B981]" />
                <span>Email Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Grid: Left Inquiry Form / Right FAQs & Socials */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Form Column */}
        <div className="lg:col-span-7 bg-[#121212] border border-[#222] rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#C5A059] uppercase tracking-wider mb-2">
            <MessageSquare className="w-4 h-4 text-[#10B981]" />
            <span>Direct Studio Inquiry</span>
          </div>
          <h3 className="font-serif-custom text-2xl sm:text-3xl text-[#FAF8F5] mb-6">
            Send A Project Brief
          </h3>

          {submitted ? (
            <div className="p-8 rounded-2xl bg-[#0F3D2E]/40 border border-[#1B4D3E] text-center space-y-4 my-8">
              <div className="w-12 h-12 rounded-full bg-[#10B981] text-black flex items-center justify-center mx-auto font-bold">
                ✓
              </div>
              <h4 className="font-serif-custom text-2xl text-[#FAF8F5]">Brief Received</h4>
              <p className="text-xs text-[#CCCCCC] max-w-md mx-auto">
                Thank you for reaching out to CODEX DESIGNER. We review all incoming briefs within 24 hours and will reply to <span className="text-[#C5A059] font-mono">{formData.email}</span> with next steps.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2 rounded-full bg-[#1A1A1A] text-xs font-mono text-[#A0A0A0] hover:text-[#FFF]"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitForm} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-mono text-[#A0A0A0] block mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Élodie Laurent"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0A0A] border border-[#222] text-xs text-[#EAE8E3] focus:border-[#0F3D2E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-[#A0A0A0] block mb-2">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. elodie@auroraskin.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0A0A] border border-[#222] text-xs text-[#EAE8E3] focus:border-[#0F3D2E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-mono text-[#A0A0A0] block mb-2">
                    Brand / Store Website URL
                  </label>
                  <input
                    type="text"
                    value={formData.brandUrl}
                    onChange={e => setFormData({ ...formData, brandUrl: e.target.value })}
                    placeholder="e.g. auroraskin.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0A0A] border border-[#222] text-xs text-[#EAE8E3] focus:border-[#0F3D2E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-[#A0A0A0] block mb-2">
                    Service Interest
                  </label>
                  <select
                    value={formData.service}
                    onChange={e => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0A0A] border border-[#222] text-xs text-[#EAE8E3] focus:border-[#0F3D2E] focus:outline-none"
                  >
                    <option>Shopify Development</option>
                    <option>Brand Identity & Packaging</option>
                    <option>Shopify Store Redesign</option>
                    <option>E-Commerce Copywriting</option>
                    <option>Full Retainer / All Services</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-[#A0A0A0] block mb-2">
                  Target Budget Range
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['$250 - $500', '$500 - $1,000', '$1,000 - $1,500', '$2,000 - $4,500+'].map(b => (
                    <button
                      type="button"
                      key={b}
                      onClick={() => setFormData({ ...formData, budget: b })}
                      className={`py-2 rounded-lg border text-[11px] font-mono transition-all ${
                        formData.budget === b
                          ? 'bg-[#0F3D2E] border-[#25604B] text-[#E5C158]'
                          : 'bg-[#0A0A0A] border-[#222] text-[#888]'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-[#A0A0A0] block mb-2">
                  Project Details / Launch Goals
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your brand vision, target timeline, and key goals..."
                  className="w-full px-4 py-3 rounded-xl bg-[#0A0A0A] border border-[#222] text-xs text-[#EAE8E3] focus:border-[#0F3D2E] focus:outline-none resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#0F3D2E] hover:bg-[#1B4D3E] text-[#EAE8E3] text-xs font-semibold uppercase tracking-wider border border-[#25604B] flex items-center justify-center gap-2 transition-all shadow-lg"
              >
                <span>Submit Brief To Codex</span>
                <Send className="w-4 h-4 text-[#E5C158]" />
              </button>
            </form>
          )}
        </div>

        {/* Right FAQs Column */}
        <div className="lg:col-span-5 space-y-8">
          {/* Frequently Asked Questions */}
          <div className="bg-[#121212] border border-[#222] rounded-3xl p-6 sm:p-8">
            <h3 className="text-xs font-mono text-[#C5A059] uppercase tracking-wider mb-6">
              Frequently Asked Questions
            </h3>
            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#0A0A0A] border border-[#222] overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full p-4 text-left text-xs font-semibold text-[#EAE8E3] flex items-center justify-between gap-2"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown className={`w-4 h-4 text-[#C5A059] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-xs text-[#999] leading-relaxed border-t border-[#1F1F1F] pt-3 font-sans-custom">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
