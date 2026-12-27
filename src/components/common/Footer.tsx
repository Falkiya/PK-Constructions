import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, Clock } from 'lucide-react';
import { contactInfo, socialLinks } from '../../data/companyData';

const SocialIcon: React.FC<{ name: string }> = ({ name }) => {
  switch (name) {
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case 'X (Twitter)':
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
          <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
        </svg>
      );
    default:
      return null;
  }
};

export const Footer: React.FC = () => {
  const location = useLocation();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (location.pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navLinks = [
    { label: 'Home', href: '/', id: 'hero' },
    { label: 'About', href: '/#about', id: 'about' },
    { label: 'Projects', href: '/#projects', id: 'projects' },
    { label: 'Amenities', href: '/#amenities', id: 'amenities' },
    { label: 'Location', href: '/#location', id: 'location' },
    { label: 'Enquiry', href: '/#enquiry', id: 'enquiry' },
  ];

  return (
    <footer className="bg-[#07111e] text-slate-300 pt-12 pb-20 sm:pb-24 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pb-10 border-b border-slate-800/80">
          {/* Logo & Tagline */}
          <Link
            to="/"
            onClick={(e) => scrollToSection(e, 'hero')}
            className="flex items-center gap-3 group text-left"
          >
            <img
              src="/images/pk-developers-logo-horizontal-dark.png"
              alt="PK Developers — Building Spaces • Creating Futures"
              className="h-10 sm:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </Link>

          {/* Navigation Links */}
          <nav className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.id)}
                className="text-slate-300 hover:text-[#b68a5c] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Media Links */}
          <div className="flex items-center gap-2.5">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.name}
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 hover:text-white hover:border-[#b68a5c] flex items-center justify-center hover:scale-110 transition-all duration-200"
              >
                <SocialIcon name={social.name} />
              </a>
            ))}
          </div>
        </div>

        {/* Office Address & Timings Strip */}
        <div className="py-6 border-b border-slate-800/80 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300">
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#b68a5c] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-white block mb-0.5">Corporate Office</span>
              <span className="text-slate-300">{contactInfo.address}</span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-[#b68a5c] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-white block mb-0.5">Office Timings</span>
              <span className="text-slate-300">{contactInfo.businessHours}</span>
            </div>
          </div>
        </div>

        {/* Bottom bar with copyright and Dream Click Growth Solutions badge */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© PK Developers. All rights reserved.</p>

          <div className="flex items-center gap-3">
            <span className="text-slate-400 font-medium">Website built by</span>
            <a
              href="https://dreamclick.in"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center"
              title="Dream Click Growth Solutions — We Build Digital Possibilities"
            >
              <img
                src="/images/dream-click-logo.png"
                alt="Dream Click Growth Solutions — We Build Digital Possibilities"
                className="h-8 sm:h-9 w-auto object-contain block brightness-105 contrast-125 grayscale invert mix-blend-screen opacity-60 group-hover:opacity-85 transition-opacity duration-200"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
