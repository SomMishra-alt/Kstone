import React, { useState } from 'react';
import {
  FaArrowLeft,
  FaCheckCircle,
  FaClock,
  FaLaptop,
  FaUserGraduate,
  FaExternalLinkAlt,
  FaArrowRight
} from 'react-icons/fa';
import { departments } from '../data/departments';
import DepartmentIcon from './DepartmentIcon';

const CONSULTATION_FORM_URL = 'https://forms.gle/mTWPpPFuYKGcBFZR8';

const DepartmentPage = ({ department, onBack, onSelectDepartment }) => {
  const [showPendingNotice, setShowPendingNotice] = useState(false);

  const otherDepartments = departments.filter((d) => d.id !== department.id);

  const renderRegisterButton = (label, extraClasses = '') => {
    if (department.formUrl) {
      return (
        <a
          href={department.formUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn-primary gap-2.5 ${extraClasses}`}
        >
          {label} <FaExternalLinkAlt size={13} />
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() => setShowPendingNotice(true)}
        className={`btn-primary gap-2.5 ${extraClasses}`}
      >
        {label} <FaExternalLinkAlt size={13} />
      </button>
    );
  };

  return (
    <main className="pt-24 sm:pt-28 pb-16 sm:pb-20 min-h-screen bg-gradient-to-b from-[#eaf6ef] via-[#f3f9f6] to-[#ebf6f0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Back Navigation */}
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors mb-6 sm:mb-8 cursor-pointer group"
        >
          <FaArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
          Back to Courses Offered
        </button>

        {/* Department Hero Card */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 md:p-12 border border-[#d2eddb] shadow-xl shadow-slate-900/5 mb-8 sm:mb-10 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-200/25 rounded-full blur-[90px] pointer-events-none"></div>

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className={`px-3.5 py-1 rounded-full text-xs font-bold border ${department.badgeColor}`}>
                {department.department}
              </span>
              <div className={`w-10 h-10 rounded-xl ${department.iconBg} flex items-center justify-center`}>
                <DepartmentIcon iconKey={department.iconKey} size={20} className={department.iconColorClass} />
              </div>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-3 sm:mb-4">
              {department.title}
            </h1>

            <p className="text-base sm:text-lg font-medium text-blue-700 mb-4">
              {department.tagline}
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl mb-8">
              {department.overview}
            </p>

            {/* Quick Info Chips */}
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <div className="bg-[#f4faf6] border border-[#d2eddb] rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#d2eddb] flex items-center justify-center text-blue-600 shrink-0">
                  <FaClock size={16} />
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Duration</span>
                  <span className="text-sm font-bold text-slate-900">{department.duration}</span>
                </div>
              </div>

              <div className="bg-[#f4faf6] border border-[#d2eddb] rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#d2eddb] flex items-center justify-center text-blue-600 shrink-0">
                  <FaLaptop size={16} />
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Format</span>
                  <span className="text-sm font-bold text-slate-900">{department.mode}</span>
                </div>
              </div>

              <div className="bg-[#f4faf6] border border-[#d2eddb] rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#d2eddb] flex items-center justify-center text-blue-600 shrink-0">
                  <FaUserGraduate size={16} />
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Ideal For</span>
                  <span className="text-sm font-bold text-slate-900">{department.idealFor}</span>
                </div>
              </div>
            </div>

            {/* Register Action Row */}
            <div className="flex flex-wrap items-center gap-4">
              {renderRegisterButton('Register Now')}

              <a
                href={CONSULTATION_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                Book a Consultation
              </a>
            </div>

            {/* Notice shown only until department-specific Google Form URL is added */}
            {!department.formUrl && showPendingNotice && (
              <div className="mt-5 p-4 rounded-2xl bg-blue-50/90 border border-blue-200 text-sm text-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span>
                  The dedicated Google Form link for <strong>{department.title}</strong> will be attached here soon. You can still submit your interest via our general consultation form right now.
                </span>
                <a
                  href={CONSULTATION_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 font-semibold hover:underline shrink-0 inline-flex items-center gap-1.5"
                >
                  Open Form <FaExternalLinkAlt size={11} />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Curriculum & Outcomes Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-14">
          {/* Curriculum Modules */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-5">
              What You Will <span className="heading-gradient">Learn</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {department.modules.map((mod, idx) => (
                <div
                  key={mod.title}
                  className="bg-white rounded-2xl p-6 border border-[#d2eddb] shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-200"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold flex items-center justify-center mb-4">
                    0{idx + 1}
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">{mod.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{mod.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Outcomes Panel */}
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-5">
              Program <span className="heading-gradient">Outcomes</span>
            </h2>
            <div className="bg-white rounded-2xl p-6 border border-[#d2eddb] shadow-sm space-y-4">
              {department.outcomes.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <FaCheckCircle className="text-emerald-600 mt-1 shrink-0" size={16} />
                  <p className="text-slate-700 text-sm leading-relaxed font-medium">{item}</p>
                </div>
              ))}

              <div className="pt-4 mt-4 border-t border-[#eaf6ef]">
                {renderRegisterButton(`Register for ${department.department}`, 'w-full text-sm')}
              </div>
            </div>
          </div>
        </div>

        {/* Explore Other Departments */}
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 mb-5">
            Explore Other Departments
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {otherDepartments.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onSelectDepartment(other.id)}
                className="text-left bg-white p-6 rounded-2xl border border-[#d2eddb] shadow-sm hover:shadow-lg hover:border-blue-300 hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${other.badgeColor}`}>
                      {other.department}
                    </span>
                    <DepartmentIcon iconKey={other.iconKey} size={18} className={other.iconColorClass} />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base mb-1.5 group-hover:text-blue-600 transition-colors">
                    {other.title}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed mb-4">
                    {other.description}
                  </p>
                </div>
                <span className="text-xs font-semibold text-blue-600 inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                  View Department <FaArrowRight size={10} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default DepartmentPage;
