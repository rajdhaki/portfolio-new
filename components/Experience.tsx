import React from 'react';
import { Calendar, Briefcase } from 'lucide-react';
import { PORTFOLIO_DATA } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-slate-900 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Work Experience</h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
        </div>

        <div className="space-y-16 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-cyan-500/20 before:via-cyan-500 before:to-cyan-500/20">
          {PORTFOLIO_DATA.experience.map((exp, index) => (
            <div key={exp.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              
              {/* Timeline Dot */}
              <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-slate-900 bg-slate-800 group-hover:bg-cyan-500 transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.3)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Briefcase className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
              </div>
              
              {/* Content Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-8 bg-slate-800/50 backdrop-blur-sm rounded-3xl border border-slate-700 shadow-xl hover:border-cyan-500/40 hover:shadow-cyan-900/10 transition-all duration-300 group-hover:-translate-y-1">
                <div className="flex flex-col mb-4">
                  <h3 className="font-bold text-xl text-white group-hover:text-cyan-400 transition-colors">{exp.role}</h3>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-slate-300 font-medium">{exp.company}</span>
                    <span className="flex items-center text-xs font-bold text-cyan-400 bg-cyan-950/50 px-3 py-1 rounded-full border border-cyan-500/20">
                      <Calendar className="w-3 h-3 mr-1.5" />
                      {exp.period}
                    </span>
                  </div>
                </div>
                
                <ul className="space-y-3">
                  {exp.description.map((point, i) => (
                    <li key={i} className="text-slate-400 text-sm leading-relaxed flex items-start group-hover:text-slate-300 transition-colors">
                      <span className="mr-3 mt-2 w-1.5 h-1.5 bg-cyan-500 rounded-full flex-shrink-0 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;