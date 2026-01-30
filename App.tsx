
import React, { useState, useEffect } from 'react';
import { Theme, Project } from './types';
import { PROJECTS, MERN_STACK, LAMP_STACK, TOOLS } from './constants';
import { SectionHeading } from './components/SectionHeading';
import { Terminal } from './components/Terminal';
import { ProjectModal } from './components/ProjectModal';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(Theme.DARK);
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => setTheme(prev => prev === Theme.DARK ? Theme.LIGHT : Theme.DARK);

  const isDark = theme === Theme.DARK;

  return (
    <div className={`${isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} min-h-screen transition-colors duration-500`}>
      {/* Background Decor */}
      <div className={`fixed inset-0 pointer-events-none ${isDark ? 'bg-grid' : 'bg-grid-light'}`}></div>
      <div className={`fixed top-0 left-1/4 w-96 h-96 ${isDark ? 'bg-emerald-500/5' : 'bg-emerald-500/10'} blur-[120px] rounded-full`}></div>
      <div className={`fixed bottom-0 right-1/4 w-96 h-96 ${isDark ? 'bg-blue-500/5' : 'bg-blue-500/10'} blur-[120px] rounded-full`}></div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? (isDark ? 'glass py-4 shadow-xl' : 'glass-light py-4 shadow-md') : 'py-6 bg-transparent'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">H</div>
            <span className="font-bold text-lg tracking-tight hidden sm:block">Haaruun.dev</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#about" className="hover:text-emerald-500 transition-colors">About</a>
            <a href="#projects" className="hover:text-emerald-500 transition-colors">Projects</a>
            <a href="#stack" className="hover:text-emerald-500 transition-colors">Stack</a>
            <a href="#contact" className="hover:text-emerald-500 transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-full ${isDark ? 'bg-slate-800 text-yellow-400' : 'bg-white text-slate-600 shadow-sm border border-slate-200'} transition-all hover:scale-110`}
            >
              {isDark ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M16.5 12a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" /></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              )}
            </button>
            <a href="#contact" className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-lg shadow-emerald-500/20 active:scale-95">Hire Me</a>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-20">
        
        {/* Hero Section */}
        <section id="hero" className="container mx-auto px-6 py-20 md:py-32 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fadeIn">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              AVAILABLE FOR NEW OPPORTUNITIES
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
              Hello, I'm <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Haaruun Hassan</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 mb-8 max-w-lg leading-relaxed">
              Software Engineering Student & <span className="text-slate-200">Full-Stack Developer</span> specializing in building scalable web applications.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-xl shadow-emerald-500/25 flex items-center gap-2 group">
                View My Work
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
              <a href="https://github.com" target="_blank" className={`px-8 py-4 rounded-xl font-bold border transition-all flex items-center gap-2 ${isDark ? 'border-slate-800 hover:bg-slate-900' : 'border-slate-200 hover:bg-slate-100'}`}>
                GitHub
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>
              </a>
            </div>
          </div>
          <div className="relative animate-slideIn">
             <div className="absolute -inset-4 bg-emerald-500/20 blur-3xl rounded-full"></div>
             <Terminal />
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="container mx-auto px-6 py-24">
          <SectionHeading 
            title="Beyond the Code" 
            subtitle="I don't just write scripts; I architect solutions." 
          />
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className={`p-8 rounded-3xl ${isDark ? 'bg-slate-900/50' : 'bg-white shadow-xl'} border ${isDark ? 'border-slate-800' : 'border-slate-100'} relative hover:border-emerald-500/30 transition-all`}>
               <p className="text-lg leading-relaxed text-slate-400 mb-6">
                 My journey into software engineering started with a curiosity about how the web works. Today, I'm a dedicated student focusing on <span className="text-emerald-400 font-semibold">MERN</span> and <span className="text-blue-400 font-semibold">LAMP</span> stacks, bridging the gap between legacy reliability and modern scalability.
               </p>
               <p className="text-lg leading-relaxed text-slate-400 mb-6">
                 I believe in continuous growth. Whether it's mastering a new React framework or deep-diving into MySQL performance tuning, I thrive in the space where challenges meet solutions. My goal is to build software that is not just functional, but exceptional.
               </p>
               <div className="flex gap-12 mt-8">
                  <div>
                    <h4 className="text-3xl font-bold text-emerald-500">20+</h4>
                    <span className="text-sm text-slate-500 uppercase tracking-widest mono">Projects Done</span>
                  </div>
                  <div>
                    <h4 className="text-3xl font-bold text-blue-500">2+</h4>
                    <span className="text-sm text-slate-500 uppercase tracking-widest mono">Years Experience</span>
                  </div>
               </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
               {[
                 { title: 'Full Stack', desc: 'Developing both frontend and backend architectures.', icon: '⚡' },
                 { title: 'Database Pro', desc: 'Relational (MySQL) and Document (MongoDB).', icon: '💾' },
                 { title: 'Problem Solver', desc: 'Passionate about algorithms and efficiency.', icon: '🧠' },
                 { title: 'Agile Learner', desc: 'Quickly adapting to new industry standards.', icon: '🚀' }
               ].map((item, i) => (
                 <div key={i} className={`p-6 rounded-2xl ${isDark ? 'bg-slate-900/30' : 'bg-white shadow-lg'} border ${isDark ? 'border-slate-800' : 'border-slate-100'} hover:border-emerald-500/50 hover:shadow-emerald-500/5 transition-all group`}>
                   <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                   <h3 className="font-bold mb-2 group-hover:text-emerald-400 transition-colors">{item.title}</h3>
                   <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section id="stack" className="py-24 relative overflow-hidden">
          <div className="container mx-auto px-6">
            <SectionHeading 
              title="Technical Arsenal" 
              subtitle="Specializing in the dual-stack approach for maximum versatility." 
            />
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* MERN */}
              <div className={`p-10 rounded-3xl ${isDark ? 'bg-slate-900/50' : 'bg-white shadow-xl'} border ${isDark ? 'border-slate-800' : 'border-slate-200'} relative overflow-hidden group`}>
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                   <h2 className="text-8xl font-black mono">MERN</h2>
                </div>
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs">M</span>
                  Modern Ecosystem
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {MERN_STACK.map((tech) => (
                    <div key={tech.name} className={`px-4 py-4 rounded-xl ${isDark ? 'bg-slate-800/50' : 'bg-slate-50'} border border-transparent hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all flex items-center gap-3`}>
                      <div className={`w-2 h-2 rounded-full ${tech.color.replace('text-', 'bg-')}`}></div>
                      <span className="font-semibold">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* LAMP */}
              <div className={`p-10 rounded-3xl ${isDark ? 'bg-slate-900/50' : 'bg-white shadow-xl'} border ${isDark ? 'border-slate-800' : 'border-slate-200'} relative overflow-hidden group`}>
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                   <h2 className="text-8xl font-black mono">LAMP</h2>
                </div>
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs">L</span>
                  Legacy & Reliability
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {LAMP_STACK.map((tech) => (
                    <div key={tech.name} className={`px-4 py-4 rounded-xl ${isDark ? 'bg-slate-800/50' : 'bg-slate-50'} border border-transparent hover:border-blue-500/30 hover:bg-blue-500/5 transition-all flex items-center gap-3`}>
                      <div className={`w-2 h-2 rounded-full ${tech.color.replace('text-', 'bg-')}`}></div>
                      <span className="font-semibold">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-3">
               {TOOLS.map((tool) => (
                 <span key={tool} className={`px-4 py-2 rounded-lg text-sm mono ${isDark ? 'bg-slate-800 text-slate-400' : 'bg-white text-slate-600 shadow-sm'} border ${isDark ? 'border-slate-700' : 'border-slate-100'} hover:border-emerald-500 transition-all cursor-default`}>
                   {tool}
                 </span>
               ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="container mx-auto px-6 py-24">
          <SectionHeading 
            title="Selected Projects" 
            subtitle="A showcase of real-world challenges and how I conquered them." 
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project) => (
              <div key={project.id} className={`group flex flex-col rounded-3xl overflow-hidden ${isDark ? 'bg-slate-900/40' : 'bg-white shadow-xl'} border ${isDark ? 'border-slate-800' : 'border-slate-200'} hover:-translate-y-2 transition-all duration-300`}>
                <div className="relative h-48 overflow-hidden">
                  <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                    {project.tech.slice(0, 3).map(t => (
                      <span key={t} className="px-2 py-1 rounded-md bg-white/10 backdrop-blur-md text-[10px] mono text-white uppercase tracking-tighter">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-8 flex-grow">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-emerald-500 transition-colors">{project.title}</h3>
                  <p className="text-slate-500 text-sm mb-6 line-clamp-2">{project.description}</p>
                  
                  <div className={`mb-6 p-4 rounded-xl ${isDark ? 'bg-slate-800/50' : 'bg-slate-50'} border ${isDark ? 'border-slate-700' : 'border-slate-100'}`}>
                    <h4 className="text-xs font-bold uppercase text-emerald-400 mb-2">Challenge</h4>
                    <p className="text-xs text-slate-400 leading-relaxed italic line-clamp-2">"{project.challenges}"</p>
                  </div>

                  <div className="flex items-center justify-between mt-auto">
                    <button 
                      onClick={() => setSelectedProject(project)}
                      className="text-emerald-500 text-sm font-bold flex items-center gap-1 group/btn hover:underline"
                    >
                      View Details
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </button>
                    <div className="flex gap-4">
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" className="text-slate-500 hover:text-white transition-colors">
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="container mx-auto px-6 py-24">
           <div className={`p-12 rounded-[3rem] ${isDark ? 'bg-slate-900/50' : 'bg-white shadow-2xl'} border ${isDark ? 'border-slate-800' : 'border-slate-200'} relative overflow-hidden`}>
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <svg width="200" height="200" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" /></svg>
              </div>
              <div className="max-w-3xl">
                <span className="mono text-emerald-500 uppercase tracking-widest text-sm font-bold mb-4 block">Formation</span>
                <h2 className="text-4xl font-bold mb-8">Academic Background</h2>
                <div className="space-y-12">
                   <div className="flex gap-6">
                      <div className="flex-shrink-0 w-px bg-emerald-500/30 relative">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-emerald-500"></div>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold mb-1">Bachelor of Science in Software Engineering</h4>
                        <p className="text-emerald-500 mono text-sm mb-4">University of Computer Science • 2021 — Present</p>
                        <p className="text-slate-400">Focusing on algorithms, system design, and large-scale data processing. Consistently maintaining high honors and participating in hackathons.</p>
                      </div>
                   </div>
                   <div className="flex gap-6">
                      <div className="flex-shrink-0 w-px bg-slate-800/30 relative">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-slate-800"></div>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold mb-1">Full-Stack Certification</h4>
                        <p className="text-blue-500 mono text-sm mb-4">Meta Front-End & Back-End Professional • 2023</p>
                        <p className="text-slate-400">Intensive specialization in modern UI frameworks, API development, and deployment orchestration.</p>
                      </div>
                   </div>
                </div>
              </div>
           </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="container mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <SectionHeading title="Let's Connect" subtitle="Open for internships, freelance projects, or just a coffee chat." />
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className={`w-14 h-14 rounded-2xl ${isDark ? 'bg-slate-900' : 'bg-white shadow-lg'} flex items-center justify-center text-emerald-500 shadow-xl shadow-emerald-500/10`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <h4 className="text-slate-500 text-sm uppercase mono tracking-widest mb-1">Email</h4>
                    <p className="text-lg font-bold">hello@haaruun.dev</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className={`w-14 h-14 rounded-2xl ${isDark ? 'bg-slate-900' : 'bg-white shadow-lg'} flex items-center justify-center text-blue-500 shadow-xl shadow-blue-500/10`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16"><path d="M0 1.146C0 .513.513 0 1.146 0h13.708C15.487 0 16 .513 16 1.146v13.708c0 .633-.513 1.146-1.146 1.146H1.146C.513 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H3.395v7.225h1.548zm-1.06-8.203c.532 0 .964-.432.964-.964 0-.533-.432-.964-.964-.964-.533 0-.964.431-.964.964 0 .532.431.964.964.964zm9.935 8.203V9.397c0-2.12-.454-3.751-2.937-3.751-1.193 0-1.993.655-2.319 1.278h-.033V6.169h-1.482v7.225h1.544V10.89c0-1.348.256-2.657 1.92-2.657 1.639 0 1.666 1.532 1.666 2.742v2.41h1.545z"/></svg>
                  </div>
                  <div>
                    <h4 className="text-slate-500 text-sm uppercase mono tracking-widest mb-1">LinkedIn</h4>
                    <p className="text-lg font-bold">linkedin.com/in/haaruun</p>
                  </div>
                </div>
              </div>
            </div>

            <form 
              className={`p-10 rounded-[2.5rem] ${isDark ? 'bg-slate-900/50' : 'bg-white shadow-2xl'} border ${isDark ? 'border-slate-800' : 'border-slate-200'} transition-transform hover:scale-[1.01] duration-500`}
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-2">Name</label>
                  <input type="text" className={`w-full px-4 py-3 rounded-xl border ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'} focus:ring-2 focus:ring-emerald-500 outline-none transition-all`} placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-2">Email</label>
                  <input type="email" className={`w-full px-4 py-3 rounded-xl border ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'} focus:ring-2 focus:ring-emerald-500 outline-none transition-all`} placeholder="john@example.com" />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-500 mb-2">Subject</label>
                <input type="text" className={`w-full px-4 py-3 rounded-xl border ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'} focus:ring-2 focus:ring-emerald-500 outline-none transition-all`} placeholder="Project Inquiry" />
              </div>
              <div className="mb-8">
                <label className="block text-sm font-medium text-slate-500 mb-2">Message</label>
                <textarea rows={4} className={`w-full px-4 py-3 rounded-xl border ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'} focus:ring-2 focus:ring-emerald-500 outline-none transition-all resize-none`} placeholder="Tell me about your project..."></textarea>
              </div>
              <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-xl font-bold transition-all shadow-xl shadow-emerald-500/20 active:scale-[0.98]">
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={`py-12 border-t ${isDark ? 'border-slate-900' : 'border-slate-200'}`}>
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">H</div>
            <span className="font-bold tracking-tight">Haaruun Hassan</span>
          </div>
          
          <div className="text-slate-500 text-sm mono">
            &copy; {new Date().getFullYear()} • Built with React & Tailwind • <span className="text-emerald-500">Available for Hire</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-500 hover:text-emerald-500 transition-colors">Twitter</a>
            <a href="#" className="text-slate-500 hover:text-emerald-500 transition-colors">GitHub</a>
            <a href="#" className="text-slate-500 hover:text-emerald-500 transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>

      {/* Detail Modal */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
        isDark={isDark} 
      />
    </div>
  );
};

export default App;
