import React, { useState } from 'react';
import { SERVICES } from '../data/portfolioData';
import { Code2, PackageCheck, LayoutTemplate, Feather, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [expandedService, setExpandedService] = useState<string | null>(SERVICES[0].id);

  // Icon mapping helper
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-6 h-6 text-[#C5A059]" />;
      case 'PackageCheck':
        return <PackageCheck className="w-6 h-6 text-[#C5A059]" />;
      case 'LayoutTemplate':
        return <LayoutTemplate className="w-6 h-6 text-[#C5A059]" />;
      case 'Feather':
        return <Feather className="w-6 h-6 text-[#C5A059]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#C5A059]" />;
    }
  };

  return (
    <section id="services" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-t border-[#1C1C1C]">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#C5A059] font-mono mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0F3D2E]"></span>
            <span>Studio Capabilities</span>
          </div>
          <h2 className="font-serif-custom text-4xl sm:text-5xl md:text-6xl text-[#FAF8F5]">
            Tailored E-Commerce Craft
          </h2>
        </div>
        <p className="text-sm text-[#A0A0A0] max-w-md leading-relaxed font-sans-custom">
          We combine bespoke design aesthetics with high-performance Liquid engineering to build e-commerce channels that drive measurable revenue.
        </p>
      </div>

      {/* 4 Cards / Columns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES.map((service) => {
          const isExpanded = expandedService === service.id;
          return (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              onClick={() => setExpandedService(isExpanded ? null : service.id)}
              className={`group relative rounded-2xl p-6 sm:p-8 card-luxury cursor-pointer flex flex-col justify-between transition-all duration-300 ${
                isExpanded ? 'border-[#1B4D3E] bg-[#141414] shadow-2xl shadow-[#0F3D2E]/20' : ''
              }`}
            >
              <div>
                {/* Top Number & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-serif-custom text-3xl font-light text-[#0F3D2E] group-hover:text-[#C5A059] transition-colors">
                    {service.number}
                  </span>
                  <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#222] group-hover:border-[#1B4D3E] transition-colors">
                    {renderIcon(service.iconName)}
                  </div>
                </div>

                {/* Highlight Tag */}
                {service.highlightTag && (
                  <span className="inline-block px-2.5 py-1 rounded bg-[#0F3D2E]/40 border border-[#1B4D3E] text-[10px] text-[#E5C158] font-mono uppercase tracking-widest mb-4">
                    {service.highlightTag}
                  </span>
                )}

                {/* Service Title */}
                <h3 className="font-serif-custom text-2xl text-[#FAF8F5] mb-3 group-hover:text-[#C5A059] transition-colors">
                  {service.title}
                </h3>

                {/* 1-Line / Short Description */}
                <p className="text-xs sm:text-sm text-[#999] leading-relaxed mb-6 font-sans-custom">
                  {service.shortDesc}
                </p>

                {/* Deliverables Checklist */}
                <div className="space-y-2.5 pt-4 border-t border-[#222]">
                  <div className="text-[11px] uppercase tracking-wider text-[#A0A0A0] font-semibold mb-2">
                    Key Deliverables:
                  </div>
                  {service.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#CCCCCC]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action Button */}
              <div className="mt-8 pt-4 flex items-center justify-between text-xs text-[#A0A0A0] group-hover:text-[#EAE8E3]">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectService(service.title);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs text-[#C5A059] hover:underline font-semibold"
                >
                  <span>Inquire for {service.title}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
