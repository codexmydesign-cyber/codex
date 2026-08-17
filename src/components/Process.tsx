import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';

export const Process: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section id="process" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-t border-[#1C1C1C]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#C5A059] font-mono mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0F3D2E]"></span>
            <span>Methodology</span>
          </div>
          <h2 className="font-serif-custom text-4xl sm:text-5xl md:text-6xl text-[#FAF8F5]">
            The 4-Phase Process
          </h2>
        </div>
        <p className="text-sm text-[#A0A0A0] max-w-md leading-relaxed font-sans-custom">
          A disciplined, highly transparent timeline designed to launch luxury e-commerce experiences on schedule without unexpected delays.
        </p>
      </div>

      {/* Horizontal / Vertical Stepper Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
        {PROCESS_STEPS.map((step, idx) => {
          const isActive = activeStep === idx;
          return (
            <div
              key={step.number}
              id={`process-step-${step.number}`}
              onClick={() => setActiveStep(idx)}
              className={`p-6 sm:p-8 rounded-2xl cursor-pointer transition-all duration-300 flex flex-col justify-between border ${
                isActive
                  ? 'bg-[#141414] border-[#1B4D3E] shadow-2xl shadow-[#0F3D2E]/30 scale-[1.02]'
                  : 'bg-[#121212] border-[#222] hover:border-[#333]'
              }`}
            >
              <div>
                {/* Step Number & Duration */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`font-serif-custom text-4xl font-light ${isActive ? 'text-[#C5A059]' : 'text-[#0F3D2E]'}`}>
                    {step.number}
                  </span>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0A0A0A] border border-[#222] text-[11px] font-mono text-[#A0A0A0]">
                    <Clock className="w-3 h-3 text-[#10B981]" />
                    <span>{step.duration}</span>
                  </div>
                </div>

                {/* Step Phase & Title */}
                <span className="text-[10px] text-[#C5A059] font-mono uppercase tracking-widest block mb-1">
                  Phase {step.number} • {step.phase}
                </span>
                <h3 className="font-serif-custom text-2xl text-[#FAF8F5] mb-3">
                  {step.title}
                </h3>

                <p className="text-xs text-[#999] leading-relaxed mb-6 font-sans-custom">
                  {step.description}
                </p>
              </div>

              {/* Step Outputs */}
              <div className="pt-4 border-t border-[#222]">
                <span className="text-[10px] text-[#666] uppercase font-mono tracking-wider block mb-2">
                  Key Outputs:
                </span>
                <div className="space-y-1.5">
                  {step.keyOutputs.slice(0, 2).map((output, oIdx) => (
                    <div key={oIdx} className="flex items-center gap-2 text-[11px] text-[#CCCCCC]">
                      <CheckCircle2 className="w-3 h-3 text-[#10B981] shrink-0" />
                      <span className="truncate">{output}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Active Step Inspector Box */}
      <div className="p-8 sm:p-10 rounded-3xl bg-[#121212] border border-[#1B4D3E] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#C5A059]">
            <Sparkles className="w-4 h-4 text-[#10B981]" />
            <span>Currently Viewing Phase {PROCESS_STEPS[activeStep].number}: {PROCESS_STEPS[activeStep].phase}</span>
          </div>
          <h4 className="font-serif-custom text-2xl sm:text-3xl text-[#FAF8F5]">
            {PROCESS_STEPS[activeStep].title} ({PROCESS_STEPS[activeStep].duration})
          </h4>
          <p className="text-sm text-[#A0A0A0] font-sans-custom leading-relaxed">
            {PROCESS_STEPS[activeStep].description}
          </p>
        </div>

        <div className="shrink-0 w-full md:w-auto">
          <div className="text-xs font-mono text-[#777] uppercase tracking-wider mb-2">
            Complete Deliverables for Phase {PROCESS_STEPS[activeStep].number}:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {PROCESS_STEPS[activeStep].keyOutputs.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0A0A0A] border border-[#222] text-xs text-[#EAE8E3]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
