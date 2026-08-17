import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/portfolioData';
import { Quote, Sparkles, ChevronLeft, ChevronRight, Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-t border-[#1C1C1C]">
      {/* Section Tag */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#C5A059] font-mono mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0F3D2E]"></span>
            <span>Client Endorsements</span>
          </div>
          <h2 className="font-serif-custom text-3xl sm:text-4xl md:text-5xl text-[#FAF8F5]">
            Voices of Trust
          </h2>
        </div>
        <p className="text-sm text-[#A0A0A0] max-w-md leading-relaxed font-sans-custom">
          Read how our editorial design and conversion-focused Shopify engineering drive measurable growth for global luxury houses.
        </p>
      </div>

      {/* Featured Testimonial Hero Carousel / Minimalist Display */}
      <div className="relative bg-[#121212] border border-[#222] rounded-3xl p-6 sm:p-10 md:p-12 overflow-hidden shadow-2xl">
        {/* Subtle Background Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0F3D2E]/20 rounded-full blur-3xl pointer-events-none"></div>

        {/* Big Decorative Quote Mark */}
        <Quote className="w-12 h-12 text-[#C5A059]/20 absolute top-6 left-6 sm:left-10 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6 pt-2">
          {/* Rating & Category Badge */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 text-[#E5C158]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#E5C158]" />
              ))}
              <span className="text-xs font-mono text-[#A0A0A0] ml-2">5.0 Verified Review</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#0F3D2E]/60 border border-[#1B4D3E] text-[11px] font-mono text-[#E5C158]">
                {TESTIMONIALS[activeIndex].projectCategory}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#0A0A0A] border border-[#222] text-[11px] font-mono text-[#10B981]">
                {TESTIMONIALS[activeIndex].metricHighlight}
              </span>
            </div>
          </div>

          {/* Main Serif Quote */}
          <blockquote className="font-serif-custom text-[25px] leading-[41.75px] text-center italic font-normal text-[#FAF8F5]">
            "{TESTIMONIALS[activeIndex].quote}"
          </blockquote>

          {/* Author Details & Carousel Navigation Controls */}
          <div className="pt-6 border-t border-[#222] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <div className="font-serif-custom text-lg sm:text-xl text-[#C5A059] font-semibold">
                {TESTIMONIALS[activeIndex].author}
              </div>
              <div className="text-xs text-[#A0A0A0] font-sans-custom mt-0.5">
                {TESTIMONIALS[activeIndex].role} • <span className="text-[#EAE8E3]">{TESTIMONIALS[activeIndex].company}</span> ({TESTIMONIALS[activeIndex].location})
              </div>
            </div>

            {/* Stepper Dots & Arrows */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeIndex === idx ? 'w-8 bg-[#C5A059]' : 'w-2 bg-[#333] hover:bg-[#555]'
                    }`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2 ml-4">
                <button
                  onClick={prevTestimonial}
                  className="p-3 rounded-full bg-[#0A0A0A] border border-[#222] hover:border-[#C5A059] text-[#A0A0A0] hover:text-[#EAE8E3] transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="p-3 rounded-full bg-[#0A0A0A] border border-[#222] hover:border-[#C5A059] text-[#A0A0A0] hover:text-[#EAE8E3] transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Grid Mini Cards below for quick scannability */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {TESTIMONIALS.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => setActiveIndex(idx)}
            className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${
              activeIndex === idx
                ? 'bg-[#141414] border-[#1B4D3E] shadow-lg shadow-[#0F3D2E]/20'
                : 'bg-[#121212] border-[#222] hover:border-[#333]'
            }`}
          >
            <div className="text-xs font-mono text-[#C5A059] mb-2">{item.company}</div>
            <p className="font-serif-custom text-sm italic text-[#CCCCCC] line-clamp-3 mb-4">
              "{item.quote}"
            </p>
            <div className="text-[11px] text-[#888] font-sans-custom">
              <span className="text-[#FAF8F5] font-semibold">{item.author}</span> • {item.location}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
