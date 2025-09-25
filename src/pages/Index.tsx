import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Hero } from '@/components/Hero';
import { ProjectCard } from '@/components/ProjectCard';
import { Button } from '@/components/ui/button';
import { getFeaturedProjects } from '@/data/projects';
import { ArrowRight, Code2, Brain, TrendingUp, ChevronLeft, ChevronRight, Github, ExternalLink } from 'lucide-react';

const Index = () => {
  const featuredProjects = getFeaturedProjects();
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  const nextProject = () => {
    setCurrentProjectIndex((prev) => (prev + 1) % featuredProjects.length);
  };

  const prevProject = () => {
    setCurrentProjectIndex((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length);
  };

  const currentProject = featuredProjects[currentProjectIndex];

  return (
    <div className="bg-background scroll-smooth snap-y snap-mandatory overflow-y-auto h-screen scrollbar-hide">
      
      <section id="about" className="snap-start min-h-screen">
        <Hero />
      </section>

      {/* Experience Section */}
      <section id="experience" className="snap-start min-h-screen py-20 relative flex items-center">
        <div className="container mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Experience
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              My professional and academic journey in technology and development.
            </p>
          </motion.div>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="border-l-4 border-primary pl-6">
                <h3 className="text-xl font-semibold mb-2">Computer Science Student</h3>
                <p className="text-primary font-medium mb-2">BINUS University • 2022 - 2026</p>
                <p className="text-muted-foreground">
                  Currently in 5th semester, specializing in Software Engineering and Artificial Intelligence. 
                  Focused on developing skills in frontend technologies, machine learning, and quantitative analysis.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="work" className="snap-start min-h-screen py-20 relative flex items-center">
        <div className="container mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Some Things I've Built
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A selection of my recent work spanning frontend development, AI research, and quantitative analysis.
            </p>
          </motion.div>

          {/* Project Card Interface */}
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between gap-4">
              
              {/* Stacked Project Cards */}
              <div className="flex-shrink-0">
                <div 
                  className="relative w-80 h-96 group cursor-pointer"
                  onMouseEnter={() => setSelectedProject(featuredProjects[currentProjectIndex])}
                  onWheel={(e) => {
                    e.preventDefault();
                    if (e.deltaY > 0) {
                      // Scroll down - next project
                      setCurrentProjectIndex((prev) => (prev + 1) % featuredProjects.length);
                    } else {
                      // Scroll up - previous project
                      setCurrentProjectIndex((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length);
                    }
                  }}
                >
                  {/* Stack of Cards */}
                  {featuredProjects.map((project, index) => {
                    const isActive = index === currentProjectIndex;
                    const distanceFromActive = Math.abs(index - currentProjectIndex);
                    const isVisible = distanceFromActive <= 2; // Show 3 cards max
                    
                    if (!isVisible) return null;

                    return (
                      <motion.div
                        key={project.id}
                        className={`absolute inset-0 transition-all duration-500 ease-out ${
                          isActive ? 'z-30' : `z-${30 - distanceFromActive}`
                        }`}
                        style={{
                          transform: `translateY(${distanceFromActive * -16}px) rotate(${isActive ? 0 : (index % 2 === 0 ? -3 : 3)}deg) scale(${1 - distanceFromActive * 0.08})`,
                          transformOrigin: 'center bottom'
                        }}
                        animate={{
                          y: distanceFromActive * -16,
                          rotate: isActive ? 0 : (index % 2 === 0 ? -3 : 3),
                          scale: 1 - distanceFromActive * 0.08,
                        }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      >
                        <div className={`w-full h-full rounded-3xl overflow-hidden border transition-all duration-300 ${
                          isActive 
                            ? 'bg-gradient-to-br from-blue-100 to-purple-100 border-blue-200/30 shadow-2xl group-hover:shadow-2xl group-hover:scale-105' 
                            : distanceFromActive === 1 
                              ? 'bg-gradient-to-br from-gray-300 to-gray-400 border-gray-400/60 shadow-xl' 
                              : 'bg-gradient-to-br from-gray-400 to-gray-500 border-gray-500/70 shadow-2xl'
                        }`}>
                          
                          {/* Card Header */}
                          <div className="px-6 pt-6 pb-2">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">
                                {project.category}
                              </span>
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                isActive ? 'bg-blue-500' : distanceFromActive === 1 ? 'bg-gray-500' : 'bg-gray-600'
                              }`}>
                                <span className="text-white text-xs font-bold">{index + 1}</span>
                              </div>
                            </div>
                            <h3 className={`text-2xl font-bold mb-1 ${
                              isActive ? 'text-gray-900' : distanceFromActive === 1 ? 'text-gray-700' : 'text-gray-600'
                            }`}>
                              {project.title}
                            </h3>
                          </div>

                          {/* Card Content - Only show for active card */}
                          {isActive && (
                            <div className="px-6 flex-1">
                              <div className="space-y-3">
                                {project.tags?.slice(0, 4).map((tag, tagIndex) => (
                                  <div key={tagIndex} className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span className="text-gray-800 font-medium text-sm">{tag}</span>
                                  </div>
                                ))}
                                {project.tags?.length > 4 && (
                                  <div className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span className="text-gray-600 text-sm font-medium">
                                      +{project.tags.length - 4} more technologies
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Card Footer - Only show for active card */}
                          {isActive && (
                            <div className="px-6 pb-6 pt-4">
                              <div className="text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                Hover to see details • Scroll to navigate
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
                
                {/* Navigation Dots */}
                <div className="flex justify-center mt-6 gap-2">
                  {featuredProjects.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentProjectIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentProjectIndex 
                          ? 'bg-primary w-8' 
                          : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Project Details Panel */}
              <div className="flex-1 max-w-lg">
                <AnimatePresence mode="wait">
                  {selectedProject && (
                    <motion.div
                      key={selectedProject.id}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -30 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      {/* Project Header - Professional Layout */}
                      <div className="mb-8">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="text-sm text-muted-foreground mb-1 uppercase tracking-wide font-medium">
                              2024 — PRESENT
                            </div>
                            <h2 className="text-2xl font-bold text-foreground mb-2 flex items-center gap-2">
                              {selectedProject.title}
                              <ArrowRight size={20} className="text-primary rotate-45" />
                            </h2>
                          </div>
                        </div>
                        
                        <p className="text-muted-foreground leading-relaxed mb-6">
                          {selectedProject.description}
                        </p>

                        {/* Tech Stack - Horizontal Layout */}
                        <div className="flex flex-wrap gap-3">
                          {selectedProject.tags.slice(0, 4).map((tag, index) => (
                            <span 
                              key={index}
                              className="px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full border border-primary/20 hover:bg-primary/20 transition-colors"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Project Links - Minimal Style */}
                        <div className="flex gap-4 pt-6">
                          {selectedProject.links.repo && (
                            <a 
                              href={selectedProject.links.repo} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
                            >
                              <Github size={16} />
                              View Code
                            </a>
                          )}
                          {selectedProject.links.live && (
                            <a 
                              href={selectedProject.links.live} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                            >
                              <ExternalLink size={16} />
                              Live Demo
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {/* Default State */}
                {!selectedProject && (
                  <div className="flex items-center justify-center h-64 text-muted-foreground">
                    <p className="text-lg">Hover over the card to see project details</p>
                  </div>
                )}
              </div>
            </div>

          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="snap-start min-h-screen py-20 relative flex items-center">
        <div className="container mx-auto px-6 text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto glass-card p-12 rounded-2xl"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              What's Next?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              I'm actively seeking internship opportunities where I can contribute to meaningful projects 
              and continue growing as a developer and researcher.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
