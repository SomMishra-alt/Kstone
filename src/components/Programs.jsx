import React from 'react';
import { departments } from '../data/departments';
import DepartmentIcon from './DepartmentIcon';

const Programs = ({ onSelectDepartment }) => {
  return (
    <section id="programs" className="py-14 sm:py-20 md:py-24 relative bg-[#ebf6f0]/60 border-y border-[#d2eddb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12 md:mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
            Training Departments
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Courses Offered
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Choose a dedicated department to view the full curriculum, program outcomes, and batch registration link.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((course) => (
            <div 
              key={course.id} 
              onClick={() => onSelectDepartment(course.id)}
              className={`bg-white p-7 rounded-2xl flex flex-col justify-between border border-[#d2eddb] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer group ${course.glowColor}`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${course.badgeColor}`}>
                    {course.department}
                  </span>
                  <div className={`w-11 h-11 rounded-xl ${course.iconBg} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                    <DepartmentIcon iconKey={course.iconKey} size={22} className={course.iconColorClass} />
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-2.5 text-slate-900 group-hover:text-blue-600 transition-colors">
                  {course.title}
                </h3>
                
                <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
                  {course.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#eaf6ef] flex items-center justify-between">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectDepartment(course.id);
                  }}
                  className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center gap-2 group-hover:gap-3 active:translate-x-1 select-none transition-all duration-150 cursor-pointer"
                >
                  Explore &amp; Register <span className="text-lg">→</span>
                </button>
                <span className="text-xs font-medium text-slate-400">{course.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
