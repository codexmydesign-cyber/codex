import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { CaseStudyModal } from './CaseStudyModal';
import { ArrowUpRight, Sparkles, CheckCircle2, BarChart2 } from 'lucide-react';

interface SelectedWorkProps {
  onInquire: (projectTitle: string) => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onInquire }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = ['All', 'Brand Identity & Packaging', 'Shopify Development', 'Shopify Design'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <section id="work" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-t border-[#1C1C1C]">
      {/* Header & Category Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#C5A059] font-mono mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0F3D2E]"></span>
            <span>Curated Portfolio</span>
          </div>
          <h2 className="font-serif-custom text-4xl sm:text-5xl md:text-6xl text-[#FAF8F5]">
            Selected Work
          </h2>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 bg-[#121212] p-1.5 rounded-full border border-[#222]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-[#0F3D2E] text-[#E5C158] border border-[#25604B] shadow-md'
                  : 'text-[#A0A0A0] hover:text-[#EAE8E3] hover:bg-[#1A1A1A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 1 Work Per Line - Alternating Layouts */}
      <div className="space-y-16">
        {filteredProjects.map((project, index) => {
          // even index (0, 2) -> Image Left, Content Right
          // odd index (1, 3)  -> Content Left, Image Right
          const isImageLeft = index % 2 === 0;

          return (
            <div
              key={project.id}
              id={`project-row-${project.id}`}
              className="group bg-[#121212] border border-[#222] rounded-3xl overflow-hidden hover:border-[#1B4D3E] transition-all duration-300 shadow-xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-8 lg:p-10">
                
                {/* IMAGE CONTAINER */}
                <div
                  className={`lg:col-span-7 relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] rounded-2xl overflow-hidden bg-[#0A0A0A] cursor-pointer ${
                    isImageLeft ? 'order-1 lg:order-1' : 'order-1 lg:order-2'
                  }`}
                  onClick={() => setActiveProject(project)}
                >
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>

                  {/* Badges on Image */}
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#0A0A0A]/85 backdrop-blur-md text-[11px] font-mono text-[#E5C158] border border-[#222]">
                      {project.categoryTag}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#0A0A0A]/85 backdrop-blur-md text-[11px] font-mono text-[#888] border border-[#222]">
                      {project.year}
                    </span>
                  </div>

                  {/* Top Right Action Icon */}
                  <div className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-[#0F3D2E]/90 border border-[#25604B] text-[#E5C158] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-lg">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                {/* TEXT, RESULT, AND BUTTON CONTAINER */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-between space-y-6 ${
                    isImageLeft ? 'order-2 lg:order-2' : 'order-2 lg:order-1'
                  }`}
                >
                  {/* Meta & Title */}
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#C5A059] font-mono uppercase tracking-widest mb-2">
                      <span className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-[#0F3D2E] text-[#E5C158] font-bold">0{index + 1}</span>
                        <span>{project.categoryTag}</span>
                      </span>
                      <span className="text-[#888] hidden sm:inline">Client: {project.client}</span>
                    </div>

                    <h3
                      onClick={() => setActiveProject(project)}
                      className="font-serif-custom text-3xl sm:text-4xl text-[#FAF8F5] mb-4 group-hover:text-[#C5A059] transition-colors cursor-pointer leading-tight"
                    >
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#A0A0A0] leading-relaxed font-sans-custom">
                      {project.summary}
                    </p>
                  </div>

                  {/* Deliverables Tags */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-[#1F1F1F]">
                    {project.deliverables.slice(0, 3).map((item, dIdx) => (
                      <span
                        key={dIdx}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#181818] text-[11px] text-[#B0B0B0] border border-[#282828]"
                      >
                        <CheckCircle2 className="w-3 h-3 text-[#0F3D2E]" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>

                  {/* Result & Metrics Box */}
                  {project.metrics && project.metrics.length > 0 && (
                    <div className="bg-[#0A0A0A] p-4 rounded-xl border border-[#222] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <BarChart2 className="w-4 h-4 text-[#10B981]" />
                        <span className="text-xs font-mono text-[#888]">Key Outcome:</span>
                      </div>
                      <span className="text-xs font-mono text-[#10B981] font-semibold bg-[#10B981]/10 px-3 py-1 rounded-md border border-[#10B981]/20">
                        {project.metrics[0].label}: {project.metrics[0].value}
                      </span>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => setActiveProject(project)}
                      className="group/btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F3D2E] hover:bg-[#1B4D3E] text-[#EAE8E3] text-xs font-semibold uppercase tracking-wider transition-all duration-300 border border-[#25604B]"
                    >
                      <span>Explore Case Study</span>
                      <ArrowUpRight className="w-4 h-4 text-[#C5A059] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </button>

                    <button
                      onClick={() => onInquire(project.title)}
                      className="text-xs font-mono text-[#A0A0A0] hover:text-[#C5A059] transition-colors underline underline-offset-4"
                    >
                      Inquire Similar Project
                    </button>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Case Study Detail Modal */}
      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onInquire={onInquire}
      />
    </section>
  );
};
