import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronDown, Code, Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Menu, X, Zap, Target, Heart, Download, Eye, Briefcase, CheckCircle, Layers, Send, Server, Database, Lock, Gauge, Bug, Blocks } from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isLoading, setIsLoading] = useState(true);
  const [typedText, setTypedText] = useState('');
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentTheme, setCurrentTheme] = useState('neon');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const loadingCompleteRef = useRef(false);

  const texts = ['MERN Stack Architect', 'Full-Stack Engineer', 'API Design Expert', 'Real-time Systems', 'Database Optimizer', 'Problem Solver'];

  const themes = {
    neon: { primary: '#ffffff', secondary: '#d1d5db', glow: 'rgba(255, 255, 255, 0.15)' },
    matrix: { primary: '#e5e7eb', secondary: '#9ca3af', glow: 'rgba(229, 231, 235, 0.15)' },
    cyberpunk: { primary: '#f3f4f6', secondary: '#d1d5db', glow: 'rgba(243, 244, 246, 0.15)' },
    aurora: { primary: '#ffffff', secondary: '#e5e7eb', glow: 'rgba(255, 255, 255, 0.15)' },
    quantum: { primary: '#f9fafb', secondary: '#d1d5db', glow: 'rgba(249, 250, 251, 0.15)' }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      loadingCompleteRef.current = true;
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loadingCompleteRef.current) return;
    
    const currentText = texts[currentTextIndex];
    if (typedText.length < currentText.length) {
      const timeout = setTimeout(() => {
        setTypedText(currentText.slice(0, typedText.length + 1));
      }, 80);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setTypedText('');
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [typedText, currentTextIndex, texts]);

  const handleScroll = useCallback(() => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollTop / docHeight;
    setScrollProgress(progress);
    
    const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];
    const currentSection = sections.find(section => {
      const element = document.getElementById(section);
      if (element) {
        const rect = element.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      }
      return false;
    });
    if (currentSection) setActiveSection(currentSection);
  }, []);

  useEffect(() => {
    let rafId = null;
    const throttledScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        handleScroll();
        rafId = null;
      });
    };
    
    window.addEventListener('scroll', throttledScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', throttledScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [handleScroll]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const LoadingScreen = () => (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative mb-6">
          <div className="w-24 h-24 mx-auto relative">
            <div 
              className="absolute inset-0 rounded-full animate-spin"
              style={{
                background: `linear-gradient(to right, ${themes[currentTheme].primary}, ${themes[currentTheme].secondary})`,
                filter: 'blur(4px)',
                animationDuration: '1.5s'
              }}
            ></div>
            <div className="absolute inset-1 rounded-full bg-black flex items-center justify-center">
              <div className="text-4xl font-bold" style={{ color: themes[currentTheme].primary }}>FI</div>
            </div>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="text-white text-2xl font-bold">Farva Ilyas</div>
          <div className="text-gray-500 text-sm">Initializing Portfolio...</div>
          <div className="w-64 h-1 bg-gray-950 rounded-full mx-auto overflow-hidden">
            <div 
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(to right, ${themes[currentTheme].primary}, ${themes[currentTheme].secondary})`,
                animation: 'loadingBar 1.2s ease-in-out',
                width: '100%'
              }}
            ></div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes loadingBar {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );

  const ControlPanel = () => (
    <div className="fixed top-20 right-4 md:right-6 z-50 bg-black/95 backdrop-blur-xl rounded-xl p-3 md:p-4 border border-gray-900/50 shadow-2xl transition-all duration-500">
      <div className="text-xs font-bold mb-2 md:mb-3 tracking-wider" style={{ color: themes[currentTheme].primary }}>
        🎨 THEME
      </div>
      <select
        value={currentTheme}
        onChange={(e) => setCurrentTheme(e.target.value)}
        className="w-full px-3 md:px-4 py-2 md:py-2.5 rounded-lg text-xs md:text-sm bg-gray-950/90 text-white border-2 border-gray-900 focus:outline-none focus:border-gray-700 transition-all duration-500 cursor-pointer hover:bg-gray-900 font-medium"
        style={{ minWidth: '140px' }}
      >
        <option value="neon">✨ Neon Cyan</option>
        <option value="matrix">🟢 Matrix</option>
        <option value="cyberpunk">💖 Cyberpunk</option>
        <option value="aurora">💙 Aurora</option>
        <option value="quantum">🌊 Quantum</option>
      </select>
      <div className="mt-2 md:mt-3 pt-2 md:pt-3 border-t border-gray-900/50">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <div 
            className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full animate-pulse" 
            style={{ backgroundColor: themes[currentTheme].primary }}
          ></div>
          <span className="hidden md:inline">Active</span>
        </div>
      </div>
    </div>
  );

  const ScrollProgress = () => (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div 
        className="h-0.5 transition-all duration-300"
        style={{
          width: `${scrollProgress * 100}%`,
          background: `linear-gradient(to right, ${themes[currentTheme].primary}, ${themes[currentTheme].secondary})`,
          boxShadow: `0 0 10px ${themes[currentTheme].glow}`
        }}
      ></div>
    </div>
  );

  const projects = [
    {
      title: "Enterprise E-Commerce Platform",
      description: "Architected scalable e-commerce system handling 10K+ concurrent users with microservices architecture. Implemented real-time inventory sync, Stripe payment gateway with webhook validation, Redis caching for 40% faster load times, and comprehensive error boundaries for zero-downtime deployment.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Redis", "Stripe", "JWT", "Docker"],
      features: ["Microservices Architecture", "Real-time Inventory Sync", "Redis Caching Layer", "Payment Webhook Handling"],
      github: "#",
      live: "#",
      category: "Full-Stack",
      icon: "🛒"
    },
    {
      title: "Real-Time Collaboration Platform",
      description: "Built WebSocket-based messaging system with Socket.io clustering for horizontal scaling. Features include room-based chat, presence detection, message persistence with MongoDB, file uploads to AWS S3, and comprehensive error recovery mechanisms ensuring 99.9% uptime.",
      tech: ["React", "Node.js", "Socket.io", "MongoDB", "Redis", "AWS S3", "JWT"],
      features: ["WebSocket Clustering", "Presence Detection", "Message Persistence", "Auto-Reconnection Logic"],
      github: "#",
      live: "#",
      category: "Real-time",
      icon: "💬"
    },
    {
      title: "Social Network with Feed Algorithm",
      description: "Developed social platform with custom feed algorithm using aggregation pipelines. Implemented infinite scroll with cursor-based pagination, real-time notifications via Socket.io, image optimization pipeline, and role-based access control with JWT refresh tokens.",
      tech: ["React", "Node.js", "MongoDB", "Socket.io", "Sharp", "JWT", "Redis"],
      features: ["Custom Feed Algorithm", "Cursor Pagination", "Image Processing Pipeline", "Real-time Notifications"],
      github: "#",
      live: "#",
      category: "Social",
      icon: "📱"
    },
    {
      title: "Project Management Dashboard",
      description: "Created Kanban-style task manager with drag-and-drop using React DnD. Features include team collaboration with role permissions, real-time updates via WebSockets, advanced filtering with MongoDB aggregation, and data visualization using Chart.js with custom hooks.",
      tech: ["React", "Node.js", "MongoDB", "Express", "Redux", "Chart.js", "Socket.io"],
      features: ["Drag-and-Drop Interface", "Real-time Collaboration", "Advanced Filtering", "Custom Analytics"],
      github: "#",
      live: "#",
      category: "Productivity",
      icon: "✅"
    },
    {
      title: "Content Management System",
      description: "Built headless CMS with rich text editor, markdown support, and custom field types. Implemented full-text search with MongoDB Atlas, image optimization pipeline, API versioning, comprehensive input validation, and role-based content workflows.",
      tech: ["React", "Node.js", "MongoDB", "Express", "Quill", "JWT", "Sharp"],
      features: ["Headless Architecture", "Full-text Search", "Custom Field Types", "API Versioning"],
      github: "#",
      live: "#",
      category: "Content",
      icon: "📝"
    },
    {
      title: "API Gateway & Microservices",
      description: "Designed API gateway with rate limiting, request validation, and service orchestration. Implemented circuit breaker pattern for fault tolerance, centralized logging with Winston, health check endpoints, and comprehensive API documentation with Swagger.",
      tech: ["Node.js", "Express", "MongoDB", "Redis", "Docker", "JWT", "Winston"],
      features: ["Rate Limiting", "Circuit Breaker Pattern", "Service Orchestration", "Health Monitoring"],
      github: "#",
      live: "#",
      category: "Backend",
      icon: "🔧"
    }
  ];

  if (isLoading) return <LoadingScreen />;

  return (
    <div className="bg-black text-white overflow-x-hidden transition-all duration-700">
      <div 
        className="fixed inset-0 pointer-events-none z-0 transition-all duration-1000 ease-out"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, ${themes[currentTheme].glow}, transparent 60%)`
        }}
      ></div>
      
      <ControlPanel />
      <ScrollProgress />
      
      <nav className="fixed top-0 w-full z-40 bg-black/90 backdrop-blur-xl border-b border-gray-900/50 transition-all duration-500">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3">
          <div className="flex justify-between items-center">
            <div 
              className="text-xl md:text-2xl font-bold cursor-pointer hover:scale-105 transition-transform duration-500"
              style={{ color: themes[currentTheme].primary }}
            >
              FI
            </div>
            
            <div className="hidden md:flex space-x-6">
              {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`transition-all duration-500 hover:scale-105 relative text-sm font-medium ${
                    activeSection === item.toLowerCase() ? '' : 'text-gray-500'
                  }`}
                  style={activeSection === item.toLowerCase() ? { color: themes[currentTheme].primary } : {}}
                >
                  {item}
                  {activeSection === item.toLowerCase() && (
                    <div 
                      className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full transition-all duration-500"
                      style={{ backgroundColor: themes[currentTheme].primary }}
                    ></div>
                  )}
                </a>
              ))}
            </div>

            <button 
              className="md:hidden relative z-50 p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{ color: themes[currentTheme].primary }}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="fixed inset-0 z-30 bg-black/98 backdrop-blur-xl md:hidden transition-all duration-500">
          <div className="flex flex-col items-center justify-center h-full space-y-6 text-2xl">
            {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="hover:scale-110 transition-all duration-500"
                style={{ color: themes[currentTheme].primary }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}

      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 px-4">
        <div className="text-center z-10 max-w-6xl mx-auto w-full">
          <div className="mb-6 md:mb-8">
            <div className="w-32 h-32 md:w-40 md:h-40 mx-auto relative group">
              <div 
                className="w-full h-full rounded-full p-1 relative transition-all duration-300 group-hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${themes[currentTheme].primary}, ${themes[currentTheme].secondary})`,
                  boxShadow: `0 0 40px ${themes[currentTheme].glow}`
                }}
              >
                <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-4xl md:text-5xl">
                  <div className="font-bold" style={{ color: themes[currentTheme].primary }}>FI</div>
                </div>
              </div>
            </div>
          </div>
          
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 transition-all duration-700">
            Farva Ilyas
          </h1>
          
          <div className="text-lg md:text-2xl lg:text-3xl mb-6 md:mb-8 min-h-[60px] md:min-h-[80px] flex items-center justify-center px-4">
            <div className="bg-black/80 backdrop-blur-lg rounded-lg px-4 md:px-6 py-2 md:py-3 border border-gray-800/50 transition-all duration-500">
              <span style={{ color: themes[currentTheme].primary }} className="font-semibold transition-all duration-300">
                {typedText}
              </span>
              <span style={{ color: themes[currentTheme].primary }} className="animate-pulse ml-1">|</span>
            </div>
          </div>
          
          <p className="text-sm md:text-base lg:text-lg mb-8 md:mb-12 text-gray-300 max-w-3xl mx-auto leading-relaxed px-4">
            MERN Stack specialist with expertise in building enterprise-grade applications. Focused on clean architecture, 
            API design, database optimization, and solving complex technical challenges with efficient, scalable solutions. 
            Strong emphasis on error handling, debugging, and rapid adaptation to new technologies.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8 md:mb-12 px-4">
            {[
              { number: "2+", label: "Years", icon: "💼" },
              { number: "15+", label: "Projects", icon: "🚀" },
              { number: "100%", label: "Quality", icon: "⭐" },
              { number: "24/7", label: "Available", icon: "🔧" }
            ].map((stat, index) => (
              <div 
                key={index}
                className="group bg-black/60 backdrop-blur-lg rounded-xl p-3 md:p-4 border border-gray-900/50 hover:border-gray-700/70 transition-all duration-500 cursor-pointer"
              >
                <div className="text-xl md:text-2xl mb-1 group-hover:scale-110 transition-transform duration-500">{stat.icon}</div>
                <div className="text-xl md:text-2xl font-bold mb-0.5" style={{ color: themes[currentTheme].primary }}>
                  {stat.number}
                </div>
                <div className="text-gray-400 text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center px-4">
            <a 
              href="#projects" 
              className="w-full sm:w-auto group px-6 md:px-8 py-2.5 md:py-3 rounded-lg font-semibold flex items-center justify-center gap-2 relative overflow-hidden transition-all duration-500 hover:scale-105 border text-sm md:text-base"
              style={{
                background: `linear-gradient(135deg, ${themes[currentTheme].primary}, ${themes[currentTheme].secondary})`,
                borderColor: themes[currentTheme].primary,
                boxShadow: `0 4px 20px ${themes[currentTheme].glow}`
              }}
            >
              <Eye size={18} className="md:w-5 md:h-5" />
              View Projects
            </a>
            
            <a
              href="#contact" 
              className="w-full sm:w-auto group px-6 md:px-8 py-2.5 md:py-3 rounded-lg font-semibold backdrop-blur-lg bg-black/60 flex items-center justify-center gap-2 transition-all duration-500 hover:scale-105 border border-gray-900/50 hover:border-gray-700 text-sm md:text-base"
            >
              <Download size={18} className="md:w-5 md:h-5" />
              Contact Me
            </a>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block">
          <div className="flex flex-col items-center space-y-1 animate-bounce">
            <div className="text-xs text-gray-400">Scroll</div>
            <ChevronDown size={24} style={{ color: themes[currentTheme].primary }} />
          </div>
        </div>
      </section>

      <section id="about" className="py-16 md:py-24 relative px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">About Me</h2>
            <div 
              className="w-20 h-1 mx-auto rounded-full"
              style={{ backgroundColor: themes[currentTheme].primary }}
            ></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-5 md:space-y-6">
              <h3 className="text-xl md:text-2xl font-bold" style={{ color: themes[currentTheme].primary }}>
                MERN Stack Engineer
              </h3>
              
              <div className="space-y-3 md:space-y-4 text-gray-300 leading-relaxed text-sm md:text-base">
                <p>
                  Specialized in building full-stack applications with MongoDB, Express.js, React, and Node.js. 
                  My approach combines clean code architecture with performance optimization, focusing on 
                  scalable solutions that handle real-world complexity.
                </p>
                
                <p>
                  Expert in error handling and debugging—I don't just write code that works, I write code that 
                  fails gracefully and logs meaningfully. Whether it's race conditions in async operations, 
                  memory leaks, or API edge cases, I identify and resolve issues efficiently.
                </p>
                
                <p>
                  What differentiates my work is the ability to quickly understand new codebases, adapt to 
                  different architectural patterns, and implement complex logic with clarity. I stay calm under 
                  pressure and deliver production-ready code that teams can maintain and extend.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2 md:gap-3">
                {['MERN Stack', 'API Design', 'Database Design', 'Error Handling', 'Clean Code'].map((skill, index) => (
                  <div 
                    key={index} 
                    className="px-3 md:px-4 py-1.5 md:py-2 rounded-lg border transition-transform duration-500 hover:scale-105 cursor-pointer text-xs md:text-sm"
                    style={{
                      backgroundColor: `${themes[currentTheme].primary}15`,
                      borderColor: `${themes[currentTheme].primary}40`,
                      color: themes[currentTheme].primary
                    }}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-black/70 rounded-2xl p-5 md:p-6 backdrop-blur-xl border border-gray-900/50 transition-all duration-500">
                <h3 className="text-lg md:text-xl font-bold mb-5 md:mb-6" style={{ color: themes[currentTheme].primary }}>
                  Core Expertise
                </h3>
                
                <div className="space-y-4 md:space-y-5">
                  {[
                    { icon: <Server className="w-4 h-4 md:w-5 md:h-5" />, title: "Backend Architecture", desc: "RESTful APIs, microservices, data modeling", level: 98 },
                    { icon: <Bug className="w-4 h-4 md:w-5 md:h-5" />, title: "Debugging Expert", desc: "Error tracking, logging, performance profiling", level: 99 },
                    { icon: <Database className="w-4 h-4 md:w-5 md:h-5" />, title: "Database Design", desc: "Schema optimization, indexing, aggregation", level: 97 },
                    { icon: <Zap className="w-4 h-4 md:w-5 md:h-5" />, title: "Fast Learner", desc: "Quick code adaptation, new patterns", level: 98 }
                  ].map((spec, index) => (
                    <div key={index} className="relative group">
                      <div className="flex items-start space-x-2 md:space-x-3 mb-2">
                        <div style={{ color: themes[currentTheme].primary }}>
                          {spec.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-semibold text-xs md:text-sm">{spec.title}</span>
                            <span className="text-xs font-bold" style={{ color: themes[currentTheme].primary }}>
                              {spec.level}%
                            </span>
                          </div>
                          <div className="text-gray-400 text-xs mb-2">{spec.desc}</div>
                          <div className="w-full bg-gray-950 rounded-full h-1.5 overflow-hidden">
                            <div 
                              className="h-full rounded-full transition-all duration-1500"
                              style={{
                                width: `${spec.level}%`,
                                background: `linear-gradient(to right, ${themes[currentTheme].primary}, ${themes[currentTheme].secondary})`
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-16 md:py-24 bg-gradient-to-br from-gray-950/40 to-transparent px-4 transition-all duration-700">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">Tech Stack</h2>
            <div 
              className="w-20 h-1 mx-auto rounded-full"
              style={{ backgroundColor: themes[currentTheme].primary }}
            ></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
            {[
              { name: "React.js", level: 98, icon: "⚛️", category: "Frontend" },
              { name: "Node.js", level: 97, icon: "🟢", category: "Backend" },
              { name: "MongoDB", level: 96, icon: "🍃", category: "Database" },
              { name: "Express.js", level: 98, icon: "🚀", category: "Framework" },
              { name: "JavaScript", level: 99, icon: "💛", category: "Language" },
              { name: "TypeScript", level: 92, icon: "🔷", category: "Language" },
              { name: "Socket.io", level: 95, icon: "🔌", category: "Real-time" },
              { name: "Redux", level: 93, icon: "💜", category: "State" },
              { name: "REST APIs", level: 97, icon: "📡", category: "API" },
              { name: "Git", level: 96, icon: "🔀", category: "Version" },
              { name: "JWT", level: 95, icon: "🔐", category: "Auth" },
              { name: "Redis", level: 91, icon: "🔴", category: "Cache" }
            ].map((skill, index) => (
              <div 
                key={index} 
                className="group bg-black/60 backdrop-blur-lg rounded-xl p-4 md:p-5 border border-gray-900/50 hover:border-gray-700/70 transition-all duration-500 hover:scale-105 cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl md:text-2xl">{skill.icon}</span>
                    <div>
                      <span className="font-semibold text-xs md:text-sm">{skill.name}</span>
                      <div className="text-xs text-gray-400">{skill.category}</div>
                    </div>
                  </div>
                  <span className="text-xs md:text-sm font-bold" style={{ color: themes[currentTheme].primary }}>
                    {skill.level}%
                  </span>
                </div>
                
                <div className="w-full bg-gray-950 rounded-full h-2 overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-1500"
                    style={{
                      width: `${skill.level}%`,
                      background: `linear-gradient(to right, ${themes[currentTheme].primary}, ${themes[currentTheme].secondary})`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">Featured Projects</h2>
            <div 
              className="w-20 h-1 mx-auto rounded-full"
              style={{ backgroundColor: themes[currentTheme].primary }}
            ></div>
          </div>
          
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden rounded-2xl bg-black/60 backdrop-blur-xl border border-gray-900/50 hover:border-gray-700/70 transition-all duration-500 hover:scale-105 cursor-pointer"
              >
                <div className="p-5 md:p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xl md:text-2xl">{project.icon}</span>
                        <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: themes[currentTheme].primary }}>
                          {project.category}
                        </div>
                      </div>
                      <h3 className="text-lg md:text-xl font-bold">{project.title}</h3>
                    </div>
                    <div className="flex space-x-2">
                      <a href={project.github} className="text-gray-400 hover:text-white transition-colors">
                        <Github size={16} className="md:w-[18px] md:h-[18px]" />
                      </a>
                      <a href={project.live} className="text-gray-400 hover:text-white transition-colors">
                        <ExternalLink size={16} className="md:w-[18px] md:h-[18px]" />
                      </a>
                    </div>
                  </div>
                  
                  <p className="text-gray-400 mb-4 md:mb-5 leading-relaxed text-xs md:text-sm">
                    {project.description}
                  </p>
                  
                  <div className="mb-4 md:mb-5">
                    <h4 className="text-xs font-bold mb-2 text-gray-300 uppercase tracking-wide">Key Features</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {project.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-1.5 text-xs text-gray-400">
                          <CheckCircle size={12} style={{ color: themes[currentTheme].primary }} className="flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-bold mb-2 text-gray-300 uppercase tracking-wide">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span key={techIndex} className="px-2.5 py-1 bg-gray-950/70 rounded text-xs font-medium border border-gray-900/50 hover:border-gray-700 transition-all duration-500">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="py-16 md:py-24 bg-gradient-to-br from-gray-950/40 to-transparent px-4 transition-all duration-700">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">Experience</h2>
            <div 
              className="w-20 h-1 mx-auto rounded-full"
              style={{ backgroundColor: themes[currentTheme].primary }}
            ></div>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full" style={{ backgroundColor: themes[currentTheme].primary, opacity: 0.3 }}></div>
            
            <div className="space-y-12 md:space-y-16">
              {[
                {
                  period: "2022 - Present",
                  title: "MERN Stack Developer",
                  company: "Freelance & Contract",
                  icon: <Briefcase className="w-5 h-5 md:w-6 md:h-6" />,
                  description: "Architecting full-stack applications with MongoDB, Express, React, and Node.js. Specialized in building scalable APIs, optimizing database queries, implementing real-time features with WebSockets, and ensuring robust error handling across the entire stack.",
                  achievements: ["15+ Production Apps", "Real-time Systems", "API Architecture", "Performance Optimization"]
                },
                {
                  period: "2021 - 2022",
                  title: "Full-Stack Developer",
                  company: "Various Projects",
                  icon: <Code className="w-5 h-5 md:w-6 md:h-6" />,
                  description: "Developed responsive React applications with complex state management and RESTful API integration. Focused on component architecture, code reusability, performance optimization, and implementing best practices for maintainable codebases.",
                  achievements: ["Component Libraries", "State Management", "API Integration", "Clean Architecture"]
                }
              ].map((exp, index) => (
                <div key={index} className="relative flex items-start md:items-center">
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-3 h-3 md:w-4 md:h-4 rounded-full border-4 border-gray-900 z-10" style={{ backgroundColor: themes[currentTheme].primary }}></div>
                  
                  <div className={`w-full pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pr-[calc(50%+2rem)]' : 'md:pl-[calc(50%+2rem)]'}`}>
                    <div className="bg-black/70 rounded-2xl p-5 md:p-6 backdrop-blur-xl border border-gray-900/50 hover:border-gray-700/70 transition-all duration-500 group cursor-pointer">
                      <div className="flex items-start md:items-center mb-3 gap-3">
                        <div style={{ color: themes[currentTheme].primary }} className="flex-shrink-0">
                          {exp.icon}
                        </div>
                        <div>
                          <h3 className="text-base md:text-lg font-bold">{exp.title}</h3>
                          <p className="text-xs md:text-sm text-gray-400">{exp.company} • {exp.period}</p>
                        </div>
                      </div>
                      
                      <p className="text-gray-300 leading-relaxed mb-4 text-xs md:text-sm">
                        {exp.description}
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {exp.achievements.map((achievement, achievementIndex) => (
                          <div key={achievementIndex} className="flex items-center space-x-2 text-xs text-gray-400">
                            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: themes[currentTheme].primary }}></div>
                            <span>{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">Get In Touch</h2>
            <div 
              className="w-20 h-1 mx-auto rounded-full"
              style={{ backgroundColor: themes[currentTheme].primary }}
            ></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
            <div className="space-y-5 md:space-y-6">
              <div>
                <h3 className="text-xl md:text-2xl font-bold mb-4" style={{ color: themes[currentTheme].primary }}>
                  Let's Build Something
                </h3>
                
                <div className="space-y-3 md:space-y-4 text-gray-300 leading-relaxed text-sm md:text-base">
                  <p>
                    Need a MERN stack developer who writes clean, scalable code? I'm available for freelance 
                    projects and ready to solve complex technical challenges with efficient solutions.
                  </p>
                </div>
              </div>
              
              <div className="space-y-3 md:space-y-4">
                {[
                  { icon: <Mail className="w-5 h-5 md:w-6 md:h-6" />, label: "Email", value: "farva.ilyas@gmail.com", action: "mailto:farva.ilyas@gmail.com" },
                  { icon: <Phone className="w-5 h-5 md:w-6 md:h-6" />, label: "Phone", value: "+92 300 1234567", action: "tel:+923001234567" },
                  { icon: <MapPin className="w-5 h-5 md:w-6 md:h-6" />, label: "Location", value: "Lahore, Pakistan", action: "#" }
                ].map((contact, index) => (
                  <a 
                    key={index} 
                    href={contact.action}
                    className="flex items-center space-x-3 md:space-x-4 p-3 md:p-4 bg-black/60 rounded-xl backdrop-blur-xl border border-gray-900/50 hover:border-gray-700/70 transition-all duration-500 hover:scale-105 group"
                  >
                    <div style={{ color: themes[currentTheme].primary }} className="flex-shrink-0">{contact.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-white font-semibold text-xs md:text-sm mb-0.5">{contact.label}</div>
                      <div className="text-gray-400 text-xs md:text-sm truncate">{contact.value}</div>
                    </div>
                  </a>
                ))}
              </div>
              
              <div className="flex space-x-3 md:space-x-4">
                {[
                  { icon: <Github className="w-5 h-5 md:w-6 md:h-6" />, href: "https://github.com" },
                  { icon: <Linkedin className="w-5 h-5 md:w-6 md:h-6" />, href: "https://linkedin.com" },
                  { icon: <Mail className="w-5 h-5 md:w-6 md:h-6" />, href: "mailto:farva.ilyas@gmail.com" }
                ].map((social, index) => (
                  <a 
                    key={index} 
                    href={social.href}
                    className="text-gray-400 transition-all duration-500 hover:scale-110 p-2.5 md:p-3 bg-black/60 rounded-lg border border-gray-900/50 hover:border-gray-700/70"
                    style={{ color: themes[currentTheme].primary }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
            
            <div className="bg-black/70 rounded-2xl p-6 md:p-8 backdrop-blur-xl border border-gray-900/50 transition-all duration-500">
              <h3 className="text-xl md:text-2xl font-bold mb-5 md:mb-6 text-center" style={{ color: themes[currentTheme].primary }}>
                Send Message
              </h3>
              
              <form className="space-y-4 md:space-y-5" onSubmit={(e) => {
                e.preventDefault();
                alert('Message sent successfully! I will get back to you soon.');
              }}>
                <div className="grid md:grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-2 text-gray-300 uppercase tracking-wider">Name</label>
                    <input 
                      type="text" 
                      placeholder="Your name" 
                      required
                      className="w-full p-2.5 md:p-3 bg-gray-950/80 border border-gray-900/50 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-gray-700 transition-all duration-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-2 text-gray-300 uppercase tracking-wider">Email</label>
                    <input 
                      type="email" 
                      placeholder="your@email.com" 
                      required
                      className="w-full p-2.5 md:p-3 bg-gray-950/80 border border-gray-900/50 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-gray-700 transition-all duration-500 text-sm"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-semibold mb-2 text-gray-300 uppercase tracking-wider">Project Type</label>
                  <select className="w-full p-2.5 md:p-3 bg-gray-950/80 border border-gray-900/50 rounded-lg text-white focus:outline-none focus:border-gray-700 transition-all duration-500 text-sm">
                    <option value="">Select project type</option>
                    <option value="fullstack">Full-Stack Application</option>
                    <option value="frontend">Frontend Development</option>
                    <option value="backend">Backend Development</option>
                    <option value="consultation">Technical Consultation</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-xs font-semibold mb-2 text-gray-300 uppercase tracking-wider">Message</label>
                  <textarea 
                    rows="4" 
                    placeholder="Tell me about your project..."
                    required
                    className="w-full p-2.5 md:p-3 bg-gray-950/80 border border-gray-900/50 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-gray-700 transition-all duration-500 resize-none text-sm"
                  ></textarea>
                </div>
                
                <button 
                  type="submit"
                  className="w-full py-2.5 md:py-3 rounded-lg font-semibold transition-all duration-500 hover:scale-105 relative overflow-hidden group flex items-center justify-center gap-2 text-sm md:text-base"
                  style={{
                    background: `linear-gradient(135deg, ${themes[currentTheme].primary}, ${themes[currentTheme].secondary})`,
                    boxShadow: `0 4px 20px ${themes[currentTheme].glow}`
                  }}
                >
                  <Send className="w-4 h-4 md:w-5 md:h-5" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 md:py-12 border-t border-gray-900/50 bg-black px-4 transition-all duration-700">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
            <div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4" style={{ color: themes[currentTheme].primary }}>
                Farva Ilyas
              </h3>
              <p className="text-gray-400 leading-relaxed text-xs md:text-sm">
                MERN Stack Developer specializing in scalable, high-performance applications with clean architecture.
              </p>
            </div>
            
            <div>
              <h4 className="text-xs md:text-sm font-bold text-white mb-3 md:mb-4 uppercase tracking-wider">Quick Links</h4>
              <div className="space-y-1.5 md:space-y-2">
                {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((link) => (
                  <a key={link} href={`#${link.toLowerCase()}`} className="block text-gray-400 hover:text-white transition-colors text-xs md:text-sm">
                    {link}
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-xs md:text-sm font-bold text-white mb-3 md:mb-4 uppercase tracking-wider">Services</h4>
              <div className="space-y-1.5 md:space-y-2 text-gray-400 text-xs md:text-sm">
                <div>Full-Stack Development</div>
                <div>API Design & Development</div>
                <div>Database Architecture</div>
                <div>Real-time Applications</div>
                <div>Technical Consulting</div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800/50 pt-5 md:pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
              <div className="text-gray-500 text-xs md:text-sm text-center md:text-left">© 2024 Farva Ilyas • All Rights Reserved</div>
              <div className="flex items-center space-x-2 text-xs md:text-sm">
                <span className="text-gray-500">Made with</span>
                <Heart className="w-3 h-3 md:w-4 md:h-4 text-red-400 animate-pulse" />
                <span className="text-gray-500">in Pakistan</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;