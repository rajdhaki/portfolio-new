import React, { useState } from 'react';
import { Mail, MapPin, Send, MessageSquare } from 'lucide-react';
import { PORTFOLIO_DATA } from '../constants';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Message sent successfully!');
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.id]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Info Side */}
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Let's Work Together</h2>
            <p className="text-slate-400 text-lg mb-12 max-w-lg leading-relaxed">
              Have a project in mind? I'm always open to discussing product design work, partnership opportunities, or just having a chat about tech.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 text-cyan-400 shadow-lg group-hover:scale-110 group-hover:border-cyan-500/30 transition-all duration-300">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1 text-lg">Email Me</h4>
                  <a href={`mailto:${PORTFOLIO_DATA.email}`} className="text-slate-400 hover:text-cyan-400 transition-colors text-lg">
                    {PORTFOLIO_DATA.email}
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-6 group">
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 text-cyan-400 shadow-lg group-hover:scale-110 group-hover:border-cyan-500/30 transition-all duration-300">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1 text-lg">Location</h4>
                  <p className="text-slate-400 text-lg">{PORTFOLIO_DATA.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <form className="glass-card p-8 md:p-10 rounded-3xl shadow-2xl relative" onSubmit={handleSubmit}>
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-300 ml-1">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all placeholder:text-slate-600" 
                    placeholder="John Doe" 
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-300 ml-1">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all placeholder:text-slate-600" 
                    placeholder="john@example.com" 
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-semibold text-slate-300 ml-1">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  value={formState.subject}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all placeholder:text-slate-600" 
                  placeholder="Project Inquiry" 
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-slate-300 ml-1">Message</label>
                <textarea 
                  id="message" 
                  rows={4} 
                  value={formState.message}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all placeholder:text-slate-600 resize-none" 
                  placeholder="Tell me about your project..."
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 hover:-translate-y-1 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
              >
                {isSubmitting ? (
                  'Sending...'
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;