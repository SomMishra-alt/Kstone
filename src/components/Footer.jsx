import React, { useState, useEffect } from 'react';
import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaClock,
  FaGlobe,
  FaExternalLinkAlt,
  FaTimes,
  FaShieldAlt,
  FaFileContract
} from 'react-icons/fa';
import BrandLogo from './BrandLogo';

const CONSULTATION_FORM_URL = 'https://forms.gle/mTWPpPFuYKGcBFZR8';
const ADMIN_EMAIL = 'admin@kstoneconsultancy.com';
const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(ADMIN_EMAIL)}&su=${encodeURIComponent('Consultation Inquiry - K Stone Consultant')}`;
const LINKEDIN_URL = 'https://www.linkedin.com/company/kstoneconsulting/';
const CONTACT_PHONE = '7077287767';

const LEGAL_DOCUMENTS = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How K Stone Consultant collects, uses, and protects your information',
    lastUpdated: 'December 2026',
    icon: FaShieldAlt,
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'When you book a consultation through our consultation form or contact us directly, we may collect personal details you voluntarily provide—such as your full name, email address, phone number, educational background, career experience, and training interests.'
      },
      {
        heading: '2. How We Use Your Information',
        body: 'We use your details solely to schedule career consultations, recommend relevant tracks across Placement Training, Technical Training, Career Development, and Interview Preparation Courses, and respond to your inquiries.'
      },
      {
        heading: '3. Candidate Success Stories',
        body: 'Placement stories and testimonials displayed on our website highlight real candidate milestones. If you are a featured candidate and wish to update or remove your testimonial, please reach out and we will honor your request promptly.'
      },
      {
        heading: '4. Data Protection & Third-Party Links',
        body: 'We do not sell, rent, or trade your personal information. Consultation bookings are submitted via Google Forms, which is also subject to Google’s privacy practices. We restrict access to your contact details strictly to authorized team members.'
      },
      {
        heading: '5. Your Rights & Contact',
        body: 'You may request access to, correction of, or deletion of your personal information at any time by emailing us at admin@kstoneconsultancy.com.'
      }
    ]
  },
  terms: {
    title: 'Terms of Service',
    subtitle: 'Guidelines for using K Stone Consultant services and website',
    lastUpdated: 'December 2026',
    icon: FaFileContract,
    sections: [
      {
        heading: '1. Acceptance of Terms',
        body: 'By accessing the K Stone Consultant website, booking a consultation, or participating in any of our coaching programs, you agree to comply with these Terms of Service.'
      },
      {
        heading: '2. Coaching & Training Programs',
        body: 'K Stone Consultant offers structured training and career mentorship across Placement Training, Technical Training, Career Development, and Interview Preparation Courses. Curriculum topics, schedules, and session formats may be updated from time to time to match industry standards.'
      },
      {
        heading: '3. Career Outcomes',
        body: 'Our coaching, technical workshops, and mock interviews are designed to improve your readiness and confidence for corporate recruitment. Final hiring decisions rest solely with prospective employers, and specific job offers or salary packages are not guaranteed.'
      },
      {
        heading: '4. Intellectual Property',
        body: 'All website content, training materials, study guides, and branding belong to K Stone Consultant. Enrolled candidates may use provided materials for personal learning only and may not copy, resell, or redistribute them without prior written permission.'
      },
      {
        heading: '5. User Conduct',
        body: 'You agree to provide accurate details when booking consultations and to maintain professional, respectful conduct during one-on-one coaching, group discussions, and mock interview sessions.'
      },
      {
        heading: '6. Contact Information',
        body: 'If you have questions about these Terms of Service, please contact us at admin@kstoneconsultancy.com.'
      }
    ]
  }
};

const Footer = ({ onNavigateSection }) => {
  const [activeDocKey, setActiveDocKey] = useState(null);
  const activeDoc = activeDocKey ? LEGAL_DOCUMENTS[activeDocKey] : null;
  const ActiveIcon = activeDoc?.icon;

  const handleNavClick = (e, sectionId) => {
    if (!onNavigateSection) return;
    e.preventDefault();
    onNavigateSection(sectionId);
  };

  useEffect(() => {
    if (!activeDocKey) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveDocKey(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDocKey]);

  return (
    <footer id="contact" className="border-t border-[#cde8d6] bg-[#e6f4ec] pt-12 sm:pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, 'home')}
              className="inline-block mb-4 focus:outline-none"
            >
              <BrandLogo sizeClass="w-8 h-8" textSizeClass="text-xl" />
            </a>
            <p className="text-slate-600 mb-6 max-w-sm leading-relaxed text-sm">
              Practical placement coaching and technical mentorship for fresh graduates and working professionals preparing for competitive corporate interviews.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={CONSULTATION_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary py-2 px-5 text-xs gap-2"
              >
                Book Consultation <FaExternalLinkAlt size={10} />
              </a>
              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary py-2 px-5 text-xs gap-2"
              >
                <FaEnvelope size={11} /> Email Us
              </a>
              {LINKEDIN_URL && (
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary py-2 px-4 text-xs gap-2"
                  aria-label="K Stone Consultant on LinkedIn"
                >
                  <FaLinkedin size={13} className="text-[#0A66C2]" /> LinkedIn
                </a>
              )}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 text-base mb-5">Quick Links</h4>
            <ul className="space-y-3 text-slate-600 text-sm font-medium">
              <li><a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="hover:text-blue-600 transition-colors">Home</a></li>
              <li><a href="#programs" onClick={(e) => handleNavClick(e, 'programs')} className="hover:text-blue-600 transition-colors">Courses Offered</a></li>
              <li><a href="#stories" onClick={(e) => handleNavClick(e, 'stories')} className="hover:text-blue-600 transition-colors">Success Stories</a></li>
              <li><a href="#faq" onClick={(e) => handleNavClick(e, 'faq')} className="hover:text-blue-600 transition-colors">About &amp; FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 text-base mb-5">Contact &amp; Support</h4>
            <ul className="space-y-4 text-slate-600 text-sm font-medium">
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-blue-600 mt-1 shrink-0" />
                <a
                  href={GMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 transition-colors break-all"
                >
                  {ADMIN_EMAIL}
                </a>
              </li>
              {CONTACT_PHONE && (
                <li className="flex items-start gap-3">
                  <FaPhone className="text-blue-600 mt-1 shrink-0" />
                  <a
                    href={`tel:${CONTACT_PHONE.replace(/\s+/g, '')}`}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {CONTACT_PHONE}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3">
                <FaGlobe className="text-blue-600 mt-1 shrink-0" />
                <span>Live Online Mentoring</span>
              </li>
              <li className="flex items-start gap-3">
                <FaClock className="text-blue-600 mt-1 shrink-0" />
                <span>Mon – Sat, 9:00 AM – 7:00 PM IST</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-[#cee8d7] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600 font-medium">
          <p>&copy; {new Date().getFullYear()} K Stone Consultant. All rights reserved.</p>
          <div className="flex gap-6">
            <button
              type="button"
              onClick={() => setActiveDocKey('privacy')}
              className="hover:text-blue-600 transition-colors cursor-pointer underline-offset-4 hover:underline"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveDocKey('terms')}
              className="hover:text-blue-600 transition-colors cursor-pointer underline-offset-4 hover:underline"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {/* Legal Policy Modal */}
      {activeDoc && (
        <div
          onClick={() => setActiveDocKey(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-md animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#d2eddb] relative animate-modal-scale flex flex-col max-h-[88vh]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveDocKey(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 flex items-center justify-center transition-all cursor-pointer focus:outline-none"
              aria-label="Close legal dialog"
            >
              <FaTimes size={15} />
            </button>

            {/* Modal Header */}
            <div className="flex items-start gap-4 mb-5 pr-10 shrink-0">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-500/25 shrink-0">
                {ActiveIcon && <ActiveIcon size={20} />}
              </div>
              <div>
                <span className="inline-block text-[11px] font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full mb-1">
                  Updated {activeDoc.lastUpdated}
                </span>
                <h3 id="legal-modal-title" className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {activeDoc.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  {activeDoc.subtitle}
                </p>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto pr-2 space-y-4 my-2">
              {activeDoc.sections.map((section) => (
                <div
                  key={section.heading}
                  className="bg-[#f8fcf9] rounded-2xl p-4 sm:p-5 border border-[#dcefe2]"
                >
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base mb-1.5">
                    {section.heading}
                  </h4>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="pt-4 mt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setActiveDocKey(activeDocKey === 'privacy' ? 'terms' : 'privacy')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
              >
                {activeDocKey === 'privacy' ? 'Read Terms of Service →' : 'Read Privacy Policy →'}
              </button>

              <button
                type="button"
                onClick={() => setActiveDocKey(null)}
                className="btn-secondary py-1.5 px-5 text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
