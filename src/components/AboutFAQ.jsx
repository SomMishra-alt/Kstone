import React, { useState } from 'react';
import { FaChevronDown, FaUserGraduate, FaBriefcase, FaCheck } from 'react-icons/fa';

const CONSULTATION_FORM_URL = 'https://forms.gle/mTWPpPFuYKGcBFZR8';

const FAQS = [
  {
    question: 'Who should join K Stone Consultant programs?',
    answer:
      'Our tracks are built for two groups: pre-final and final-year students or fresh graduates preparing for campus and off-campus drives, and early-career professionals looking to sharpen technical depth, communication, and interview performance.'
  },
  {
    question: 'How do I register for a specific department?',
    answer:
      'Click any card under Courses Offered to open that department’s dedicated page, review its modules and outcomes, and click Register Now. You can also book a general 1-on-1 consultation if you are unsure which track fits best.'
  },
  {
    question: 'How are the training sessions conducted?',
    answer:
      'All sessions across every department are conducted live online, featuring interactive cohorts, real-time doubt clearing, and flexible schedules for college students and working candidates.'
  },
  {
    question: 'Do you include mock interviews and resume reviews?',
    answer:
      'Yes. Both Career Development (Department 3) and Interview Preparation Courses (Department 4) include 1-on-1 ATS resume reviews, LinkedIn feedback, group discussion clinics, and scored mock interviews.'
  },
  {
    question: 'What happens after I submit the consultation form?',
    answer:
      'Our team reviews your academic background and target roles, then reaches out to schedule a short diagnostic discussion and recommend the right batch and department track.'
  }
];

const AUDIENCE_TRACKS = [
  {
    title: 'For Students & Fresh Graduates',
    icon: FaUserGraduate,
    iconStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    points: [
      'Company-pattern aptitude & reasoning drills',
      'Core coding foundations (Python, Java, SQL & Web)',
      'First-job resume crafting & GD confidence'
    ]
  },
  {
    title: 'For Working Professionals',
    icon: FaBriefcase,
    iconStyle: 'bg-blue-50 text-blue-700 border-blue-200',
    points: [
      'Targeted technical upskilling (AI/ML, Data Science, Full-Stack)',
      'Executive communication & LinkedIn positioning',
      'Panel mock interviews & role-transition strategy'
    ]
  }
];

const AboutFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-14 sm:py-20 md:py-24 bg-[#ebf6f0]/60 border-t border-[#d2eddb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Mentorship Approach */}
          <div className="lg:col-span-5 min-w-0 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
                Our Coaching Approach
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                Built around real hiring standards
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Instead of generic theory, K Stone Consultant focuses on what recruiters actually test: timed problem-solving, clean project communication, and calm interview execution.
              </p>
            </div>

            <div className="space-y-4">
              {AUDIENCE_TRACKS.map((track) => {
                const Icon = track.icon;
                return (
                  <div
                    key={track.title}
                    className="bg-white rounded-2xl p-5 border border-[#d2eddb] shadow-xs"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${track.iconStyle}`}>
                        <Icon size={16} />
                      </div>
                      <h3 className="font-bold text-slate-900 text-base">{track.title}</h3>
                    </div>
                    <ul className="space-y-2">
                      {track.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                          <FaCheck size={11} className="text-emerald-600 mt-1 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <a
                href={CONSULTATION_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                Schedule a Free Consultation
              </a>
            </div>
          </div>

          {/* Right: FAQ Accordion */}
          <div className="lg:col-span-7 min-w-0">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
                Common Questions
              </p>
              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="bg-white rounded-2xl border border-[#d2eddb] shadow-xs overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full text-left px-6 py-4.5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/70 transition-colors"
                    >
                      <span className="font-bold text-sm sm:text-base text-slate-900">
                        {item.question}
                      </span>
                      <FaChevronDown
                        size={13}
                        className={`text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-blue-600' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-100">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutFAQ;
