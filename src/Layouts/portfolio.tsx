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

interface HomeData {
  name: string;
  tagline: string;
  githubLink: string;
  linkedinLink: string;
  email: string;
}

interface AboutData {
  aboutText: string;
  resumeLink: string;
  profilePicLink: string;
}

interface ProjectData {
  title: string;
  description: string;
  imageLink: string;
  technologies: string[];
  githubRepo: string;
  demoLink: string;
}

interface SkillData {
  name: string;
  proficiency: number;
}

interface ContactData {
  contactTagline: string;
  githubUsername: string;
  linkedinUsername: string;
  getInTouchEmail: string;
}

interface FormData {
  home: HomeData;
  about: AboutData;
  projects: ProjectData[];
  skills: SkillData[];
  contact: ContactData;
}

const Portfolio: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrollY, setScrollY] = useState<number>(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [folioData, setFolioData] = useState<FormData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const navItems: NavItem[] = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  const fetchPortfolioData = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/fetchData', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await response.json();
      const { formData } = data;
      setFolioData(formData);
      console.log(formData);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  // Default skills icons mapping
  const getSkillIcon = (skillName: string): React.ReactNode => {
    const iconMap: { [key: string]: React.ReactNode } = {
      'frontend development': <Code className="w-6 h-6" />,
      'react/next.js': <Globe className="w-6 h-6" />,
      'typescript': <Code className="w-6 h-6" />,
      'ui/ux design': <Palette className="w-6 h-6" />,
      'database design': <Database className="w-6 h-6" />,
      'node.js': <Code className="w-6 h-6" />,
    };
    return iconMap[skillName.toLowerCase()] || <Code className="w-6 h-6" />;
  };

  // Get first name from full name
  const getFirstName = (fullName: string): string => {
    if (!fullName) return 'User';
    return fullName.split(' ')[0];
  };

  // Get initials for navbar
  const getInitials = (fullName: string): string => {
    if (!fullName) return 'U';
    const names = fullName.trim().split(' ');
    if (names.length === 1) return names[0].charAt(0).toUpperCase();
    return names[0].charAt(0).toUpperCase() + names[names.length - 1].charAt(0).toUpperCase();
  };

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
    
    fetchPortfolioData();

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

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-gray-300 border-t-black rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600 font-light">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  if (!folioData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-gray-600 font-light">Failed to load portfolio data.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{folioData.home?.name || 'Portfolio'} - Full Stack Developer</title>
        <meta name="description" content={`Portfolio of ${folioData.home?.name || 'Developer'}, Full Stack Developer`} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button
              onClick={() => scrollToSection('home')}
              className="text-2xl font-bold text-black tracking-tight hover:opacity-80 transition-opacity duration-300 cursor-pointer"
            >
              {getFirstName(folioData.home?.name || '')}
            </button>
            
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
            {folioData.home?.name || 'Your Name'}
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
            {folioData.home?.tagline || 'Full Stack Developer & Minimalist'}
          </p>
          <div className="flex justify-center space-x-8 mb-16">
            <a href={folioData.home?.githubLink} target="_blank" rel="noopener noreferrer">
              <Github className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition-colors duration-300" />
            </a>
            <a href={folioData.home?.linkedinLink} target="_blank" rel="noopener noreferrer">
              <Linkedin className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition-colors duration-300" />
            </a>
            <a href={`mailto:${folioData.home?.email}`}>
              <Mail className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition-colors duration-300" />
            </a>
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
              <div className="text-lg text-gray-700 mb-8 font-light leading-relaxed">
                {folioData.about?.aboutText ? (
                  folioData.about.aboutText.split('\n').map((paragraph, index) => (
                    <p key={index} className="mb-6">
                      {paragraph}
                    </p>
                  ))
                ) : (
                  <>
                    <p className="mb-6">
                      I believe in the power of simplicity. Clean code, minimal design, and 
                      purposeful solutions drive my approach to development.
                    </p>
                    <p className="mb-6">
                      With over 5 years of experience, I craft digital experiences that are 
                      both functional and beautiful, always focusing on what truly matters.
                    </p>
                  </>
                )}
              </div>
              <a 
                href={folioData.about?.resumeLink || '#'} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block border-2 border-black text-black px-8 py-3 hover:bg-black hover:text-white transition-all duration-300 font-light tracking-wide"
              >
                RESUME
              </a>
            </div>
            <div className="relative">
              <div className="w-80 h-80 border border-gray-300 mx-auto relative overflow-hidden">
                {folioData.about?.profilePicLink ? (
                  <img 
                    src={folioData.about.profilePicLink} 
                    alt={folioData.home?.name || 'Profile'}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <div className="absolute inset-4 bg-gray-200" />
                    <div className="absolute inset-8 bg-gray-100" />
                  </>
                )}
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
            {(folioData.projects && folioData.projects.length > 0 ? folioData.projects : []).map((project, index) => (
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
                    {project.imageLink ? (
                      <img 
                        src={project.imageLink} 
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 opacity-50" />
                        <div className="absolute bottom-4 right-4 w-8 h-8 border-2 border-white bg-black group-hover:bg-white group-hover:border-black transition-all duration-300" />
                      </>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-light text-black mb-3 tracking-tight">{project.title}</h3>
                    <p className="text-gray-600 mb-4 font-light text-sm leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {(project.technologies || []).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 border border-gray-300 text-gray-600 text-xs font-light tracking-wide"
                        >
                          {tech.toUpperCase()}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-6">
                      {project.githubRepo && (
                        <a 
                          href={project.githubRepo}
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors duration-300 font-light text-sm tracking-wide"
                        >
                          <Github className="w-4 h-4" />
                          <span>CODE</span>
                        </a>
                      )}
                      {project.demoLink && (
                        <a 
                          href={project.demoLink}
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors duration-300 font-light text-sm tracking-wide"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>DEMO</span>
                        </a>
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
            {(folioData.skills && folioData.skills.length > 0 ? folioData.skills : []).map((skill, index) => (
              <div key={index} className="group">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 border border-gray-300 group-hover:border-black transition-colors duration-300 flex items-center justify-center text-gray-600 group-hover:text-black">
                      {getSkillIcon(skill.name)}
                    </div>
                    <span className="font-light text-black tracking-wide">{skill.name}</span>
                  </div>
                  <span className="text-sm text-gray-600 font-light">{skill.proficiency}%</span>
                </div>
                <div className="w-full h-px bg-gray-300">
                  <div
                    className="h-px bg-black transition-all duration-1000 delay-300"
                    style={{
                      width: `${Math.min(skill.proficiency, Math.max(0, (scrollY - 1800) / 15))}%`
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
              {folioData.contact?.contactTagline || "Let's create something meaningful together."}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
              <div className="text-center">
                <Mail className="w-6 h-6 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-300 font-light">
                  {folioData.contact?.getInTouchEmail || folioData.home?.email || 'your.email@email.com'}
                </p>
              </div>
              <div className="text-center">
                <Github className="w-6 h-6 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-300 font-light">
                  @{folioData.contact?.githubUsername || 'username'}
                </p>
              </div>
              <div className="text-center">
                <Linkedin className="w-6 h-6 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-300 font-light">
                  {folioData.contact?.linkedinUsername || folioData.home?.name || 'Your Name'}
                </p>
              </div>
            </div>
            <a 
              href={`mailto:${folioData.contact?.getInTouchEmail || folioData.home?.email}`}
              className="inline-block border-2 border-white text-white px-8 py-3 hover:bg-white hover:text-black transition-all duration-300 font-light tracking-wide"
            >
              GET IN TOUCH
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Portfolio;