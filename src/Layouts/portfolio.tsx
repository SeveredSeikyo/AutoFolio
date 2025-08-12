'use client'

// pages/index.tsx
import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { ChevronDown, Github, Linkedin, Mail, ExternalLink, Code, Palette, Database, Globe, Menu, X } from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
}

interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
}

interface Skill {
  name: string;
  level: number;
  icon: React.ReactNode;
}

const Portfolio: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrollY, setScrollY] = useState<number>(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const navItems: NavItem[] = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  const projects: Project[] = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with modern UI/UX, payment integration, and admin dashboard.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates and team collaboration features.',
      tech: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      title: 'AI Chat Interface',
      description: 'Modern chat interface powered by AI with real-time messaging and smart responses.',
      tech: ['React', 'Python', 'FastAPI', 'OpenAI'],
      github: 'https://github.com',
      demo: 'https://demo.com'
    }
  ];

  const skills: Skill[] = [
    { name: 'Frontend Development', level: 90, icon: <Code className="w-6 h-6" /> },
    { name: 'React/Next.js', level: 95, icon: <Globe className="w-6 h-6" /> },
    { name: 'TypeScript', level: 85, icon: <Code className="w-6 h-6" /> },
    { name: 'UI/UX Design', level: 80, icon: <Palette className="w-6 h-6" /> },
    { name: 'Database Design', level: 75, icon: <Database className="w-6 h-6" /> },
    { name: 'Node.js', level: 85, icon: <Code className="w-6 h-6" /> },
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleScrollSpy = () => {
      const sections = ['home', 'about', 'projects', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('scroll', handleScrollSpy);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleScrollSpy);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <Head>
        <title>John Doe - Full Stack Developer</title>
        <meta name="description" content="Portfolio of John Doe, Full Stack Developer" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-black tracking-tight">JD</div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href.substring(1))}
                  className={`px-3 py-2 text-sm font-medium transition-all duration-300 ${
                    activeSection === item.href.substring(1)
                      ? 'text-black border-b-2 border-black'
                      : 'text-gray-600 hover:text-black'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 text-gray-600 hover:text-black transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-gray-200 shadow-lg">
              <div className="px-4 py-2 space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href.substring(1))}
                    className={`block w-full text-left px-3 py-3 text-base font-medium transition-all duration-200 ${
                      activeSection === item.href.substring(1)
                        ? 'text-black bg-gray-100'
                        : 'text-gray-600 hover:text-black hover:bg-gray-50'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Home Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white"
      >
        <div
          className="absolute inset-0"
          style={{
            transform: `translateY(${scrollY * 0.3}px)`,
            backgroundImage: `
              linear-gradient(45deg, transparent 49%, rgba(0,0,0,0.02) 50%, transparent 51%),
              linear-gradient(-45deg, transparent 49%, rgba(0,0,0,0.02) 50%, transparent 51%)
            `,
            backgroundSize: '40px 40px'
          }}
        />
        <div className="text-center z-10 max-w-4xl mx-auto px-4">
          <h1
            className="text-6xl md:text-8xl font-light text-black mb-6 tracking-tight"
            style={{
              transform: `translateY(${scrollY * -0.2}px)`,
            }}
          >
            John Doe
          </h1>
          <div
            className="w-24 h-px bg-black mx-auto mb-6"
            style={{
              transform: `scaleX(${Math.max(0.1, 1 - scrollY * 0.002)})`,
            }}
          />
          <p
            className="text-xl md:text-2xl text-gray-700 mb-12 font-light"
            style={{
              transform: `translateY(${scrollY * -0.1}px)`,
            }}
          >
            Full Stack Developer & Minimalist
          </p>
          <div className="flex justify-center space-x-8 mb-16">
            <Github className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition-colors duration-300" />
            <Linkedin className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition-colors duration-300" />
            <Mail className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition-colors duration-300" />
          </div>
          <button
            onClick={() => scrollToSection('about')}
            className="animate-bounce"
          >
            <ChevronDown className="w-6 h-6 text-gray-400" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-light text-black mb-8 tracking-tight">About</h2>
              <div className="w-16 h-px bg-black mb-8" />
              <p className="text-lg text-gray-700 mb-6 font-light leading-relaxed">
                I believe in the power of simplicity. Clean code, minimal design, and 
                purposeful solutions drive my approach to development.
              </p>
              <p className="text-lg text-gray-700 mb-8 font-light leading-relaxed">
                With over 5 years of experience, I craft digital experiences that are 
                both functional and beautiful, always focusing on what truly matters.
              </p>
              <button className="border-2 border-black text-black px-8 py-3 hover:bg-black hover:text-white transition-all duration-300 font-light tracking-wide">
                RESUME
              </button>
            </div>
            <div className="relative">
              <div className="w-80 h-80 border border-gray-300 mx-auto relative">
                <div className="absolute inset-4 bg-gray-200" />
                <div className="absolute inset-8 bg-gray-100" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-black mb-4 tracking-tight">Work</h2>
            <div className="w-16 h-px bg-black mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group cursor-pointer"
                style={{
                  transform: `translateY(${Math.max(0, (scrollY - 1000) * -0.05)}px)`,
                  opacity: Math.min(1, Math.max(0.3, (scrollY - 800) / 400))
                }}
              >
                <div className="border border-gray-200 hover:border-black transition-all duration-300 bg-white">
                  <div className="h-48 bg-gray-100 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 opacity-50" />
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-2 border-white bg-black group-hover:bg-white group-hover:border-black transition-all duration-300" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-light text-black mb-3 tracking-tight">{project.title}</h3>
                    <p className="text-gray-600 mb-4 font-light text-sm leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 border border-gray-300 text-gray-600 text-xs font-light tracking-wide"
                        >
                          {tech.toUpperCase()}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-6">
                      {project.github && (
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors duration-300 font-light text-sm tracking-wide">
                          <Github className="w-4 h-4" />
                          <span>CODE</span>
                        </button>
                      )}
                      {project.demo && (
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors duration-300 font-light text-sm tracking-wide">
                          <ExternalLink className="w-4 h-4" />
                          <span>DEMO</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-black mb-4 tracking-tight">Skills</h2>
            <div className="w-16 h-px bg-black mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="group">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 border border-gray-300 group-hover:border-black transition-colors duration-300 flex items-center justify-center text-gray-600 group-hover:text-black">
                      {skill.icon}
                    </div>
                    <span className="font-light text-black tracking-wide">{skill.name}</span>
                  </div>
                  <span className="text-sm text-gray-600 font-light">{skill.level}%</span>
                </div>
                <div className="w-full h-px bg-gray-300">
                  <div
                    className="h-px bg-black transition-all duration-1000 delay-300"
                    style={{
                      width: `${Math.min(skill.level, Math.max(0, (scrollY - 1800) / 15))}%`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-light mb-4 tracking-tight">Contact</h2>
            <div className="w-16 h-px bg-white mx-auto mb-12" />
            <p className="text-xl text-gray-300 mb-16 max-w-2xl mx-auto font-light leading-relaxed">
              Let&apos;s create something meaningful together.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
              <div className="text-center">
                <Mail className="w-6 h-6 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-300 font-light">john.doe@email.com</p>
              </div>
              <div className="text-center">
                <Github className="w-6 h-6 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-300 font-light">@johndoe</p>
              </div>
              <div className="text-center">
                <Linkedin className="w-6 h-6 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-300 font-light">John Doe</p>
              </div>
            </div>
            <button className="border-2 border-white text-white px-8 py-3 hover:bg-white hover:text-black transition-all duration-300 font-light tracking-wide">
              GET IN TOUCH
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Portfolio;