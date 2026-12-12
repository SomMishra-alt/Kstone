import React, { useState, useEffect } from 'react';
import { 
  FaQuoteLeft, 
  FaTimes, 
  FaCheckCircle, 
  FaChevronLeft, 
  FaChevronRight, 
  FaExpandAlt 
} from 'react-icons/fa';

const testimonials = [
  // Cognizant
  {
    name: "Silpa Dikhit",
    role: "Placed at Cognizant",
    company: "Cognizant",
    text: "Honestly, this is a moment I'll always remember. Getting an opportunity at Cognizant feels rewarding after all the effort and preparation. I'm excited to begin this new chapter, learn from experienced colleagues, and discover what I can achieve in the years ahead."
  },
  {
    name: "Gayatri Rani Tripathy",
    role: "Placed at Cognizant",
    company: "Cognizant",
    text: "It feels great to finally take this step towards my career. The preparation journey taught me to stay consistent, ask questions, and believe in my abilities. I'm happy about this opportunity at Cognizant and looking forward to learning on the job."
  },
  {
    name: "Subhadra Swain",
    role: "Placed at Cognizant",
    company: "Cognizant",
    text: "Securing an opportunity at Cognizant marks an important milestone in my professional journey. The recruitment process encouraged me to strengthen my technical understanding and communication skills. I look forward to applying what I have learned and continuing to grow."
  },
  {
    name: "Ankita Pradhan",
    role: "Placed at Cognizant",
    company: "Cognizant",
    text: "A goal I've been working towards has become a new beginning. I'm excited to start my professional journey with Cognizant, meet new people, and take on challenges that help me learn. Feeling grateful for this opportunity and ready for what comes next."
  },
  {
    name: "Ria Dash",
    role: "Placed at Cognizant",
    company: "Cognizant",
    text: "The recruitment process gave me a useful chance to reflect on my strengths and areas for improvement. Preparing for technical questions and communicating my ideas helped build my confidence. I'm pleased to have this opportunity with Cognizant and eager to keep learning."
  },
  {
    name: "Biswajit Sahoo",
    role: "Placed at Cognizant",
    company: "Cognizant",
    text: "What a feeling to reach this milestone! The preparation, practice, and small improvements along the way made the journey meaningful. I'm excited to begin at Cognizant, learn new things, and gradually build the skills needed for my career."
  },
  {
    name: "Abhisekh Badajena",
    role: "Placed at Cognizant",
    company: "Cognizant",
    text: "Starting my career at Cognizant is an opportunity I want to make the most of. I'm looking forward to developing my technical abilities, collaborating with others, and understanding how classroom learning translates into real projects and professional responsibilities."
  },
  
  // Virtusa
  {
    name: "Niharika Gouda",
    role: "Placed at Virtusa",
    company: "Virtusa",
    text: "There were moments when the journey felt challenging, but each step gave me something to learn. Receiving an opportunity at Virtusa makes this milestone especially meaningful. I'm grateful for the experience and excited to see how I grow from here."
  },
  {
    name: "Seema Patel",
    role: "Placed at Virtusa",
    company: "Virtusa",
    text: "I'm genuinely happy about this achievement. Preparing for recruitment helped me understand my strengths and identify areas where I could improve. This opportunity at Virtusa feels like a positive start, and I'm looking forward to learning through new experiences."
  },
  {
    name: "Jayashree Jee",
    role: "Placed at Virtusa",
    company: "Virtusa",
    text: "Finally, a new chapter begins! I'm excited about the opportunity to start my professional journey with Virtusa. I hope to explore new technologies, work with talented people, and keep learning something useful every day. It feels great to reach this milestone."
  },
  {
    name: "Amlan Mohanty",
    role: "Placed at Virtusa",
    company: "Virtusa",
    text: "This opportunity with Virtusa is an important step towards my career goals. The selection process gave me useful exposure to technical assessments and problem-solving. I'm looking forward to building practical skills, learning from colleagues, and taking on professional responsibilities."
  },
  {
    name: "Bhagyalaxmi Patra",
    role: "Placed at Virtusa",
    company: "Virtusa",
    text: "Some achievements are difficult to put into words. Getting an opportunity at Virtusa is one of those special moments for me. I'm feeling proud, thankful for the support I've received, and excited to begin this next chapter of my journey."
  },
  {
    name: "Avinash Burma",
    role: "Placed at Virtusa",
    company: "Virtusa",
    text: "The best part of this journey was everything I learned along the way. Preparing and going through the recruitment process helped me become more confident and focused. I'm happy to begin at Virtusa and see what new experiences the role brings."
  },
  {
    name: "Deepak Sahoo",
    role: "Placed at Virtusa",
    company: "Virtusa",
    text: "A new opportunity also brings new responsibilities and goals. I'm excited to join Virtusa, challenge myself, and keep developing the skills needed for a meaningful career. I hope to contribute with curiosity, commitment, and a willingness to learn."
  },

  // Revolut
  {
    name: "Nisha Mahadeo Sonewane",
    role: "Placed at Revolut",
    company: "Revolut",
    text: "This achievement means a lot to me. The effort, learning, and patience that brought me here have made the moment even more special. I'm excited about the opportunity with Revolut and look forward to beginning this next stage of my professional journey."
  },
  {
    name: "Vivkananda Patnayak",
    role: "Placed at Revolut",
    company: "Revolut",
    text: "Happy to share this milestone in my career! The opportunity with Revolut has encouraged me to aim higher and keep improving. I'm looking forward to meeting new people, learning from fresh experiences, and making the most of this next chapter."
  },
  {
    name: "Sahil Mahapatra",
    role: "Placed at Revolut",
    company: "Revolut",
    text: "New company, new people, and new challenges! I'm genuinely excited about the possibility of starting this journey with Revolut. Reaching this milestone feels rewarding, and I'm looking forward to learning, contributing, and growing through the experiences ahead."
  },
  {
    name: "Bighnaraj Dalabehera",
    role: "Placed at Revolut",
    company: "Revolut",
    text: "Looking back, this journey has been about more than reaching a selection milestone. It has reminded me to keep learning, build confidence, and treat setbacks as chances to improve. I'm grateful for this opportunity with Revolut and excited for what lies ahead."
  },
  {
    name: "Rajesh Patra",
    role: "Placed at Revolut",
    company: "Revolut",
    text: "I'm pleased to take this step towards my professional career with Revolut. I see this opportunity as a foundation for developing my skills, gaining practical industry exposure, and learning how to contribute effectively in a collaborative work environment."
  },
  {
    name: "Ashis Deshmukh",
    role: "Placed at Revolut",
    company: "Revolut",
    text: "And here comes a new beginning! I'm excited about this opportunity with Revolut and all the experiences that may come with it. Ready to learn, explore unfamiliar challenges, and make steady progress as I take my first steps into professional life."
  }
];

const getCompanyTrackLabel = (company) => {
  switch (company) {
    case 'Cognizant':
      return 'Placement & Technical Training';
    case 'Virtusa':
      return 'Technical & Assessment Prep';
    case 'Revolut':
      return 'Interview & Career Readiness';
    default:
      return 'Career Coaching Track';
  }
};

const getCompanyBadgeStyle = (company) => {
  switch (company) {
    case 'Cognizant':
      return 'bg-blue-50 border-blue-200 text-blue-700';
    case 'Virtusa':
      return 'bg-amber-50 border-amber-200 text-amber-700';
    case 'Revolut':
      return 'bg-purple-50 border-purple-200 text-purple-700';
    default:
      return 'bg-slate-50 border-slate-200 text-slate-700';
  }
};

const TestimonialCard = ({ testimonial, onSelect }) => (
  <div 
    onClick={() => onSelect(testimonial)}
    className="w-[265px] sm:w-[360px] md:w-[400px] shrink-0 p-5 sm:p-6 md:p-7 rounded-2xl bg-white border border-[#d2eddb] shadow-sm hover:shadow-xl hover:border-emerald-300 hover:-translate-y-1 transition-all duration-300 mr-3.5 sm:mr-5 flex flex-col justify-between select-none cursor-pointer group relative"
  >
    {/* Floating click indicator */}
    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-emerald-50 text-emerald-700 p-1.5 rounded-lg border border-emerald-200 text-xs flex items-center gap-1 shadow-xs">
      <FaExpandAlt size={10} />
      <span className="font-semibold text-[10px]">Expand</span>
    </div>

    <div>
      <div className="flex justify-between items-start mb-4">
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${getCompanyBadgeStyle(testimonial.company)}`}>
          {testimonial.company}
        </span>
        <FaQuoteLeft className="text-emerald-200 text-2xl group-hover:text-emerald-300 transition-colors" />
      </div>
      
      <p className="text-[#2b4c3e] italic mb-6 leading-relaxed text-sm md:text-base line-clamp-3">
        "{testimonial.text}"
      </p>
    </div>

    <div className="flex items-center gap-3.5 pt-4 border-t border-[#eaf6ef]">
      <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-emerald-100 to-teal-100 text-emerald-800 border border-emerald-200/90 flex items-center justify-center font-bold text-sm shrink-0 shadow-xs group-hover:scale-105 transition-transform">
        {testimonial.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="font-bold text-sm md:text-base text-[#0f291e] truncate group-hover:text-emerald-700 transition-colors">
          {testimonial.name}
        </h4>
        <p className="text-xs text-[#527766] font-medium truncate flex items-center gap-1">
          {testimonial.role}
        </p>
      </div>
    </div>
  </div>
);

const SuccessStories = () => {
  const [selectedCompany, setSelectedCompany] = useState('All');
  const [activeModalCandidate, setActiveModalCandidate] = useState(null);

  const filteredTestimonials = selectedCompany === 'All'
    ? testimonials
    : testimonials.filter(t => t.company === selectedCompany);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveModalCandidate(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Previous & Next navigation in modal
  const currentIndex = activeModalCandidate 
    ? filteredTestimonials.findIndex(t => t.name === activeModalCandidate.name)
    : -1;

  const handlePrevCandidate = (e) => {
    e.stopPropagation();
    if (currentIndex > 0) {
      setActiveModalCandidate(filteredTestimonials[currentIndex - 1]);
    } else {
      setActiveModalCandidate(filteredTestimonials[filteredTestimonials.length - 1]);
    }
  };

  const handleNextCandidate = (e) => {
    e.stopPropagation();
    if (currentIndex < filteredTestimonials.length - 1) {
      setActiveModalCandidate(filteredTestimonials[currentIndex + 1]);
    } else {
      setActiveModalCandidate(filteredTestimonials[0]);
    }
  };

  // Queue rows preparation
  const halfLength = Math.ceil(filteredTestimonials.length / 2);
  const queueRow1 = filteredTestimonials.slice(0, halfLength);
  const queueRow2 = filteredTestimonials.slice(halfLength);

  // Duplicate arrays to create continuous infinite loops
  const marqueeItemsRow1 = [...queueRow1, ...queueRow1, ...queueRow1];
  const marqueeItemsRow2 = [...queueRow2, ...queueRow2, ...queueRow2];
  const singleRowMarquee = [...filteredTestimonials, ...filteredTestimonials, ...filteredTestimonials];

  return (
    <section id="stories" className="py-14 sm:py-20 md:py-24 relative overflow-hidden bg-[#f3f9f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 sm:mb-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
              Candidate Outcomes
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Success Stories
            </h2>
            <p className="text-slate-600 max-w-xl text-sm md:text-base leading-relaxed">
              Experiences shared by candidates placed across Cognizant, Virtusa, and Revolut. Click any profile card to read the full story.
            </p>
          </div>
        </div>

        {/* Company Filter Tabs */}
        <div className="flex flex-wrap gap-2.5 mt-8">
          {['All', 'Cognizant', 'Virtusa', 'Revolut'].map((company) => (
            <button
              key={company}
              onClick={() => setSelectedCompany(company)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 cursor-pointer select-none active:scale-95 active:translate-y-0.5 hover:-translate-y-0.5 ${
                selectedCompany === company 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30 border border-blue-700' 
                  : 'bg-white text-slate-600 border border-[#d2eddb] hover:text-slate-900 hover:border-blue-300 shadow-xs'
              }`}
            >
              {company} {company === 'All' ? `(${testimonials.length})` : `(${testimonials.filter(t => t.company === company).length})`}
            </button>
          ))}
        </div>
      </div>

      {/* QUEUE MODE (Infinite Moving Format) */}
      <div className="relative w-full overflow-hidden py-4 marquee-mask space-y-6">
        {selectedCompany === 'All' ? (
          <>
            {/* Row 1: Moving Left */}
            <div className="animate-queue-left flex">
              {marqueeItemsRow1.map((testimonial, idx) => (
                <TestimonialCard 
                  key={`row1-${testimonial.name}-${idx}`} 
                  testimonial={testimonial} 
                  onSelect={setActiveModalCandidate}
                />
              ))}
            </div>

            {/* Row 2: Moving Right */}
            <div className="animate-queue-right flex">
              {marqueeItemsRow2.map((testimonial, idx) => (
                <TestimonialCard 
                  key={`row2-${testimonial.name}-${idx}`} 
                  testimonial={testimonial} 
                  onSelect={setActiveModalCandidate}
                />
              ))}
            </div>
          </>
        ) : (
          /* Single filtered stream moving smoothly */
          <div className="animate-queue-left flex">
            {singleRowMarquee.map((testimonial, idx) => (
              <TestimonialCard 
                key={`single-${testimonial.name}-${idx}`} 
                testimonial={testimonial} 
                onSelect={setActiveModalCandidate}
              />
            ))}
          </div>
        )}

        <div className="text-center pt-4">
          <span className="text-xs font-medium text-slate-500">
            Click any card to read the full testimonial · Hover to pause
          </span>
        </div>
      </div>

      {/* POPUP MODAL: EXPANDED CANDIDATE PROFILE DETAILS */}
      {activeModalCandidate && (
        <div 
          onClick={() => setActiveModalCandidate(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/55 backdrop-blur-md animate-fade-in"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#d2eddb] relative animate-modal-scale flex flex-col max-h-[90vh] overflow-y-auto"
          >
            {/* Top Close Button */}
            <button 
              onClick={() => setActiveModalCandidate(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 flex items-center justify-center transition-all cursor-pointer focus:outline-none"
              aria-label="Close modal"
            >
              <FaTimes size={15} />
            </button>

            {/* Candidate Header */}
            <div className="flex items-start gap-4 mb-6 pr-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xl flex items-center justify-center shadow-lg shadow-blue-500/25 shrink-0">
                {activeModalCandidate.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className={`inline-block px-3 py-0.5 rounded-full text-xs font-bold border ${getCompanyBadgeStyle(activeModalCandidate.company)}`}>
                    {activeModalCandidate.company}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    <FaCheckCircle size={10} className="text-emerald-600" /> Placement Milestone
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
                  {activeModalCandidate.name}
                </h3>
                <p className="text-sm font-semibold text-blue-600">
                  {activeModalCandidate.role}
                </p>
              </div>
            </div>

            {/* Testimonial Quote in Detailed View */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 mb-6 relative">
              <FaQuoteLeft className="text-blue-500/15 text-4xl absolute top-4 right-4 pointer-events-none" />
              <p className="text-slate-700 leading-relaxed text-base italic relative z-10">
                "{activeModalCandidate.text}"
              </p>
            </div>

            {/* Key Information Badges */}
            <div className="grid grid-cols-2 gap-3 mb-6 text-xs font-medium">
              <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200">
                <span className="text-slate-500 block mb-0.5">Company</span>
                <span className="text-slate-900 font-bold text-sm">{activeModalCandidate.company}</span>
              </div>
              <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200">
                <span className="text-slate-500 block mb-0.5">Preparation Focus</span>
                <span className="text-slate-900 font-bold text-sm">
                  {getCompanyTrackLabel(activeModalCandidate.company)}
                </span>
              </div>
            </div>

            {/* Modal Bottom Actions & Candidate Switcher */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevCandidate}
                  className="w-9 h-9 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95"
                  title="Previous Candidate"
                >
                  <FaChevronLeft size={12} />
                </button>
                <button
                  onClick={handleNextCandidate}
                  className="w-9 h-9 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95"
                  title="Next Candidate"
                >
                  <FaChevronRight size={12} />
                </button>
                <span className="text-xs text-slate-500 font-medium ml-1">
                  {currentIndex + 1} of {filteredTestimonials.length}
                </span>
              </div>

              <button
                onClick={() => setActiveModalCandidate(null)}
                className="btn-secondary py-1.5 px-5 text-xs"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SuccessStories;