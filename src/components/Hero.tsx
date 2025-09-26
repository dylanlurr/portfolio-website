import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { TopNavigation } from '@/components/TopNavigation';
import { ParticleField } from '@/components/ParticleField';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center bg-background relative">
      {/* Top Navigation */}
      <TopNavigation />
      
      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-8 lg:px-12 xl:px-16 pt-16 lg:pt-20 flex flex-col lg:flex-row items-center lg:items-start gap-20 lg:gap-32">
        
        {/* Left Sidebar */}
        <motion.div 
          className="lg:w-2/5 flex flex-col space-y-8 pt-16 lg:pt-19"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="space-y-6">
            <motion.h1 
              className="text-3xl lg:text-4xl xl:text-5xl font-normal tracking-tight leading-tight"
              style={{ fontFamily: 'Georgia, serif' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Dylan Lorrenzo
            </motion.h1>
            
            <motion.h2 
              className="text-lg lg:text-lg font-medium text-foreground/80"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Computer Science Student — AI Specialization
            </motion.h2>
            
            <motion.p 
              className="text-sm lg:text-base text-muted-foreground max-w-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              I explore web design, AI, and emerging tech like Web3 & cryptocurrency. Currently seeking internship opportunities.
            </motion.p>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div 
          className="lg:w-3/4 space-y-6"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-base leading-relaxed text-foreground/90 mb-6">
              I'm a Computer Science student at Binus University Alam Sutera, currently in my fifth semester with a specialization in{' '}
              <span className="text-primary font-medium">Artificial Intelligence</span>. My studies and projects have given me a strong foundation in{' '}
              <span className="text-primary font-medium">web design</span>,{' '}
              <span className="text-primary font-medium">artificial intelligence</span>,{' '}
              <span className="text-primary font-medium">machine learning</span>,{' '}
              <span className="text-primary font-medium">cryptocurrency</span>, and{' '}
              <span className="text-primary font-medium">Web3 development</span>. These areas allow me to combine creativity with problem-solving while keeping pace with technologies that shape the future.
            </p>
            
            <p className="text-base leading-relaxed text-foreground/90 mb-6">
              What excites me most is how technology continues to evolve, and how different people adopt it in unique ways. I enjoy exploring these dynamics and applying them in meaningful projects that balance innovation with real-world impact.
            </p>
            
            <p className="text-base leading-relaxed text-foreground/90 mb-8">
              Beyond my technical focus, I'm deeply interested in{' '}
              <span className="text-primary font-medium">cryptocurrency and finance</span> — from micro to macroeconomics. While I'm still growing in this area, I'm eager to continue learning and expanding my understanding of how financial systems work and how they connect with emerging technologies.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};