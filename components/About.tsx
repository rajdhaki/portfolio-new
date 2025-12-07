import React from 'react';
import { PORTFOLIO_DATA } from '../constants';
import { Award, Code, Users, Clock } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: Clock, label: "Years Experience", value: "3+" },
    { icon: Code, label: "Projects Completed", value: "20+" },
    { icon: Users, label: "Happy Clients", value: "10+" },
    { icon: Award, label: "Certifications", value: "5+" },
  ];

  return (
    <section id="about" className="py-24 bg-slate-950 relative border-t border-slate-900">
       {/* Ambient Light */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-900/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
         <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">About Me</h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="glass-card rounded-3xl p-8 md:p-12 shadow-2xl">
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed text-center max-w-3xl mx-auto">
            {PORTFOLIO_DATA.about}
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {stats.map((stat, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-cyan-500/30 transition-all duration-300 hover:bg-slate-800 group text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">{stat.value}</div>
                <div className="text-sm text-slate-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;