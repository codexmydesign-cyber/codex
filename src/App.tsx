import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { SelectedWork } from './components/SelectedWork';
import { About } from './components/About';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { ProjectCalculator } from './components/ProjectCalculator';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { InquiryModal } from './components/InquiryModal';
import { CustomCursor } from './components/CustomCursor';

export default function App() {
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [selectedServiceForInquiry, setSelectedServiceForInquiry] = useState<string | undefined>(undefined);
  const [preFilledInquiryData, setPreFilledInquiryData] = useState<{
    services?: string[];
    timeline?: string;
    estimatedBudget?: string;
  } | undefined>(undefined);

  const handleOpenInquiry = (serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedServiceForInquiry(serviceTitle);
      setPreFilledInquiryData({
        services: [serviceTitle]
      });
    }
    setInquiryModalOpen(true);
  };

  const handlePreFillInquiry = (details: {
    services: string[];
    timeline: string;
    estimatedBudget: string;
  }) => {
    setPreFilledInquiryData(details);
    setInquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EAE8E3] selection:bg-[#0F3D2E] selection:text-[#E5C158] font-sans-custom relative">
      {/* Global Mouse-Tracking Interactive Cursor Effect */}
      <CustomCursor />

      {/* Top Header Navbar */}
      <Navbar onOpenInquiry={() => handleOpenInquiry()} />

      {/* Main Single Page Sections */}
      <main id="main-content">
        {/* 1. Hero Section (Homepage) */}
        <Hero onOpenInquiry={() => handleOpenInquiry()} />

        {/* 2. About Studio Section */}
        <About />

        {/* 3. Services Section */}
        <Services onSelectService={(title) => handleOpenInquiry(title)} />

        {/* 4. Selected Work Section */}
        <SelectedWork onInquire={(title) => handleOpenInquiry(title)} />

        {/* 5. Process & Approach Section */}
        <Process />

        {/* 6. Testimonials Section */}
        <Testimonials />

        {/* 7. Interactive Scope & Cost Estimator */}
        <ProjectCalculator onPreFillInquiry={handlePreFillInquiry} />

        {/* 8. Contact & Inquiry Section */}
        <Contact initialService={selectedServiceForInquiry} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Start a Project Modal */}
      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        preFilledData={preFilledInquiryData}
      />
    </div>
  );
}
