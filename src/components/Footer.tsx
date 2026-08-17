import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import logoImg from '../assets/images/cd_monogram_logo_1786637597879.jpg';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { name: 'Behance', url: STUDIO_INFO.socials.behance, desc: 'Design Portfolios' },
    { name: 'Upwork', url: STUDIO_INFO.socials.upwork, desc: 'Verified Top Rated' },
    { name: 'LinkedIn', url: STUDIO_INFO.socials.linkedin, desc: 'Professional Network' },
  ];

  return (
    <footer className="py-16 px-6 sm:px-8 max-w-7xl mx-auto border-t border-[#1C1C1C] space-y-12">
      {/* Connect Across Platforms Section */}
      <div className="bg-[#121212] border border-[#222] rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <div className="text-xs font-mono text-[#C5A059] uppercase tracking-wider mb-2">
            Connect Across Platforms
          </div>
          <p className="font-serif-custom text-xl sm:text-2xl text-[#FAF8F5]">
            Explore portfolios & work directly with Codex
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto">
          {socialLinks.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="p-3.5 px-5 rounded-2xl bg-[#0A0A0A] border border-[#222] hover:border-[#1B4D3E] flex items-center justify-between gap-4 text-xs text-[#EAE8E3] group transition-colors min-w-[180px]"
            >
              <div>
                <span className="font-semibold block">{s.name}</span>
                <span className="text-[10px] text-[#777] block">{s.desc}</span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          ))}
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#777] font-mono">
        {/* Wordmark & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <img
              src={logoImg}
              alt="CODEX CD Monogram"
              referrerPolicy="no-referrer"
              className="w-6 h-6 object-cover rounded border border-[#333]"
            />
            <span className="font-luxury-logo font-bold text-[#FAF8F5] text-base tracking-[0.28em] uppercase">
              {STUDIO_INFO.name}
            </span>
          </div>
          <span className="hidden sm:inline-block text-[#333]">|</span>
          <span>© {new Date().getFullYear()} CODEX. All Rights Reserved.</span>
        </div>

        {/* Location Tag */}
        <div className="text-center">
          <span>Luxury E-Commerce & Shopify Studio • Lagos, NG</span>
        </div>

        {/* Back to Top Link */}
        <button
          onClick={scrollToTop}
          className="group inline-flex items-center gap-2 text-[#A0A0A0] hover:text-[#C5A059] transition-colors py-1.5 px-4 rounded-full bg-[#121212] border border-[#222] hover:border-[#1B4D3E]"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 text-[#C5A059] group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
};
