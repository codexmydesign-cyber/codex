import React, { useState } from 'react';
import { Calculator, Check, ArrowRight, Sparkles, RefreshCw, Zap, Shield, Bot, Layers, ArrowUpRight } from 'lucide-react';

interface ProjectCalculatorProps {
  onPreFillInquiry: (details: {
    services: string[];
    timeline: string;
    estimatedBudget: string;
  }) => void;
}

export interface PackageTier {
  id: string;
  number: string;
  title: string;
  badge?: string;
  priceRange: string;
  timeline: string;
  idealFor: string;
  description: string;
  deliverables: string[];
  highlightColor: string;
}

export const ESTIMATE_PACKAGES: PackageTier[] = [
  {
    id: 'starter-landing',
    number: '01',
    title: 'Starter or Landing Page',
    badge: 'Fast Launch',
    priceRange: '$250 – $500',
    timeline: '1 – 2 Weeks',
    idealFor: 'Single product drops, boutique launches, and high-converting campaign landing pages.',
    description: 'A focused, high-impact editorial landing page built with custom Liquid sections, speed optimization, and seamless checkout.',
    deliverables: [
      'Custom Shopify 2.0 Landing Page / Hero',
      'Editorial Typography & Brand Polish',
      '1–3 Product Setup & Cart Drawer Integration',
      'Mobile Conversion & <1s Speed Polish',
      'Klaviyo Email Capture & Welcome Popup'
    ],
    highlightColor: '#C5A059'
  },
  {
    id: 'store-redesign',
    number: '02',
    title: 'Website & Store Redesign',
    badge: 'Most Popular',
    priceRange: '$500 – $1,000',
    timeline: '2 – 3 Weeks',
    idealFor: 'Existing Shopify stores needing a modern luxury overhaul, better UX, and higher mobile conversion.',
    description: 'Complete visual and structural upgrade of your store without losing SEO history or existing customer data.',
    deliverables: [
      'Full UX/UI Store Redesign (Up to 10 Pages)',
      'Custom Shopify Theme Architecture',
      'Collection Filtering & Search Optimization',
      'Slide-Out Cart with Cross-Sell Upsells',
      'Packaging & Visual Asset Alignment',
      '30-Day Post-Launch Warranty'
    ],
    highlightColor: '#10B981'
  },
  {
    id: 'ecommerce-growth',
    number: '03',
    title: 'Shopify E-Commerce Growth',
    badge: 'Full Scale',
    priceRange: '$1,000 – $1,500',
    timeline: '3 – 4 Weeks',
    idealFor: 'Scaling DTC brands looking to maximize Average Order Value, subscriber retention, and global reach.',
    description: 'Bespoke custom theme built from scratch, complete brand identity, custom product quiz, and email marketing flows.',
    deliverables: [
      'Bespoke Shopify Theme Built From Scratch',
      'Brand Identity & Packaging Die-Line Specs',
      'Custom Product Finder / Scent Quiz Engine',
      'Klaviyo Email Flows (Abandoned Cart, VIP)',
      'Multi-Currency & International Expansion',
      '45-Day Priority Post-Launch Support'
    ],
    highlightColor: '#0F3D2E'
  },
  {
    id: 'enterprise-ai',
    number: '04',
    title: 'Enterprise & AI Ecosystem',
    badge: 'Flagship Tier',
    priceRange: '$2,000 – $4,500',
    timeline: '4 – 6 Weeks',
    idealFor: 'High-volume luxury houses, Shopify Plus merchants, and AI-integrated digital storefronts.',
    description: 'Cutting-edge enterprise architecture integrating custom AI recommendation models, headless API components, and ERP sync.',
    deliverables: [
      'Shopify Plus / Headless Enterprise Stack',
      'Custom AI Product Matcher & Recommendation Agent',
      'VIP Member Portal & Subscription Engine',
      'ERP, CRM & Warehouse Custom API Integrations',
      'Dedicated Sprint Team & Project Lead',
      '60-Day SLA & Dedicated Emergency Support'
    ],
    highlightColor: '#E5C158'
  }
];

export const ProjectCalculator: React.FC<ProjectCalculatorProps> = ({ onPreFillInquiry }) => {
  const [selectedTierId, setSelectedTierId] = useState<string>('store-redesign');
  const [activeMode, setActiveMode] = useState<'packages' | 'custom'>('packages');

  // Custom estimator state
  const [selectedServices, setSelectedServices] = useState<string[]>(['shopify-dev']);
  const [timelineSpeed, setTimelineSpeed] = useState<'standard' | 'express'>('standard');
  const [storeSize, setStoreSize] = useState<'launch' | 'growth' | 'enterprise'>('growth');

  const customServiceOptions = [
    { id: 'shopify-dev', label: 'Bespoke Shopify Theme Build', baseCost: 650 },
    { id: 'brand-packaging', label: 'Brand Identity & Packaging Dies', baseCost: 400 },
    { id: 'shopify-redesign', label: 'Shopify Store UX/UI Redesign', baseCost: 450 },
    { id: 'copywriting', label: 'E-Commerce & Product Copywriting', baseCost: 200 },
    { id: 'ai-matcher', label: 'AI Product Matcher & Logic', baseCost: 800 },
    { id: 'klaviyo-email', label: 'Klaviyo Email Flows & Setup', baseCost: 180 },
  ];

  const toggleService = (id: string) => {
    if (selectedServices.includes(id)) {
      if (selectedServices.length === 1) return;
      setSelectedServices(selectedServices.filter(s => s !== id));
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  // Calculate custom total
  const rawTotal = selectedServices.reduce((acc, id) => {
    const item = customServiceOptions.find(s => s.id === id);
    return acc + (item ? item.baseCost : 0);
  }, 0);

  const storeMultiplier = storeSize === 'launch' ? 0.9 : storeSize === 'growth' ? 1.0 : 1.4;
  const speedMultiplier = timelineSpeed === 'express' ? 1.25 : 1.0;
  const finalTotal = Math.round(rawTotal * storeMultiplier * speedMultiplier);
  const minBudget = Math.round(finalTotal * 0.9);
  const maxBudget = Math.round(finalTotal * 1.15);
  const customBudgetFormatted = `$${minBudget.toLocaleString()} – $${maxBudget.toLocaleString()} USD`;

  const handleSelectPackageTier = (tier: PackageTier) => {
    onPreFillInquiry({
      services: [tier.title, ...tier.deliverables.slice(0, 3)],
      timeline: tier.timeline,
      estimatedBudget: tier.priceRange
    });
  };

  const handleApplyCustomEstimate = () => {
    const serviceLabels = selectedServices.map(
      id => customServiceOptions.find(s => s.id === id)?.label || id
    );
    onPreFillInquiry({
      services: serviceLabels,
      timeline: timelineSpeed === 'express' ? 'Express (2–3 Weeks)' : 'Standard (4–6 Weeks)',
      estimatedBudget: customBudgetFormatted
    });
  };

  return (
    <section id="calculator" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-t border-[#1C1C1C]">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#C5A059] font-mono mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0F3D2E]"></span>
            <span>Transparent Investment</span>
          </div>
          <h2 className="font-serif-custom text-4xl sm:text-5xl md:text-6xl text-[#FAF8F5]">
            Project Scope & Pricing
          </h2>
        </div>

        {/* View Toggle Buttons */}
        <div className="flex items-center gap-2 bg-[#121212] p-1.5 rounded-full border border-[#222]">
          <button
            onClick={() => setActiveMode('packages')}
            className={`px-5 py-2 rounded-full text-xs font-mono transition-all ${
              activeMode === 'packages'
                ? 'bg-[#0F3D2E] text-[#E5C158] border border-[#25604B]'
                : 'text-[#A0A0A0] hover:text-[#EAE8E3]'
            }`}
          >
            4 Scope Tiers
          </button>
          <button
            onClick={() => setActiveMode('custom')}
            className={`px-5 py-2 rounded-full text-xs font-mono transition-all ${
              activeMode === 'custom'
                ? 'bg-[#0F3D2E] text-[#E5C158] border border-[#25604B]'
                : 'text-[#A0A0A0] hover:text-[#EAE8E3]'
            }`}
          >
            Custom Scope Calculator
          </button>
        </div>
      </div>

      {/* MODE 1: 4 SCOPE TIERS GRID */}
      {activeMode === 'packages' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ESTIMATE_PACKAGES.map((tier) => {
              const isSelected = selectedTierId === tier.id;

              return (
                <div
                  key={tier.id}
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`group relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-[#141414] border-[#C5A059] shadow-2xl shadow-[#0F3D2E]/30 scale-[1.02]'
                      : 'bg-[#121212] border-[#222] hover:border-[#333]'
                  }`}
                >
                  {/* Tier Number & Badge Header */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-xs text-[#C5A059] font-bold">
                        {tier.number}
                      </span>
                      {tier.badge && (
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono border ${
                          tier.id === 'enterprise-ai'
                            ? 'bg-[#E5C158]/10 text-[#E5C158] border-[#E5C158]/30'
                            : 'bg-[#0F3D2E] text-[#10B981] border-[#25604B]'
                        }`}>
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="font-serif-custom text-2xl text-[#FAF8F5] mb-2 group-hover:text-[#C5A059] transition-colors leading-snug">
                      {tier.title}
                    </h3>

                    {/* Price Range */}
                    <div className="font-serif-custom text-3xl text-[#E5C158] font-semibold my-4">
                      {tier.priceRange}
                    </div>

                    <div className="text-xs font-mono text-[#A0A0A0] mb-4 pb-4 border-b border-[#222] flex items-center justify-between">
                      <span>Timeline:</span>
                      <span className="text-[#FAF8F5] font-semibold">{tier.timeline}</span>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-[#A0A0A0] leading-relaxed mb-6 font-sans-custom">
                      {tier.idealFor}
                    </p>

                    {/* Deliverables Checklist */}
                    <div className="space-y-2.5 mb-8">
                      <span className="text-[11px] font-mono text-[#888] uppercase block">
                        Included Deliverables:
                      </span>
                      {tier.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-[#CCCCCC]">
                          <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Select CTA Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectPackageTier(tier);
                    }}
                    className={`w-full py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all border ${
                      isSelected
                        ? 'bg-[#0F3D2E] text-[#EAE8E3] border-[#25604B] shadow-lg shadow-[#0F3D2E]/40'
                        : 'bg-[#0A0A0A] text-[#A0A0A0] hover:text-[#FAF8F5] border-[#222] hover:border-[#333]'
                    }`}
                  >
                    <span>Select {tier.title.split(' ')[0]} Scope</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C5A059]" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE 2: CUSTOM CALCULATOR */}
      {activeMode === 'custom' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#121212] border border-[#222] rounded-3xl p-6 sm:p-10 shadow-2xl">
          {/* Left Inputs Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Services Selection */}
            <div>
              <label className="text-xs font-mono uppercase tracking-widest text-[#C5A059] block mb-4">
                1. Select Custom Studio Deliverables:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {customServiceOptions.map((service) => {
                  const isSelected = selectedServices.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      onClick={() => toggleService(service.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between text-xs font-sans-custom ${
                        isSelected
                          ? 'bg-[#0F3D2E]/60 border-[#1B4D3E] text-[#EAE8E3]'
                          : 'bg-[#0A0A0A] border-[#222] text-[#888] hover:border-[#333]'
                      }`}
                    >
                      <span>{service.label}</span>
                      <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ml-2 ${
                        isSelected ? 'bg-[#10B981] border-[#10B981] text-black' : 'border-[#444]'
                      }`}>
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Store Stage */}
            <div>
              <label className="text-xs font-mono uppercase tracking-widest text-[#C5A059] block mb-4">
                2. Brand & Store Scale:
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'launch', label: 'New Launch', desc: 'Pre-revenue' },
                  { id: 'growth', label: 'Growth Brand', desc: '$20k-$100k/mo' },
                  { id: 'enterprise', label: 'Scale-Up', desc: '$100k+/mo' }
                ].map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => setStoreSize(tier.id as any)}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      storeSize === tier.id
                        ? 'bg-[#0F3D2E] border-[#25604B] text-[#E5C158]'
                        : 'bg-[#0A0A0A] border-[#222] text-[#888] hover:border-[#333]'
                    }`}
                  >
                    <span className="text-xs font-semibold block">{tier.label}</span>
                    <span className="text-[10px] text-[#A0A0A0] block mt-0.5">{tier.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Timeline Velocity */}
            <div>
              <label className="text-xs font-mono uppercase tracking-widest text-[#C5A059] block mb-4">
                3. Desired Timeline Pace:
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'standard', label: 'Standard Pace (4–6 Weeks)', desc: 'Regular milestones' },
                  { id: 'express', label: 'Express Priority (2–3 Weeks)', desc: '+25% speed sprint' }
                ].map((pace) => (
                  <button
                    key={pace.id}
                    onClick={() => setTimelineSpeed(pace.id as any)}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      timelineSpeed === pace.id
                        ? 'bg-[#0F3D2E] border-[#25604B] text-[#E5C158]'
                        : 'bg-[#0A0A0A] border-[#222] text-[#888] hover:border-[#333]'
                    }`}
                  >
                    <span className="text-xs font-semibold block">{pace.label}</span>
                    <span className="text-[10px] text-[#A0A0A0] block mt-0.5">{pace.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Output Summary Column */}
          <div className="lg:col-span-5 bg-[#0A0A0A] border border-[#222] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#222]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#C5A059]">
                  <Calculator className="w-4 h-4 text-[#10B981]" />
                  <span>Custom Calculation Summary</span>
                </div>
                <button
                  onClick={() => {
                    setSelectedServices(['shopify-dev']);
                    setTimelineSpeed('standard');
                    setStoreSize('growth');
                  }}
                  className="text-[11px] font-mono text-[#777] hover:text-[#C5A059] flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              <div>
                <span className="text-xs text-[#888] font-mono uppercase block mb-1">
                  Estimated Investment Range:
                </span>
                <div className="font-serif-custom text-3xl sm:text-4xl text-[#E5C158] font-bold">
                  {customBudgetFormatted}
                </div>
                <span className="text-[11px] text-[#666] font-mono block mt-1">
                  Includes custom design, Liquid development, and post-launch support.
                </span>
              </div>

              <div className="space-y-2 pt-4 border-t border-[#222]">
                <span className="text-[11px] text-[#888] font-mono uppercase block">
                  Selected Deliverables ({selectedServices.length}):
                </span>
                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {selectedServices.map(id => {
                    const s = customServiceOptions.find(item => item.id === id);
                    return (
                      <div key={id} className="text-xs text-[#CCCCCC] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                        <span>{s?.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              onClick={handleApplyCustomEstimate}
              className="w-full mt-8 py-4 rounded-full bg-[#0F3D2E] hover:bg-[#1B4D3E] text-[#EAE8E3] text-xs font-semibold uppercase tracking-wider border border-[#25604B] flex items-center justify-center gap-2 transition-all shadow-lg"
            >
              <span>Lock In Custom Estimate & Start Brief</span>
              <ArrowRight className="w-4 h-4 text-[#E5C158]" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
