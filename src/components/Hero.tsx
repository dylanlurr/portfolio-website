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
      <div className="container mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center lg:items-start gap-16 lg:gap-24">
        
        {/* Left Sidebar */}
        <motion.div 
          className="lg:w-1/3 flex flex-col space-y-8"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="space-y-4">
            <motion.h1 
              className="text-4xl lg:text-5xl xl:text-6xl font-normal tracking-tight"
              style={{ fontFamily: 'Georgia, serif' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Dylan Lorrenzo
            </motion.h1>
            
            <motion.h2 
              className="text-xl lg:text-2xl font-medium text-foreground/80"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Computer Science Student
            </motion.h2>
            
            <motion.p 
              className="text-lg text-muted-foreground max-w-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Building modern web applications and exploring AI research at BINUS University.
            </motion.p>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div 
          className="lg:w-2/3 space-y-6 max-w-2xl"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-lg leading-relaxed text-foreground/90 mb-6">
              Back in 2022, I started my journey into computer science with a simple curiosity about how websites work. 
              Fast-forward to today, and I've developed a strong foundation in{' '}
              <span className="text-primary font-medium">frontend development</span>,{' '}
              <span className="text-primary font-medium">machine learning</span>, and{' '}
              <span className="text-primary font-medium">quantitative analysis</span>.
            </p>
            
            <p className="text-lg leading-relaxed text-foreground/90 mb-6">
              My main focus these days is building accessible, user-centered web applications while exploring 
              the intersection of AI and finance through research projects. I'm particularly interested in 
              algorithmic trading systems and data visualization tools.
            </p>
            
            <p className="text-lg leading-relaxed text-foreground/90 mb-8">
              When I'm not coding, you can find me exploring new technologies, reading about market analysis, 
              or working on personal projects that blend creativity with technical problem-solving.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};