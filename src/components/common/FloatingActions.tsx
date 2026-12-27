import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { contactInfo } from '../../data/companyData';

export const FloatingActions: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2.5 pointer-events-none">
      {/* Back to top button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="pointer-events-auto p-2.5 sm:p-3 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-[#b68a5c] hover:border-[#b68a5c] shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none mb-1"
          aria-label="Back to Top"
          title="Back to Top"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      )}

      {/* Primary WhatsApp Floating Button */}
      <a
        href={contactInfo.social.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto group flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-2xl shadow-emerald-950/40 hover:shadow-emerald-600/30 transition-all duration-300 hover:scale-105 active:scale-95"
        aria-label="Chat With Us on WhatsApp"
        title="WhatsApp Us"
      >
        <img
          src="/images/social/whatsapp.png"
          alt="WhatsApp"
          className="w-5 h-5 object-contain"
        />
        <span className="font-semibold text-xs tracking-wide">
          WhatsApp Us
        </span>
      </a>
    </div>
  );
};

export default FloatingActions;
