'use client'

import React, { useState, useEffect } from 'react';
import { Plus, Minus, Save, User, Briefcase, Code, MessageCircle, Github, Linkedin, Mail, ExternalLink, Upload, LogOut } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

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

interface Project {
  title: string;
  description: string;
  imageLink: string;
  technologies: string[];
  githubRepo: string;
  demoLink: string;
}

interface Skill {
  name: string;
  proficiency: number;
}

interface ContactData {
  contactTagline: string;
  githubUsername: string;
  linkedinUsername: string;
  getInTouchEmail: string;
}

const PortfolioAdminForm: React.FC = () => {
  
    const { data: session, status } = useSession();
    const router = useRouter();

    // All state hooks must come before any conditional returns
    const [activeTab, setActiveTab] = useState<string>('home');
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [message, setMessage] = useState<string>('');

    // Form data states
    const [homeData, setHomeData] = useState<HomeData>({
      name: '',
      tagline: '',
      githubLink: '',
      linkedinLink: '',
      email: ''
    });

    const [aboutData, setAboutData] = useState<AboutData>({
      aboutText: '',
      resumeLink: '',
      profilePicLink: ''
    });

    const [projects, setProjects] = useState<Project[]>([
      {
        title: '',
        description: '',
        imageLink: '',
        technologies: [''],
        githubRepo: '',
        demoLink: ''
      }
    ]);

    const [skills, setSkills] = useState<Skill[]>([
      { name: '', proficiency: 0 }
    ]);

    const [contactData, setContactData] = useState<ContactData>({
      contactTagline: '',
      githubUsername: '',
      linkedinUsername: '',
      getInTouchEmail: ''
    });

    // Redirect if not authenticated as admin
    useEffect(() => {
      if (status === 'loading') return;
      
      if (!session?.isAdmin) {
        router.replace('/admin-login');
      }
    }, [session, status, router]);

    // Show loading or redirect if not admin
    if (status === 'loading') {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
      );
    }

    if (!session?.isAdmin) {
      return null; // Will redirect via useEffect
    }

    const tabs = [
      { id: 'home', name: 'Home', icon: <User className="w-4 h-4" /> },
      { id: 'about', name: 'About', icon: <User className="w-4 h-4" /> },
      { id: 'projects', name: 'Projects', icon: <Briefcase className="w-4 h-4" /> },
      { id: 'skills', name: 'Skills', icon: <Code className="w-4 h-4" /> },
      { id: 'contact', name: 'Contact', icon: <MessageCircle className="w-4 h-4" /> }
    ];

    // Project handlers
    const addProject = () => {
      setProjects([...projects, {
        title: '',
        description: '',
        imageLink: '',
        technologies: [''],
        githubRepo: '',
        demoLink: ''
      }]);
    };

    const removeProject = (index: number) => {
      if (projects.length > 1) {
        setProjects(projects.filter((_, i) => i !== index));
      }
    };

    const updateProject = (index: number, field: keyof Project, value: unknown) => {
      const updatedProjects = [...projects];
      updatedProjects[index] = { ...updatedProjects[index], [field]: value };
      setProjects(updatedProjects);
    };

    const addTechnology = (projectIndex: number) => {
      const updatedProjects = [...projects];
      updatedProjects[projectIndex].technologies.push('');
      setProjects(updatedProjects);
    };

    const removeTechnology = (projectIndex: number, techIndex: number) => {
      const updatedProjects = [...projects];
      if (updatedProjects[projectIndex].technologies.length > 1) {
        updatedProjects[projectIndex].technologies.splice(techIndex, 1);
        setProjects(updatedProjects);
      }
    };

    const updateTechnology = (projectIndex: number, techIndex: number, value: string) => {
      const updatedProjects = [...projects];
      updatedProjects[projectIndex].technologies[techIndex] = value;
      setProjects(updatedProjects);
    };

    // Skill handlers
    const addSkill = () => {
      setSkills([...skills, { name: '', proficiency: 0 }]);
    };

    const removeSkill = (index: number) => {
      if (skills.length > 1) {
        setSkills(skills.filter((_, i) => i !== index));
      }
    };

    const updateSkill = (index: number, field: keyof Skill, value: unknown) => {
      const updatedSkills = [...skills];
      updatedSkills[index] = { ...updatedSkills[index], [field]: value };
      setSkills(updatedSkills);
    };

    // Submit handler
    const handleSubmit = async () => {
      setIsSubmitting(true);
      setMessage('');

      try {
        const portfolioData = {
          home: homeData,
          about: aboutData,
          projects: projects,
          skills: skills,
          contact: contactData
        };

        // Here you would typically send data to your API
        console.log('Portfolio data:', portfolioData);
        const res = await fetch('http://localhost:3000/api/updatefolio', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(portfolioData),
        });

        const result=await res.json()
        console.log(result)
        
        setMessage('Portfolio data saved successfully!');
      } catch (error) {
          console.log(error)
        setMessage('Error saving portfolio data. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto p-6">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-light text-black tracking-tight">Portfolio Admin</h1>
                  <p className="text-gray-600 font-light mt-1">Manage your portfolio content</p>
                </div>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex space-x-0 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium border-b-2 transition-all duration-200 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-black text-black bg-gray-50'
                      : 'border-transparent text-gray-600 hover:text-black hover:bg-gray-50'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            {/* Home Section */}
            {activeTab === 'home' && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                <h2 className="text-xl font-light text-black mb-6 tracking-tight">Home Section</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      value={homeData.name}
                      onChange={(e) => setHomeData({...homeData, name: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tagline</label>
                    <input
                      type="text"
                      value={homeData.tagline}
                      onChange={(e) => setHomeData({...homeData, tagline: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="Full Stack Developer & UI/UX Designer"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Github className="w-4 h-4 inline mr-2" />
                      GitHub Link
                    </label>
                    <input
                      type="url"
                      value={homeData.githubLink}
                      onChange={(e) => setHomeData({...homeData, githubLink: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="https://github.com/username"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Linkedin className="w-4 h-4 inline mr-2" />
                      LinkedIn Link
                    </label>
                    <input
                      type="url"
                      value={homeData.linkedinLink}
                      onChange={(e) => setHomeData({...homeData, linkedinLink: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="https://linkedin.com/in/username"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Mail className="w-4 h-4 inline mr-2" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={homeData.email}
                      onChange={(e) => setHomeData({...homeData, email: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="john.doe@email.com"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* About Section */}
            {activeTab === 'about' && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                <h2 className="text-xl font-light text-black mb-6 tracking-tight">About Section</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">About You</label>
                    <textarea
                      rows={6}
                      value={aboutData.aboutText}
                      onChange={(e) => setAboutData({...aboutData, aboutText: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="Tell us about yourself, your experience, and what drives you..."
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <ExternalLink className="w-4 h-4 inline mr-2" />
                        Resume Link
                      </label>
                      <input
                        type="url"
                        value={aboutData.resumeLink}
                        onChange={(e) => setAboutData({...aboutData, resumeLink: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                        placeholder="https://drive.google.com/... (public link)"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Upload className="w-4 h-4 inline mr-2" />
                        Profile Picture Link
                      </label>
                      <input
                        type="url"
                        value={aboutData.profilePicLink}
                        onChange={(e) => setAboutData({...aboutData, profilePicLink: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Projects Section */}
            {activeTab === 'projects' && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-light text-black tracking-tight">Projects</h2>
                  <button
                    type="button"
                    onClick={addProject}
                    className="flex items-center space-x-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Project</span>
                  </button>
                </div>

                <div className="space-y-8">
                  {projects.map((project, projectIndex) => (
                    <div key={projectIndex} className="border border-gray-200 rounded-lg p-6 relative">
                      {projects.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeProject(projectIndex)}
                          className="absolute top-4 right-4 text-red-500 hover:text-red-700 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                      )}
                      
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Project {projectIndex + 1}</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Project Title</label>
                          <input
                            type="text"
                            value={project.title}
                            onChange={(e) => updateProject(projectIndex, 'title', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                            placeholder="E-Commerce Platform"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Image Link</label>
                          <input
                            type="url"
                            value={project.imageLink}
                            onChange={(e) => updateProject(projectIndex, 'imageLink', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                            placeholder="https://example.com/project-image.jpg"
                          />
                        </div>
                      </div>

                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                        <textarea
                          rows={3}
                          value={project.description}
                          onChange={(e) => updateProject(projectIndex, 'description', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                          placeholder="Describe your project..."
                        />
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                          <label className="block text-sm font-medium text-gray-700">Technologies Used</label>
                          <button
                            type="button"
                            onClick={() => addTechnology(projectIndex)}
                            className="text-sm text-black hover:text-gray-700 transition-colors"
                          >
                            <Plus className="w-4 h-4 inline mr-1" />
                            Add Tech
                          </button>
                        </div>
                        <div className="space-y-2">
                          {project.technologies.map((tech, techIndex) => (
                            <div key={techIndex} className="flex space-x-2">
                              <input
                                type="text"
                                value={tech}
                                onChange={(e) => updateTechnology(projectIndex, techIndex, e.target.value)}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                                placeholder="React, Node.js, MongoDB..."
                              />
                              {project.technologies.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => removeTechnology(projectIndex, techIndex)}
                                  className="text-red-500 hover:text-red-700 transition-colors"
                                >
                                  <Minus className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <Github className="w-4 h-4 inline mr-2" />
                            GitHub Repository
                          </label>
                          <input
                            type="url"
                            value={project.githubRepo}
                            onChange={(e) => updateProject(projectIndex, 'githubRepo', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                            placeholder="https://github.com/username/repo"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <ExternalLink className="w-4 h-4 inline mr-2" />
                            Demo Link
                          </label>
                          <input
                            type="url"
                            value={project.demoLink}
                            onChange={(e) => updateProject(projectIndex, 'demoLink', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                            placeholder="https://demo.example.com"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills Section */}
            {activeTab === 'skills' && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-light text-black tracking-tight">Skills</h2>
                  <button
                    type="button"
                    onClick={addSkill}
                    className="flex items-center space-x-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Skill</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {skills.map((skill, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                      <div className="flex-1">
                        <input
                          type="text"
                          value={skill.name}
                          onChange={(e) => updateSkill(index, 'name', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                          placeholder="Frontend Development"
                        />
                      </div>
                      <div className="w-32">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={skill.proficiency}
                          onChange={(e) => updateSkill(index, 'proficiency', parseInt(e.target.value) || 0)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                          placeholder="90"
                        />
                      </div>
                      <div className="text-sm text-gray-500 w-8">%</div>
                      {skills.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeSkill(index)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contact Section */}
            {activeTab === 'contact' && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                <h2 className="text-xl font-light text-black mb-6 tracking-tight">Contact Section</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Contact Tagline</label>
                    <input
                      type="text"
                      value={contactData.contactTagline}
                      onChange={(e) => setContactData({...contactData, contactTagline: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="Let's create something meaningful together."
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">GitHub Username</label>
                      <input
                        type="text"
                        value={contactData.githubUsername}
                        onChange={(e) => setContactData({...contactData, githubUsername: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                        placeholder="johndoe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn Username</label>
                      <input
                        type="text"
                        value={contactData.linkedinUsername}
                        onChange={(e) => setContactData({...contactData, linkedinUsername: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                        placeholder="john-doe"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Get In Touch Email</label>
                    <input
                      type="email"
                      value={contactData.getInTouchEmail}
                      onChange={(e) => setContactData({...contactData, getInTouchEmail: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="contact@johndoe.com"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  {message && (
                    <p className={`text-sm ${message.includes('successfully') ? 'text-green-600' : 'text-red-600'}`}>
                      {message}
                    </p>
                  )}
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="flex items-center space-x-2 px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-4 h-4" />
                  <span>{isSubmitting ? 'Saving...' : 'Save Portfolio'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
};

export default PortfolioAdminForm;