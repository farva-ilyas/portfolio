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

  const texts = ['Frontend Developer', 'UI/UX Enthusiast', 'React Specialist', 'Responsive Design Expert', 'Web Designer', 'Creative Problem Solver'];

  const themes = {
    neon: { primary: '#9ca3af', secondary: '#6b7280', glow: 'rgba(156, 163, 175, 0.15)' },
    matrix: { primary: '#9ca3af', secondary: '#6b7280', glow: 'rgba(156, 163, 175, 0.15)' },
    cyberpunk: { primary: '#9ca3af', secondary: '#6b7280', glow: 'rgba(156, 163, 175, 0.15)' },
    aurora: { primary: '#9ca3af', secondary: '#6b7280', glow: 'rgba(156, 163, 175, 0.15)' },
    quantum: { primary: '#9ca3af', secondary: '#6b7280', glow: 'rgba(156, 163, 175, 0.15)' }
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
      title: "NFT Page",
      description: "Modern and responsive NFT landing page showcasing digital collectibles with elegant design and smooth animations. Features a clean interface with card-based layouts, hover effects, and optimized performance for seamless user experience across all devices.",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      features: ["Responsive Layout", "Modern UI/UX", "Smooth Animations", "Cross-browser Compatible"],
      github: "https://github.com/farva-ilyas/NFT-page",
      live: "https://farva-ilyas.github.io/NFT-page/",
      category: "Frontend",
      icon: "🎨"
    },
    {
      title: "Fashi E-Commerce",
      description: "Professional e-commerce website for fashion and lifestyle products with modern design and intuitive user interface. Features product showcases, shopping cart functionality, responsive layouts, and smooth navigation for enhanced shopping experience across all devices.",
      tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Design"],
      features: ["Product Catalog", "Shopping Cart", "Responsive Design", "Modern UI/UX"],
      github: "https://github.com/farva-ilyas/Fashi",
      live: "https://farva-ilyas.github.io/Fashi/",
      category: "Frontend",
      icon: "🛍️"
    },
    {
      title: "Ella-Mart E-Commerce",
      description: "Comprehensive online shopping platform featuring a wide range of products with modern e-commerce functionality. Built with clean design principles, intuitive navigation, product filtering, and responsive layout optimized for seamless shopping experience on all devices.",
      tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Design"],
      features: ["Product Filtering", "Shopping Interface", "Responsive Layout", "User-Friendly Navigation"],
      github: "https://github.com/farva-ilyas/Ella-Mart",
      live: "https://farva-ilyas.github.io/Ella-Mart/",
      category: "Frontend",
      icon: "🛒"
    },
    {
      title: "Neo-Reach",
      description: "Modern and professional business website showcasing services and solutions with contemporary design. Features clean layouts, smooth scrolling, interactive elements, and fully responsive design to deliver an engaging user experience across all platforms and devices.",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      features: ["Modern Design", "Smooth Scrolling", "Interactive Elements", "Fully Responsive"],
      github: "https://github.com/farva-ilyas/Neo-Reach",
      live: "https://farva-ilyas.github.io/Neo-Reach/",
      category: "Frontend",
      icon: "🚀"
    },
    {
      title: "Designer Home",
      description: "Elegant interior design and home decor website featuring stunning visual presentations and creative layouts. Showcases design portfolios, services, and inspiration with beautiful imagery, smooth transitions, and responsive design for optimal viewing on any device.",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      features: ["Visual Portfolio", "Creative Layouts", "Smooth Transitions", "Responsive Design"],
      github: "https://github.com/farva-ilyas/Designer-Home",
      live: "https://farva-ilyas.github.io/Designer-Home/",
      category: "Frontend",
      icon: "🏠"
    },
    {
      title: "Bathroom Design",
      description: "Professional bathroom design and renovation showcase website featuring modern bathroom concepts and solutions. Displays product galleries, design inspirations, and services with clean aesthetics, intuitive navigation, and fully responsive layout for all devices.",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      features: ["Product Gallery", "Design Showcase", "Clean Aesthetics", "Responsive Layout"],
      github: "https://github.com/farva-ilyas/Bathroom-Project",
      live: "https://farva-ilyas.github.io/Bathroom-Project/",
      category: "Frontend",
      icon: "🚿"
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
            IT Graduate specializing in web development and data science. Currently pursuing an internship in web development, 
            building responsive and dynamic websites with HTML, CSS, and JavaScript. Quick learner with a passion for creating 
            impactful digital solutions and continuously improving through hands-on experience.
          </p>
          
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
                Frontend Developer
              </h3>
              
              <div className="space-y-3 md:space-y-4 text-gray-300 leading-relaxed text-sm md:text-base">
                <p>
                  An IT graduate with a Bachelor's degree in Information Technology from Lahore Leads University, currently 
                  applying for MSc in Information Systems and Digital Innovation. Passionate about web development, data 
                  science, and digital transformation with a strong foundation in both technical and analytical skills.
                </p>
                
                <p>
                  Experienced in frontend development with proficiency in HTML, CSS, and JavaScript for creating responsive 
                  and user-friendly websites. Completed comprehensive training in Data Science using Python, with expertise 
                  in NumPy and Matplotlib for data analysis and visualization. The upcoming MSc program will further enhance 
                  knowledge in information systems, digital innovation strategies, and emerging technologies.
                </p>
                
                <p>
                  A quick learner with excellent communication and problem-solving abilities, dedicated to delivering 
                  high-quality results. Skilled in teamwork, technical documentation, and project management. Seeking 
                  opportunities to contribute technical expertise to innovative projects while continuing professional 
                  development through advanced studies.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2 md:gap-3">
                {['HTML/CSS', 'JavaScript', 'React', 'Responsive Design', 'UI/UX'].map((skill, index) => (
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
                    { icon: <Code className="w-4 h-4 md:w-5 md:h-5" />, title: "Modern Web Development", desc: "HTML5, CSS3, JavaScript, React", level: 95 },
                    { icon: <Layers className="w-4 h-4 md:w-5 md:h-5" />, title: "Responsive Design", desc: "Mobile-first, cross-browser compatibility", level: 97 },
                    { icon: <Zap className="w-4 h-4 md:w-5 md:h-5" />, title: "UI/UX Implementation", desc: "Pixel-perfect designs, smooth animations", level: 93 },
                    { icon: <Gauge className="w-4 h-4 md:w-5 md:h-5" />, title: "Performance Optimization", desc: "Fast loading, optimized assets", level: 90 }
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
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">Skills & Technologies</h2>
            <div 
              className="w-20 h-1 mx-auto rounded-full"
              style={{ backgroundColor: themes[currentTheme].primary }}
            ></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
            {[
              { name: "HTML5", level: 98, icon: "🟧", category: "Markup" },
              { name: "CSS3", level: 97, icon: "🎨", category: "Styling" },
              { name: "JavaScript", level: 95, icon: "💛", category: "Language" },
              { name: "React.js", level: 90, icon: "⚛️", category: "Framework" },
              { name: "Tailwind CSS", level: 93, icon: "🌊", category: "CSS Framework" },
              { name: "Bootstrap", level: 92, icon: "🅱️", category: "CSS Framework" },
              { name: "Responsive Design", level: 96, icon: "📱", category: "Design" },
              { name: "Flexbox", level: 95, icon: "� ", category: "Layout" },
              { name: "Grid Layout", level: 94, icon: "�", catoegory: "Layout" },
              { name: "Git & GitHub", level: 91, icon: "🔀", category: "Version Control" },
              { name: "Figma", level: 85, icon: "🎯", category: "Design Tool" },
              { name: "UI/UX Design", level: 88, icon: "✨", category: "Design" }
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
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">Education & Experience</h2>
            <div 
              className="w-20 h-1 mx-auto rounded-full"
              style={{ backgroundColor: themes[currentTheme].primary }}
            ></div>
          </div>
          
          <div className="mb-16">
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center" style={{ color: themes[currentTheme].primary }}>
              Experience
            </h3>
            <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
              {[
                {
                  period: "November 2024 - July 2025",
                  title: "Web Developer Intern",
                  company: "Web Devrs",
                  icon: <Briefcase className="w-5 h-5 md:w-6 md:h-6" />,
                  description: "Currently undertaking an internship in web development, focusing on designing and developing responsive and user-friendly websites. Proficient in HTML, CSS, and JavaScript to create dynamic web pages and enhance user experiences.",
                  achievements: [
                    "Collaborating with senior developers to implement website features and ensure cross-browser compatibility",
                    "Writing clean, maintainable code for website layouts, styling, and interactivity",
                    "Implementing best practices in web development for optimizing website performance",
                    "Gaining hands-on experience in front-end development, contributing to dynamic websites",
                    "Testing websites for usability, accessibility, and performance across various devices"
                  ]
                },
                {
                  period: "2023",
                  title: "Data Science Course",
                  company: "Professional Development",
                  icon: <Code className="w-5 h-5 md:w-6 md:h-6" />,
                  description: "Completed comprehensive Data Science course using Python. Gained proficiency in NumPy and Matplotlib for data analysis and visualization. Applied technical knowledge to data-driven projects with focus on analytical problem-solving.",
                  achievements: ["Python Programming", "Data Analysis", "Data Visualization", "NumPy & Matplotlib"]
                }
              ].map((exp, index) => (
                <div key={index} className="bg-black/70 rounded-2xl p-5 md:p-6 backdrop-blur-xl border border-gray-900/50 hover:border-gray-700/70 transition-all duration-500 hover:scale-105 cursor-pointer">
                  <div className="flex items-start mb-3 gap-3">
                    <div style={{ color: themes[currentTheme].primary }} className="flex-shrink-0">
                      {exp.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base md:text-lg font-bold">{exp.title}</h3>
                      <p className="text-xs md:text-sm text-gray-400">{exp.company}</p>
                      <p className="text-xs text-gray-500">{exp.period}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 leading-relaxed mb-4 text-xs md:text-sm">
                    {exp.description}
                  </p>
                  
                  <div className="space-y-2">
                    {exp.achievements.map((achievement, achievementIndex) => (
                      <div key={achievementIndex} className="flex items-start space-x-2 text-xs text-gray-400">
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ backgroundColor: themes[currentTheme].primary }}></div>
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mb-16">
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center" style={{ color: themes[currentTheme].primary }}>
              Education
            </h3>
            <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <div className="bg-black/70 rounded-2xl p-5 md:p-6 backdrop-blur-xl border border-gray-900/50 hover:border-gray-700/70 transition-all duration-500 hover:scale-105 cursor-pointer">
                <div className="flex items-start gap-3 mb-3">
                  <div style={{ color: themes[currentTheme].primary }}>
                    <Briefcase className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-base md:text-lg font-bold">MSc Information Systems & Digital Innovation</h4>
                    <p className="text-xs md:text-sm text-gray-400">Currently Applying</p>
                    <p className="text-xs text-gray-500 mt-2">Focus: Digital transformation, information systems management, data analytics, emerging technologies, and innovation strategies for business growth</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-black/70 rounded-2xl p-5 md:p-6 backdrop-blur-xl border border-gray-900/50 hover:border-gray-700/70 transition-all duration-500 hover:scale-105 cursor-pointer">
                <div className="flex items-start gap-3 mb-3">
                  <div style={{ color: themes[currentTheme].primary }}>
                    <Briefcase className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-base md:text-lg font-bold">Bachelor of Sciences in Information Technology</h4>
                    <p className="text-xs md:text-sm text-gray-400">Computer Science</p>
                    <p className="text-xs md:text-sm text-gray-400">Lahore Leads University, Lahore</p>
                    <p className="text-xs text-gray-500">November 2020 - May 2024 • CGPA: 3.39</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-black/70 rounded-2xl p-5 md:p-6 backdrop-blur-xl border border-gray-900/50 hover:border-gray-700/70 transition-all duration-500 hover:scale-105 cursor-pointer">
                <div className="flex items-start gap-3 mb-3">
                  <div style={{ color: themes[currentTheme].primary }}>
                    <Briefcase className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-base md:text-lg font-bold">FSC Pre-medical</h4>
                    <p className="text-xs md:text-sm text-gray-400">Punjab Group of Colleges, Lahore</p>
                    <p className="text-xs text-gray-500">June 2019 • Grade: C</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center" style={{ color: themes[currentTheme].primary }}>
              Strengths & Expertise
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {[
                "Communication",
                "Multitasking Abilities",
                "Team Leadership",
                "Teamwork & Collaboration",
                "Technical Documentation",
                "Problem-solving",
                "Client Relationship Management",
                "Project Management"
              ].map((strength, index) => (
                <div 
                  key={index}
                  className="bg-black/70 rounded-xl p-4 backdrop-blur-xl border border-gray-900/50 hover:border-gray-700/70 transition-all duration-500 hover:scale-105 cursor-pointer text-center"
                >
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle size={16} style={{ color: themes[currentTheme].primary }} />
                    <span className="text-xs md:text-sm font-medium">{strength}</span>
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
                    Currently seeking opportunities in web development and digital innovation while pursuing MSc in 
                    Information Systems and Digital Innovation. Available for freelance projects, internships, and 
                    full-time positions. Let's collaborate to create beautiful, responsive websites and innovative 
                    digital solutions with clean, modern code.
                  </p>
                </div>
              </div>
              
              <div className="space-y-3 md:space-y-4">
                {[
                  { icon: <Mail className="w-5 h-5 md:w-6 md:h-6" />, label: "Email", value: "farwa.ilyas2000@gmail.com", action: "mailto:farwa.ilyas2000@gmail.com" },
                  { icon: <Phone className="w-5 h-5 md:w-6 md:h-6" />, label: "Phone", value: "+92 3454576591", action: "tel:+923454576591" },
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
                  { icon: <Github className="w-5 h-5 md:w-6 md:h-6" />, href: "https://github.com/farva-ilyas" },
                  { icon: <Linkedin className="w-5 h-5 md:w-6 md:h-6" />, href: "https://www.linkedin.com/in/farwa-ilyas-463621209" },
                  { icon: <Mail className="w-5 h-5 md:w-6 md:h-6" />, href: "mailto:farwa.ilyas2000@gmail.com" }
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
                Frontend Developer specializing in responsive, user-friendly web interfaces with modern design and clean code.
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
                <div>Frontend Development</div>
                <div>Responsive Web Design</div>
                <div>UI/UX Implementation</div>
                <div>Website Optimization</div>
                <div>Landing Pages</div>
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