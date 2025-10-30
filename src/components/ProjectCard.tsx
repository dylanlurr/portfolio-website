import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Project } from '../data/projects';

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
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleClick = () => {
    navigate(`/project/${project.id}`);
  };

  return (
    <div 
      ref={cardRef}
      className="overflow-hidden h-full flex flex-col transition-all duration-600 ease-out cursor-pointer"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
        transitionDelay: `${(index % 2) * 150}ms`,
        willChange: 'opacity, transform'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {/* Project Image */}
      <div 
        className="relative aspect-[4/3] bg-white border border-gray-200/80 rounded-xl overflow-hidden"
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top transition-transform duration-400 ease-out"
          style={{ 
            transform: isHovered ? 'scale(1.05)' : 'scale(1)',
            willChange: 'transform'
          }}
          loading="lazy"
        />
        <div className="absolute top-0 left-0 p-4 pointer-events-none">
          <h3 className={`text-lg font-medium ${project.titleColor || project.textColor}`}>{project.title}</h3>
        </div>
        <div className="absolute top-0 right-0 p-4 pointer-events-none">
          <p className={`text-sm ${project.dateColor || project.textColor}`}>{project.date}</p>
        </div>
        
        {/* Industry Tags - Slide up from bottom */}
        {project.industry && (
          <div 
            className="absolute bottom-0 left-0 right-0 p-4 pointer-events-none transition-all duration-300 ease-out"
            style={{ 
              transform: isHovered ? 'translateY(0)' : 'translateY(100%)',
              opacity: isHovered ? 1 : 0,
              willChange: 'transform, opacity'
            }}
          >
            <div className="flex flex-wrap gap-2">
              {project.industry.map((tag, idx) => (
                <span 
                  key={idx}
                  className="px-3 py-1 bg-white/95 text-black text-xs font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Role/Task Text */}
      {project.role && (
        <div className="mt-2">
          <p className="text-sm font-medium" style={{ color: 'rgb(115, 115, 115)' }}>{project.role}</p>
        </div>
      )}
    </div>
  );
};
