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
      <div className="relative aspect-[4/3] bg-white border border-gray-200/80 rounded-xl">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top rounded-xl"
        />
        <div className="absolute top-0 left-0 p-4">
          <h3 className="text-lg font-medium text-white">{project.title}</h3>
        </div>
        <div className="absolute top-0 right-0 p-4">
          <p className="text-sm text-white">{project.date}</p>
        </div>
      </div>
    </div>
  );
};