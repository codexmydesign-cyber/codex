import React, { useState, useEffect } from 'react';
import { X, Send, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  preFilledData?: {
    services?: string[];
    timeline?: string;
    estimatedBudget?: string;
  };
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  preFilledData
}) => {
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    services: preFilledData?.services || ['Shopify Development'],
    budget: preFilledData?.estimatedBudget || '$5,000 – $10,000',
    timeline: preFilledData?.timeline || 'Standard (4–6 Weeks)',
    name: '',
    email: '',
    brandName: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preFilledData) {
      setFormData(prev => ({
        ...prev,
        services: preFilledData.services || prev.services,
        budget: preFilledData.estimatedBudget || prev.budget,
        timeline: preFilledData.timeline || prev.timeline
      }));
    }
  }, [preFilledData]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitted(true);
  };

  const serviceList = [
    'Shopify Development',
    'Brand Identity & Packaging',
    'Shopify Store Redesign',
    'E-Commerce Copywriting',
    'Speed & CRO Optimization'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A0A0A]/90 backdrop-blur-xl overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#121212] border border-[#222] rounded-3xl overflow-hidden my-auto shadow-2xl">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#121212] border-b border-[#222]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></span>
            <span className="text-xs font-mono text-[#C5A059] uppercase tracking-wider">
              {STUDIO_INFO.name} • Project Brief
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#1A1A1A] hover:bg-[#252525] text-[#A0A0A0] hover:text-[#FFF] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#0F3D2E] border border-[#10B981] text-[#10B981] flex items-center justify-center mx-auto text-2xl font-bold">
                ✓
              </div>
              <h3 className="font-serif-custom text-3xl text-[#FAF8F5]">
                Brief Successfully Sent
              </h3>
              <p className="text-xs text-[#A0A0A0] max-w-md mx-auto font-sans-custom leading-relaxed">
                Thank you, <span className="text-[#EAE8E3] font-semibold">{formData.name}</span>. We have received your project parameters and will respond to <span className="text-[#C5A059] font-mono">{formData.email}</span> within 24 business hours.
              </p>
              <button
                onClick={onClose}
                className="mt-6 px-8 py-3 rounded-full bg-[#0F3D2E] text-[#EAE8E3] text-xs font-semibold uppercase tracking-wider border border-[#25604B]"
              >
                Back To Portfolio
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h3 className="font-serif-custom text-2xl sm:text-3xl text-[#FAF8F5] mb-2">
                  Start A Project With Codex
                </h3>
                <p className="text-xs text-[#999] font-sans-custom">
                  Fill in your project brief to initiate a strategy review for your brand.
                </p>
              </div>

              {/* Service Selection */}
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-[#C5A059] block mb-2">
                  Services Needed:
                </label>
                <div className="flex flex-wrap gap-2">
                  {serviceList.map(s => {
                    const isSelected = formData.services.includes(s);
                    return (
                      <button
                        type="button"
                        key={s}
                        onClick={() => {
                          if (isSelected) {
                            if (formData.services.length === 1) return;
                            setFormData({ ...formData, services: formData.services.filter(item => item !== s) });
                          } else {
                            setFormData({ ...formData, services: [...formData.services, s] });
                          }
                        }}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-sans-custom transition-colors ${
                          isSelected
                            ? 'bg-[#0F3D2E] border-[#25604B] text-[#E5C158]'
                            : 'bg-[#0A0A0A] border-[#222] text-[#888]'
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name & Email Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-[#A0A0A0] block mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full Name"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#222] text-xs text-[#EAE8E3] focus:border-[#0F3D2E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-[#A0A0A0] block mb-1.5">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#222] text-xs text-[#EAE8E3] focus:border-[#0F3D2E] focus:outline-none"
                  />
                </div>
              </div>

              {/* Brand Name & Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-[#A0A0A0] block mb-1.5">
                    Brand Name / Website
                  </label>
                  <input
                    type="text"
                    value={formData.brandName}
                    onChange={e => setFormData({ ...formData, brandName: e.target.value })}
                    placeholder="e.g. Maison Solène"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#222] text-xs text-[#EAE8E3] focus:border-[#0F3D2E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-[#A0A0A0] block mb-1.5">
                    Target Budget
                  </label>
                  <input
                    type="text"
                    value={formData.budget}
                    onChange={e => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#222] text-xs text-[#E5C158] font-mono focus:border-[#0F3D2E] focus:outline-none"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="text-xs font-mono text-[#A0A0A0] block mb-1.5">
                  Project Scope / Goals
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share a brief overview of your current store setup, goals, or desired features..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#222] text-xs text-[#EAE8E3] focus:border-[#0F3D2E] focus:outline-none resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#0F3D2E] hover:bg-[#1B4D3E] text-[#EAE8E3] text-xs font-semibold uppercase tracking-wider border border-[#25604B] flex items-center justify-center gap-2 transition-all shadow-lg"
              >
                <span>Send Brief To CODEX DESIGNER</span>
                <Send className="w-4 h-4 text-[#E5C158]" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
