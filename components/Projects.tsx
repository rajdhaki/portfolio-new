import React from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Featured Projects</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
          </div>
          <a 
            href={PORTFOLIO_DATA.socials.find(s => s.platform === 'GitHub')?.url} 
            target="_blank" 
            rel="noreferrer" 
            className="group flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors font-medium border border-slate-700 hover:border-cyan-500/50 px-5 py-2.5 rounded-full"
          >
            View all on GitHub <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PORTFOLIO_DATA.projects.map((project) => (
            <div key={project.id} className="group bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-cyan-500/40 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-900/20 hover:-translate-y-2 flex flex-col h-full">
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-slate-900/50 group-hover:bg-slate-900/30 transition-colors duration-500"></div>
                
                {/* Floating Links */}
                <div className="absolute top-4 right-4 flex gap-3 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-950/90 text-white rounded-full hover:bg-cyan-500 transition-colors shadow-lg" title="View Code">
                      <Github className="h-5 w-5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-950/90 text-white rounded-full hover:bg-cyan-500 transition-colors shadow-lg" title="Live Demo">
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                
                <p className="text-slate-400 mb-6 text-sm leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700/50">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;