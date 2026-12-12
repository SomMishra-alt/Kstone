import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import BrandLogo from './BrandLogo';

const CONSULTATION_FORM_URL = 'https://forms.gle/mTWPpPFuYKGcBFZR8';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'programs', label: 'Courses' },
  { id: 'stories', label: 'Placements' },
  { id: 'faq', label: 'About & FAQ' }
];

const Navbar = ({ onNavigateSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (onNavigateSection) {
      onNavigateSection(sectionId);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || mobileMenuOpen ? 'glass-panel py-3 sm:py-3.5 shadow-sm' : 'bg-transparent py-4 sm:py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center gap-3">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="focus:outline-none min-w-0"
        >
          <BrandLogo sizeClass="w-8 h-8 md:w-9 md:h-9" textSizeClass="text-base sm:text-lg md:text-xl whitespace-nowrap" />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className="hover:text-blue-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CONSULTATION_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary py-2 px-5 text-sm"
          >
            Book Consultation
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-xl text-slate-700 hover:text-slate-900 p-2 focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#f3f9f6]/98 backdrop-blur-xl border-t border-[#d2eddb] px-6 py-6 flex flex-col gap-4 text-base font-semibold text-slate-700 shadow-xl animate-fade-in">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className="hover:text-blue-600 transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CONSULTATION_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="btn-primary text-center py-2.5 px-5 text-sm mt-2"
          >
            Book Consultation
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
