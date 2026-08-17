import React from 'react';
import { STUDIO_INFO, CLIENT_LOGOS } from '../data/portfolioData';
import { MapPin, Globe2, Award, Sparkles, Check } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-t border-[#1C1C1C]">
      {/* Grid: Left Bio / Right Image */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
        
        {/* Left Bio Content Column */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <div className="text-xs uppercase tracking-widest text-[#C5A059] font-mono mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0F3D2E]"></span>
              <span>About CODEX</span>
            </div>
            <h2 className="font-serif-custom text-4xl sm:text-5xl md:text-6xl text-[#FAF8F5] leading-tight">
              Crafting Digital Flagships From Lagos To The World.
            </h2>
          </div>

          <p className="text-base sm:text-lg text-[#B0B0A8] leading-relaxed font-sans-custom">
            {/* EDITABLE PLACEHOLDER: Studio Bio text below */}
            {STUDIO_INFO.founderBio}
          </p>

          {/* Key Principles Checklist */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#1F1F1F]">
            {[
              "Direct 1-on-1 Access to Creative Director",
              "Bespoke Liquid Code (No Bloated Page Builders)",
              "Rigorous Mobile-First Performance Standards",
              "Luxury Print & Digital Packaging Expertise"
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs text-[#EAE8E3]">
                <div className="w-4 h-4 rounded-full bg-[#0F3D2E] text-[#10B981] flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5" />
                </div>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Portrait & Badge Column */}
        {/* EDITABLE PLACEHOLDER: Founder portrait image below */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-3xl overflow-hidden border border-[#222] bg-[#121212] p-3">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src={STUDIO_INFO.founderImage}
                alt={STUDIO_INFO.founderName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80"></div>

              {/* Bottom Image Overlay Card */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0A0A0A]/90 backdrop-blur-md border border-[#222]">
                <span className="font-serif-custom text-xl text-[#FAF8F5] block font-semibold">
                  {STUDIO_INFO.founderName}
                </span>
                <span className="text-xs text-[#C5A059] font-mono uppercase tracking-wider block">
                  {STUDIO_INFO.founderRole}
                </span>
                <span className="text-[11px] text-[#888] font-sans-custom block mt-1">
                  Specializing in Luxury Skincare & High-Volume Shopify
                </span>
              </div>
            </div>
          </div>

          {/* Decorative Corner Accent */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#0F3D2E]/20 rounded-full blur-xl pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};
