import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { LiquidPlasma } from '@/components/LiquidPlasma';
import { ParticleField } from '@/components/ParticleField';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <LiquidPlasma className="absolute inset-0 z-0" />
      <ParticleField className="absolute inset-0 z-10" count={1500} />
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 z-20 grid-overlay opacity-40" />
      
      {/* Scanline Effect */}
      <div className="absolute inset-0 z-30 scanline" />

      {/* Content */}
      <div className="relative z-40 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Main Heading */}
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <span className="gradient-text block">Dylan Lorrenzo</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            className="text-xl md:text-2xl lg:text-3xl text-foreground/80 mb-2 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            CS Student at BINUS pursuing internships in{' '}
            <span className="text-accent font-semibold">Frontend Engineering</span>,{' '}
            <span className="text-accent font-semibold">AI Research</span>, and{' '}
            <span className="text-accent font-semibold">Quantitative Analysis</span>
          </motion.p>

          {/* Location */}
          <motion.p 
            className="text-muted-foreground mb-12 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            Jakarta • Open to Internships • 5th Semester
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <Button variant="hero" size="hero" asChild>
              <a href="#work" className="flex items-center gap-3">
                View My Work
                <ArrowRight size={20} />
              </a>
            </Button>
            
            <Button variant="glass" size="lg" asChild>
              <a href="mailto:wangdylanlorrenzo88@gmail.com" className="flex items-center gap-2">
                Let's Connect
              </a>
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            className="flex justify-center items-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <Button variant="magnetic" size="icon" asChild>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
              >
                <Github size={20} />
              </a>
            </Button>
            
            <Button variant="magnetic" size="icon" asChild>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={20} />
              </a>
            </Button>
            
            <Button variant="outline" size="sm" asChild>
              <a 
                href="/resume.pdf" 
                download
                className="flex items-center gap-2"
              >
                <Download size={16} />
                Resume
              </a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5, repeat: Infinity, repeatType: 'reverse' }}
        >
          <div className="w-6 h-10 border-2 border-accent/50 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-accent rounded-full mt-2 animate-pulse"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};