export interface Project {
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
}

const categoryDisplay = {
  frontend: 'Design & Frontend Dev',
  ai: 'AI & Machine Learning',
  quant: 'Quantitative Finance',
  fullstack: 'Design & Fullstack Dev',
};

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <div className="overflow-hidden h-full flex flex-col">
      {/* Project Image */}
      <div className="relative aspect-video">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="pt-4 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-medium">{project.title}</h3>
          <p className="text-sm text-gray-500">{categoryDisplay[project.category]}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">{project.date}</p>
        </div>
      </div>
    </div>
  );
};