import { motion } from 'framer-motion';
import { Hero } from '@/components/Hero';
import { Navigation } from '@/components/Navigation';
import { ProjectCard } from '@/components/ProjectCard';
import { Button } from '@/components/ui/button';
import { getFeaturedProjects } from '@/data/projects';
import { ArrowRight, Code2, Brain, TrendingUp } from 'lucide-react';

const Index = () => {
  const featuredProjects = getFeaturedProjects();

  return (
    <div className="bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <Hero />

      {/* Proof Strip */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-sm font-medium text-muted-foreground mb-8 tracking-wider uppercase">
              Areas of Focus
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="glass-card p-6 rounded-xl text-center">
                <Code2 className="w-8 h-8 text-accent mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Frontend Engineering</h3>
                <p className="text-sm text-muted-foreground">React, TypeScript, Next.js</p>
              </div>
              <div className="glass-card p-6 rounded-xl text-center">
                <Brain className="w-8 h-8 text-accent mx-auto mb-4" />
                <h3 className="font-semibold mb-2">AI Research</h3>
                <p className="text-sm text-muted-foreground">ML, Deep Learning, PyTorch</p>
              </div>
              <div className="glass-card p-6 rounded-xl text-center">
                <TrendingUp className="w-8 h-8 text-accent mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Quantitative Analysis</h3>
                <p className="text-sm text-muted-foreground">Portfolio Theory, Risk Management</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="work" className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A selection of my recent work spanning frontend development, AI research, and quantitative analysis.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button variant="glass" size="lg" asChild>
              <a href="/work" className="flex items-center gap-2">
                View All Projects
                <ArrowRight size={18} />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto glass-card p-12 rounded-2xl"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Ready to <span className="gradient-text">Collaborate?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              I'm actively seeking internship opportunities where I can contribute to meaningful projects 
              and continue growing as a developer and researcher.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="hero" asChild>
                <a href="/contact" className="flex items-center gap-2">
                  Get In Touch
                  <ArrowRight size={20} />
                </a>
              </Button>
              <Button variant="glass" size="lg" asChild>
                <a href="/about">Learn More About Me</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
