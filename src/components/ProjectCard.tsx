import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  metrics?: {
    label: string;
    value: string;
  }[];
  links: {
    live?: string;
    repo?: string;
    case_study?: string;
  };
  featured?: boolean;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard = ({ project, index }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="glass-card rounded-2xl overflow-hidden p-6 h-full flex flex-col">
        {/* Project Image */}
        <div className="relative aspect-video mb-6 rounded-xl overflow-hidden bg-surface-elevated">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {project.featured && (
            <div className="absolute top-4 left-4">
              <Badge variant="default" className="bg-accent text-background">
                Featured
              </Badge>
            </div>
          )}
        </div>

        {/* Project Info */}
        <div className="flex-1 flex flex-col">
          <h3 className="text-xl font-display font-semibold mb-3 text-foreground group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>
          
          <p className="text-foreground/80 mb-4 leading-relaxed">
            {project.description}
          </p>

          {/* Metrics */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="flex flex-wrap gap-4 mb-4">
              {project.metrics.map((metric, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl font-bold text-accent">{metric.value}</div>
                  <div className="text-xs text-muted-foreground">{metric.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-3 mt-auto">
            {project.links.case_study && (
              <Button variant="default" size="sm" asChild>
                <a href={project.links.case_study} className="flex items-center gap-2">
                  Case Study
                  <ArrowRight size={14} />
                </a>
              </Button>
            )}
            
            {project.links.live && (
              <Button variant="outline" size="sm" asChild>
                <a 
                  href={project.links.live} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <ExternalLink size={14} />
                  Live
                </a>
              </Button>
            )}
            
            {project.links.repo && (
              <Button variant="ghost" size="sm" asChild>
                <a 
                  href={project.links.repo} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Github size={14} />
                  Code
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};