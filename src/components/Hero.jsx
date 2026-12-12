import React from 'react';
import { FaArrowRight, FaCheck } from 'react-icons/fa';
import { departments } from '../data/departments';

const CONSULTATION_FORM_URL = 'https://forms.gle/mTWPpPFuYKGcBFZR8';

const Hero = ({ onSelectDepartment }) => {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden bg-gradient-to-b from-[#eaf6ef] via-[#f3f9f6] to-[#ebf6f0]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Clear Positioning & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-blue-700">
              Career Coaching &amp; Placement Training
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.12] text-slate-900 tracking-tight">
              From Campus to{' '}
              <span className="text-blue-600">Corporate Excellence</span>
            </h1>

            <p className="text-slate-600 text-base md:text-lg max-w-xl leading-relaxed">
              Practical placement preparation, hands-on technical training, and structured mock interviews—built for final-year students, fresh graduates, and early-career professionals.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-1">
              <a
                href={CONSULTATION_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-center"
              >
                Book a Consultation
              </a>
              <a href="#programs" className="btn-secondary text-center">
                Explore Courses
              </a>
            </div>

            {/* Grounded Metrics Row */}
            <div className="pt-6 border-t border-[#d2eddb] grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">4+ Yrs</p>
                <p className="text-xs text-slate-600 font-medium mt-0.5">Corporate coaching</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">4 Tracks</p>
                <p className="text-xs text-slate-600 font-medium mt-0.5">Focused departments</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">1-on-1</p>
                <p className="text-xs text-slate-600 font-medium mt-0.5">Mock &amp; resume feedback</p>
              </div>
            </div>
          </div>

          {/* Right Column: Structured 4-Department Readiness Card (visible on mobile & desktop) */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#d2eddb] shadow-lg shadow-slate-900/5">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Structured Roadmap
                  </p>
                  <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                    4 Steps to Offer Readiness
                  </h2>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
                  2026 Batches
                </span>
              </div>

              <div className="space-y-3">
                {departments.map((dept, idx) => (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => onSelectDepartment && onSelectDepartment(dept.id)}
                    className="w-full text-left p-3.5 rounded-2xl bg-[#f7fbf8] hover:bg-blue-50/60 border border-[#dcefe2] hover:border-blue-300 transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer group"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-white border border-[#d2eddb] text-xs font-bold text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="font-bold text-sm text-slate-900 group-hover:text-blue-700 transition-colors truncate">
                          {dept.title}
                        </p>
                        <p className="text-xs text-slate-500 truncate">{dept.description}</p>
                      </div>
                    </div>
                    <FaArrowRight
                      size={11}
                      className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0"
                    />
                  </button>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <FaCheck size={11} className="text-emerald-600" />
                  Live Online Batches
                </span>
                <a
                  href="#stories"
                  className="font-semibold text-blue-600 hover:underline"
                >
                  See placements →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Hiring & Placement Strip */}
        <div className="mt-14 pt-8 border-t border-[#d2eddb] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Candidates recently placed at
          </p>
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            <span className="text-base sm:text-lg font-extrabold tracking-tight text-slate-700">
              Cognizant
            </span>
            <span className="text-base sm:text-lg font-extrabold tracking-tight text-slate-700">
              Virtusa
            </span>
            <span className="text-base sm:text-lg font-extrabold tracking-tight text-slate-700">
              Revolut
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
