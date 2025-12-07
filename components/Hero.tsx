import React from 'react';
import { ArrowRight, Github, Linkedin, Twitter, Download, MousePointerClick } from 'lucide-react';
import { PORTFOLIO_DATA } from '../constants';

const Hero: React.FC = () => {
  const scrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-96 h-96 bg-cyan-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-20 w-96 h-96 bg-blue-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center gap-12 lg:gap-20">
        
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left space-y-8 animate-slide-up z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 text-cyan-400 text-sm font-medium backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Available for freelance work
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
            Hi, I'm <br />
            <span className="text-gradient drop-shadow-lg">{PORTFOLIO_DATA.name}</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed">
            {PORTFOLIO_DATA.tagline}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start pt-2">
            <a 
              href="#projects" 
              onClick={scrollToProjects}
              className="group relative w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] hover:-translate-y-1 active:scale-95"
            >
              View My Work
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a 
              href="#" 
              className="group w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-800/80 hover:bg-slate-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 border border-slate-700 hover:border-slate-500 active:scale-95"
            >
              <Download className="h-5 w-5 group-hover:-translate-y-1 transition-transform" />
              Download CV
            </a>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-6 pt-6 text-slate-400">
            <span className="text-sm font-medium uppercase tracking-wider text-slate-500 mr-2">Follow me</span>
            {PORTFOLIO_DATA.socials.map((social) => {
              const Icon = social.icon === 'Github' ? Github : social.icon === 'Linkedin' ? Linkedin : Twitter;
              return (
                <a 
                  key={social.platform} 
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 rounded-full hover:bg-slate-800 hover:text-cyan-400 transition-all duration-300 transform hover:scale-110 border border-transparent hover:border-slate-700"
                  aria-label={social.platform}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Image/Avatar */}
        <div className="flex-1 relative animate-fade-in delay-200">
          <div className="relative w-64 h-64 md:w-96 md:h-96 mx-auto animate-float">
            {/* Glow effect behind image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-full blur-[60px] opacity-40 animate-pulse-slow"></div>
            
            {/* The Image Container */}
            <div className="relative w-full h-full p-2 rounded-full border-2 border-slate-700/50 backdrop-blur-sm bg-slate-900/30">
              <img 
                src={PORTFOLIO_DATA.avatarUrl} 
                alt={PORTFOLIO_DATA.name} 
                className="w-full h-full object-cover rounded-full border-4 border-slate-800 shadow-2xl"
              />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 bg-slate-800 p-4 rounded-2xl shadow-xl border border-slate-700 flex items-center gap-3 animate-bounce-slow">
                <div className="bg-green-500/20 p-2 rounded-lg">
                  <MousePointerClick className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Experience</p>
                  <p className="text-sm font-bold text-white">3+ Years</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce text-slate-500">
        <span className="text-xs mb-2 tracking-widest uppercase opacity-70">Scroll</span>
        <div className="w-1 h-12 rounded-full bg-gradient-to-b from-transparent via-slate-500 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;