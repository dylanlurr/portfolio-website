import { motion } from 'framer-motion';
import { useState } from 'react';

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  textColor?: 'text-white' | 'text-black';
  titleColor?: 'text-white' | 'text-black';
  dateColor?: 'text-white' | 'text-black';
  role?: string;
  industry?: string[];
  tags: string[];
  metrics?: {
    label: string;
    value: string;
  }[];
  links: {
    live?: string;
    repo?: string;
    case_study?: string;
    pitch_deck?: string;
    demo_video?: string;
    prototype?: string;
    buidl?: string;
  };
  featured?: boolean;
  category: 'frontend' | 'ai' | 'quant' | 'fullstack';
  date: string;
}

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const categoryDisplay = {
  frontend: 'Design & Frontend Dev',
  ai: 'AI & Machine Learning',
  quant: 'Quantitative Finance',
  fullstack: 'Design & Fullstack Dev',
};

export const ProjectCard = ({ project, index = 0 }: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      className="overflow-hidden h-full flex flex-col"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.6,
        delay: (index % 2) * 0.15,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Project Image */}
      <div 
        className="relative aspect-[4/3] bg-white border border-gray-200/80 rounded-xl overflow-hidden"
      >
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top"
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{ willChange: 'transform' }}
        />
        <div className="absolute top-0 left-0 p-4 pointer-events-none">
          <h3 className={`text-lg font-medium ${project.titleColor || project.textColor}`}>{project.title}</h3>
        </div>
        <div className="absolute top-0 right-0 p-4 pointer-events-none">
          <p className={`text-sm ${project.dateColor || project.textColor}`}>{project.date}</p>
        </div>
        
        {/* Industry Tags - Slide up from bottom */}
        {project.industry && (
          <motion.div 
            className="absolute bottom-0 left-0 right-0 p-4 pointer-events-none"
            initial={{ y: 100, opacity: 0 }}
            animate={{ 
              y: isHovered ? 0 : 100, 
              opacity: isHovered ? 1 : 0 
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{ willChange: 'transform, opacity' }}
          >
            <div className="flex flex-wrap gap-2">
              {project.industry.map((tag, idx) => (
                <span 
                  key={idx}
                  className="px-3 py-1 bg-white/90 backdrop-blur-sm text-black text-xs font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </div>
      
      {/* Role/Task Text */}
      {project.role && (
        <div className="mt-2">
          <p className="text-sm font-medium" style={{ color: 'rgb(115, 115, 115)' }}>{project.role}</p>
        </div>
      )}
    </motion.div>
  );
};