import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Hero } from '@/components/Hero';
import { ProjectCard } from '@/components/ProjectCard';
import { Button } from '@/components/ui/button';
import { getFeaturedProjects } from '@/data/projects';
import { ArrowRight, Code2, Brain, TrendingUp, ChevronLeft, ChevronRight, Github, ExternalLink, FileText, Play, Figma, Award } from 'lucide-react';

const Index = () => {
  const featuredProjects = getFeaturedProjects();
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-flip every 3 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentProjectIndex((prev) => (prev + 1) % featuredProjects.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [featuredProjects.length, isAutoPlaying]);

  // Update selected project when current project changes
  useEffect(() => {
    setSelectedProject(featuredProjects[currentProjectIndex]);
  }, [currentProjectIndex, featuredProjects]);

  // Pause auto-play when user interacts
  const nextProject = () => {
    setIsAutoPlaying(false);
    setCurrentProjectIndex((prev) => (prev + 1) % featuredProjects.length);
    // Resume auto-play after 30 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 30000);
  };

  const prevProject = () => {
    setIsAutoPlaying(false);
    setCurrentProjectIndex((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length);
    // Resume auto-play after 30 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 30000);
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
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-center gap-28">
              
              {/* Left Side - Title and Description */}
              <div className="flex-shrink-0 w-80">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                    Experience
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    My professional and academic journey in technology and development.
                  </p>
                </motion.div>
              </div>

              {/* Right Side - Experience List */}
              <div className="flex-2 max-w-3xl">
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="space-y-6">
                    <div className="border-l-4 border-primary pl-6">
                      <h3 className="text-lg font-semibold mb-1">Computer Science Student</h3>
                      <p className="text-primary font-medium mb-2 text-sm">BINUS University · Sep 2023 – Present</p>
                      <div className="text-muted-foreground space-y-0.5 text-sm">
                        <p>• Pursuing a degree in Computer Science with a specialization in Artificial Intelligence</p>
                        <p>• GPA: 3.52</p>
                        <p>• Strong interest in problem-solving, creativity, and innovative software development</p>
                      </div>
                    </div>

                    <div className="border-l-4 border-primary pl-6">
                      <h3 className="text-lg font-semibold mb-1">Figma UI/UX Designer, Pitch Deck Designer</h3>
                      <p className="text-primary font-medium mb-2 text-sm">Pekan IT 2024 – Unsika University · Jul 2024 – Sep 2024</p>
                      <div className="text-muted-foreground space-y-0.5 text-sm">
                        <p>• Collaborated in a nationwide competition project as UI/UX Designer using Figma</p>
                        <p>• Designed the complete pitch deck and supported demo video creation</p>
                        <p>• Explored advanced Figma features for user flows and prototypes</p>
                        <p>• Applied design thinking to a healthcare-related solution with focus on functionality and user empathy</p>
                      </div>
                    </div>

                    <div className="border-l-4 border-primary pl-6">
                      <h3 className="text-lg font-semibold mb-1">Participant, Full Stack Developer</h3>
                      <p className="text-primary font-medium mb-2 text-sm">Hackathon 16 – ICP & Fetch.ai · Aug 13 – Aug 28, 2025</p>
                      <div className="text-muted-foreground space-y-0.5 text-sm">
                        <p>• Built an AI agent using Fetch.ai's Python framework deployed in ICP canister</p>
                        <p>• Developed a prototype chatbot for symptom logging, doctor appointments, and wellness support</p>
                        <p>• Contributed to both frontend (React, TypeScript, Vite) and backend (Python, Motoko)</p>
                        <p>• Designed pitch deck and demo video for final presentation</p>
                        <p>• Strengthened skills in full-stack development, AI integration (Gemini CLI), teamwork, and pitching</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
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
            className="text-center mb-12 pt-20"
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
              Projects I've Built
            </h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              A collection of my recent work in software development, AI, and emerging technologies.
            </p>
          </motion.div>

          {/* Projects List */}
          <div className="max-w-6xl mx-auto">
            <div className="space-y-12">
              {featuredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="space-y-6"
                >
                  <div className="mb-8">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="text-sm text-muted-foreground mb-1 uppercase tracking-wide font-medium">
                          {project.date}
                        </div>
                        <h2 className="text-2xl font-bold text-foreground mb-2">
                          {project.title}
                        </h2>
                      </div>
                    </div>

                    {/* Project Images */}
                    {project.id === 'medivio' && (
                      <div className="flex gap-4 mb-6">
                        <div className="w-64 h-40 rounded-xl overflow-hidden bg-muted/20">
                          <img 
                            src="/src/assets/project-images/medivio/med3.jpeg" 
                            alt="MediVio Interface 1"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="w-64 h-40 rounded-xl overflow-hidden bg-muted/20">
                          <img 
                            src="/src/assets/project-images/medivio/med4.jpeg" 
                            alt="MediVio Interface 2"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    )}

                    {project.id === 'meth-math-solver' && (
                      <div className="flex gap-4 mb-6">
                        <div className="w-64 h-40 rounded-xl overflow-hidden bg-muted/20">
                          <img 
                            src="/src/assets/project-images/meth/meth1.jpeg" 
                            alt="Meth AI Interface 1"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="w-64 h-40 rounded-xl overflow-hidden bg-muted/20">
                          <img 
                            src="/src/assets/project-images/meth/meth2.jpeg" 
                            alt="Meth AI Interface 2"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="w-64 h-40 rounded-xl overflow-hidden bg-muted/20">
                          <img 
                            src="/src/assets/project-images/meth/meth3.jpeg" 
                            alt="Meth AI Interface 3"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="w-64 h-40 rounded-xl overflow-hidden bg-muted/20">
                          <img 
                            src="/src/assets/project-images/meth/meth4.jpeg" 
                            alt="Meth AI Interface 4"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    )}

                    {project.id === 'iris-recognition-app' && (
                      <div className="flex gap-4 mb-6">
                        <div className="w-64 h-40 rounded-xl overflow-hidden bg-muted/20">
                          <img 
                            src="/src/assets/project-images/iris/iris1.jpeg" 
                            alt="IRIS App Interface 1"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="w-64 h-40 rounded-xl overflow-hidden bg-muted/20">
                          <img 
                            src="/src/assets/project-images/iris/iris2.jpeg" 
                            alt="IRIS App Interface 2"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="w-64 h-40 rounded-xl overflow-hidden bg-muted/20">
                          <img 
                            src="/src/assets/project-images/iris/iris3.jpeg" 
                            alt="IRIS App Interface 3"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="w-64 h-40 rounded-xl overflow-hidden bg-muted/20">
                          <img 
                            src="/src/assets/project-images/iris/iris4.jpeg" 
                            alt="IRIS App Interface 4"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    )}

                    {project.id === 'cura-web3-health' && (
                      <div className="flex gap-4 mb-6">
                        <div className="w-64 h-40 rounded-xl overflow-hidden bg-muted/20">
                          <img 
                            src="/src/assets/project-images/cura/cura1.jpeg" 
                            alt="Cura Health Platform 1"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="w-64 h-40 rounded-xl overflow-hidden bg-muted/20">
                          <img 
                            src="/src/assets/project-images/cura/cura2.jpeg" 
                            alt="Cura Health Platform 2"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="w-64 h-40 rounded-xl overflow-hidden bg-muted/20">
                          <img 
                            src="/src/assets/project-images/cura/cura3.jpeg" 
                            alt="Cura Health Platform 3"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="w-64 h-40 rounded-xl overflow-hidden bg-muted/20">
                          <img 
                            src="/src/assets/project-images/cura/cura4.jpeg" 
                            alt="Cura Health Platform 4"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    )}
                    
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-3 mb-6">
                      {project.tags.slice(0, 6).map((tag, index) => (
                        <span 
                          key={index}
                          className="px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full border border-primary/20 hover:bg-primary/20 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Project Links */}
                    <div className="flex flex-wrap gap-4">
                      {project.links.repo && (
                        <a 
                          href={project.links.repo} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
                        >
                          <Github size={16} />
                          View Code
                        </a>
                      )}
                      {project.links.live && (
                        <a 
                          href={project.links.live} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                        >
                          <ExternalLink size={16} />
                          Live Demo
                        </a>
                      )}
                      {project.links.pitch_deck && (
                        <a 
                          href={project.links.pitch_deck} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
                        >
                          <FileText size={16} />
                          Pitch Deck
                        </a>
                      )}
                      {project.links.demo_video && (
                        <a 
                          href={project.links.demo_video} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
                        >
                          <Play size={16} />
                          Demo Video
                        </a>
                      )}
                      {project.links.prototype && (
                        <a 
                          href={project.links.prototype} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
                        >
                          <Figma size={16} />
                          Prototype
                        </a>
                      )}
                      {project.links.buidl && (
                        <a 
                          href={project.links.buidl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
                        >
                          <Award size={16} />
                          BUIDL
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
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

      {/* Skills Section */}
      <section id="skills" className="snap-start min-h-screen py-20 relative flex items-center">
        <div className="container mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
              My Technical Skills
            </h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              A selection of technologies and tools I'm proficient with.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-7xl mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              <div className="md:col-span-3 bg-[rgb(237,255,252)] rounded-2xl p-8 h-60">
                {/* Content for "Built-In Team Chat" will go here */}
              </div>
              <div className="md:col-span-2 bg-[rgb(237,255,252)] rounded-2xl p-8 h-60">
                {/* Content for "Task Assignment" will go here */}
              </div>
              <div className="md:col-span-2 bg-[rgb(237,255,252)] rounded-2xl p-8 h-60">
                {/* Content for "Real-Time Scheduling" will go here */}
              </div>
              <div className="md:col-span-3 bg-[rgb(237,255,252)] rounded-2xl p-8 h-60">
                {/* Content for "Progress Tracking" will go here */}
              </div>
            </div>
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
