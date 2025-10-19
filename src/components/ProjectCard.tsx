export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  textColor?: 'text-white' | 'text-black';
  titleColor?: 'text-white' | 'text-black';
  dateColor?: 'text-white' | 'text-black';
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
      <div className="relative aspect-[4/3] bg-white border border-gray-200/80 rounded-xl overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute top-0 left-0 p-4">
          <h3 className={`text-lg font-medium ${project.titleColor || project.textColor}`}>{project.title}</h3>
        </div>
        <div className="absolute top-0 right-0 p-4">
          <p className={`text-sm ${project.dateColor || project.textColor}`}>{project.date}</p>
        </div>
      </div>
    </div>
  );
};