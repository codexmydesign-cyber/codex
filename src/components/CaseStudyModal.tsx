import React from 'react';
import { Project } from '../types';
import { X, ExternalLink, CheckCircle2, Quote, Sparkles, ArrowRight } from 'lucide-react';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onInquire: (projectTitle: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onInquire
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#0A0A0A]/90 backdrop-blur-xl overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#121212] border border-[#222] rounded-3xl overflow-hidden my-auto shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-[#121212]/95 border-b border-[#222] backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#0F3D2E] text-[11px] text-[#E5C158] font-mono uppercase tracking-wider border border-[#1B4D3E]">
              {project.categoryTag}
            </span>
            <span className="text-xs text-[#888] font-mono">{project.year}</span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#1A1A1A] hover:bg-[#252525] text-[#A0A0A0] hover:text-[#FFF] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-10">
          {/* Main Title & Client */}
          <div>
            <div className="text-xs text-[#C5A059] font-mono uppercase tracking-widest mb-2">
              Client: {project.client}
            </div>
            <h2 className="font-serif-custom text-3xl sm:text-5xl text-[#FAF8F5] mb-4">
              {project.title}
            </h2>
            <p className="text-base text-[#B0B0A8] font-sans-custom max-w-2xl leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Featured Image Banner */}
          <div className="relative rounded-2xl overflow-hidden border border-[#222] aspect-[16/9]">
            <img
              src={project.coverImage}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Key Metrics Row */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-6 rounded-2xl bg-[#0A0A0A] border border-[#222]">
              {project.metrics.map((metric, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-serif-custom text-3xl text-[#C5A059] font-bold">
                    {metric.value}
                  </span>
                  <span className="text-xs text-[#888] font-mono uppercase tracking-wider">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Challenge & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#222]">
            <div>
              <h3 className="text-xs uppercase tracking-widest text-[#C5A059] font-mono mb-3">
                The Challenge
              </h3>
              <p className="text-sm text-[#CCCCCC] leading-relaxed font-sans-custom">
                {project.challenge}
              </p>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-widest text-[#10B981] font-mono mb-3">
                The Solution
              </h3>
              <p className="text-sm text-[#CCCCCC] leading-relaxed font-sans-custom">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Deliverables Checklist */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-[#A0A0A0] font-mono mb-4">
              Project Scope & Deliverables
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.deliverables.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs text-[#EAE8E3] p-3 rounded-xl bg-[#1A1A1A] border border-[#262626]">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-[#A0A0A0] font-mono mb-3">
              Technologies & Tools Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, idx) => (
                <span key={idx} className="px-3 py-1 rounded-md bg-[#0A0A0A] border border-[#333] text-xs font-mono text-[#C5A059]">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Testimonial Quote if available */}
          {project.testimonial && (
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#0F3D2E]/30 to-[#121212] border border-[#1B4D3E] relative">
              <Quote className="w-8 h-8 text-[#C5A059]/40 absolute top-4 right-4" />
              <p className="font-serif-custom text-lg sm:text-xl text-[#EAE8E3] italic mb-4 leading-relaxed">
                "{project.testimonial.quote}"
              </p>
              <div className="text-xs">
                <span className="font-semibold text-[#C5A059] block">{project.testimonial.author}</span>
                <span className="text-[#888]">{project.testimonial.role}, {project.testimonial.company}</span>
              </div>
            </div>
          )}

          {/* Bottom Action Footer inside Modal */}
          <div className="pt-6 border-t border-[#222] flex flex-wrap items-center justify-between gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase text-[#A0A0A0] hover:text-[#C5A059] transition-colors"
              >
                <span>Visit Live Concept</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <button
              onClick={() => {
                onClose();
                onInquire(`Similar project to ${project.title}`);
              }}
              className="px-6 py-3 rounded-full bg-[#0F3D2E] hover:bg-[#1B4D3E] text-[#EAE8E3] text-xs font-semibold uppercase tracking-wider border border-[#25604B] flex items-center gap-2 shadow-lg"
            >
              <span>Build A Similar Project</span>
              <ArrowRight className="w-4 h-4 text-[#E5C158]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
