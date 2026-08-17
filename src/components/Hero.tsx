import React from 'react';
import { ArrowDown, ArrowUpRight, Award, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenInquiry: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenInquiry }) => {
  return (
    <section
      id="hero-section"
      className="relative min-h-[90vh] flex flex-col justify-between pt-32 sm:pt-36 pb-16 px-6 sm:px-8 max-w-6xl mx-auto overflow-hidden"
    >
      {/* Background Radial Emerald & Gold Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] hero-glow pointer-events-none rounded-full blur-3xl opacity-40"></div>
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] hero-glow-secondary pointer-events-none rounded-full blur-2xl opacity-30"></div>

      {/* Main Content Area */}
      <div className="relative z-10 my-auto pt-4 flex flex-col items-center text-center max-w-4xl mx-auto">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full emerald-badge text-xs font-mono uppercase tracking-widest mb-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]"></span>
          </span>
          <span>Studio Status: Available for Q3/Q4 Projects</span>
        </div>

        {/* Headline */}
        <h1
          id="hero-main-headline"
          className="font-serif-custom text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-[#FAF8F5] leading-[1.08] mb-8"
        >
          Shopify Design for brands that <span className="italic font-light gold-shimmer">mean business</span>.
        </h1>

        {/* Subline */}
        <p
          id="hero-subline"
          className="text-base sm:text-lg md:text-xl text-[#B0B0A8] font-sans-custom font-normal leading-relaxed mb-10 max-w-2xl mx-auto"
        >
          {STUDIO_INFO.heroSubline}
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-12">
          <a
            href="#work"
            id="hero-view-work-cta"
            className="px-8 py-4 rounded-full bg-[#121212] hover:bg-[#1A1A1A] text-[#EAE8E3] text-xs font-semibold uppercase tracking-widest border border-[#333] hover:border-[#C5A059] transition-all duration-300 flex items-center gap-3 group"
          >
            <span>View Selected Work</span>
            <ArrowDown className="w-4 h-4 text-[#C5A059] group-hover:translate-y-1 transition-transform" />
          </a>

          <button
            onClick={onOpenInquiry}
            id="hero-start-project-cta"
            className="px-8 py-4 rounded-full bg-[#0F3D2E] hover:bg-[#1B4D3E] text-[#EAE8E3] text-xs font-semibold uppercase tracking-widest border border-[#25604B] transition-all duration-300 flex items-center gap-3 shadow-xl shadow-[#0F3D2E]/30 hover:scale-[1.02]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4 text-[#E5C158]" />
          </button>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-12 text-xs text-[#888] font-mono">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#121212] border border-[#222]">
            <ShieldCheck className="w-4 h-4 text-[#10B981]" />
            <span>Shopify Certified Expert</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#121212] border border-[#222]">
            <Sparkles className="w-4 h-4 text-[#E5C158]" />
            <span>Lagos • Remote Worldwide</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#121212] border border-[#222]">
            <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
            <span>High-Converting Architecture</span>
          </div>
        </div>

        {/* Key Studio Highlights Bar */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t border-[#1C1C1C]">
          {STUDIO_INFO.stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <span className="font-serif-custom text-3xl sm:text-4xl text-[#FAF8F5] font-semibold mb-1">
                {stat.value}
              </span>
              <span className="text-[11px] uppercase tracking-wider text-[#C5A059] font-medium mb-0.5">
                {stat.label}
              </span>
              <span className="text-[10px] text-[#777] hidden sm:block">
                {stat.description}
              </span>
            </div>
          ))}
        </div>

      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 flex items-center justify-between text-xs text-[#666] pt-8 font-mono border-t border-[#181818] mt-12">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-[#0F3D2E]" />
          <span>Independent Freelance Studio • Lagos to Global</span>
        </div>
        <a
          href="#about"
          className="hidden sm:flex items-center gap-2 text-[#A0A0A0] hover:text-[#C5A059] transition-colors"
        >
          <span>Scroll to explore studio</span>
          <ArrowDown className="w-3 h-3 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
