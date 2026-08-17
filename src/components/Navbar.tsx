import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X, Clock, Sparkles } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import logoImg from '../assets/images/cd_monogram_logo_1786637597879.jpg';

interface NavbarProps {
  onOpenInquiry: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Live Lagos Time Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Africa/Lagos',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      setCurrentTime(new Intl.DateTimeFormat('en-GB', options).format(now));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Process', href: '#process' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Estimate', href: '#calculator' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        id="navbar-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0A0A0A]/90 backdrop-blur-md border-b border-[#1A1A1A] py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between gap-6">
          {/* Logo / Wordmark */}
          <a
            href="#"
            id="nav-brand-wordmark"
            className="group shrink-0 flex items-center gap-2.5"
          >
            <img
              src={logoImg}
              alt="CODEX CD Monogram"
              referrerPolicy="no-referrer"
              className="w-7 h-7 object-cover rounded-md group-hover:scale-105 transition-transform border border-[#333]"
            />
            <span className="font-luxury-logo text-xl sm:text-2xl font-bold tracking-[0.28em] text-[#FAF8F5] group-hover:text-[#E5C158] transition-colors uppercase">
              {STUDIO_INFO.name}
            </span>
          </a>

          {/* Desktop Nav Links & Action on a straight line */}
          <div className="hidden md:flex items-center gap-8">
            <nav id="desktop-nav-links" className="flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs uppercase tracking-widest text-[#A0A0A0] hover:text-[#EAE8E3] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#C5A059] hover:after:w-full after:transition-all whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Start a Project CTA Button on a straight line */}
            <button
              id="nav-cta-button"
              onClick={onOpenInquiry}
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F3D2E] hover:bg-[#1B4D3E] text-[#EAE8E3] text-xs font-semibold uppercase tracking-wider transition-all duration-300 border border-[#25604B] shadow-lg shadow-[#0F3D2E]/20 hover:shadow-[#0F3D2E]/40 whitespace-nowrap"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={onOpenInquiry}
              className="px-3.5 py-1.5 rounded-full bg-[#0F3D2E] text-[#EAE8E3] text-[11px] font-semibold uppercase tracking-wider border border-[#25604B]"
            >
              Inquire
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#EAE8E3] hover:text-[#C5A059] transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-xl md:hidden pt-28 px-8 pb-12 flex flex-col justify-between border-b border-[#222] animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-6">
            <div className="text-[10px] uppercase tracking-widest text-[#C5A059] font-mono">
              Navigation
            </div>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif-custom text-3xl text-[#EAE8E3] hover:text-[#C5A059] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-6 pt-8 border-t border-[#1F1F1F]">
            <div className="flex items-center gap-3 text-xs text-[#A0A0A0]">
              <span className="h-2 w-2 rounded-full bg-[#10B981]"></span>
              <span>Lagos Time: {currentTime} (GMT+1)</span>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry();
              }}
              className="w-full py-3.5 rounded-full bg-[#0F3D2E] text-[#EAE8E3] text-sm font-semibold uppercase tracking-wider flex items-center justify-center gap-2 border border-[#25604B]"
            >
              <span>Start a Project</span>
              <Sparkles className="w-4 h-4 text-[#C5A059]" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
