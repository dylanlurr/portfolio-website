import { ProjectCard } from './ProjectCard';
import { projects } from '../data/projects';

export const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen w-full relative bg-white flex items-center justify-center overflow-hidden snap-start pt-20"
    >
      <div className="container mx-auto px-6 py-8 h-full flex flex-col justify-center">
        <div className="grid grid-cols-12 gap-4 items-start pt-20 -mb-12">
          <div
            className="col-span-12 lg:col-span-2 lg:pl-6"
          >
            <h2
              className="text-xl font-light text-black/70"
              style={{ fontFamily: "'Raleway', sans-serif" }}
            >
              Projects
            </h2>
          </div>

          <div
            className="col-span-12 lg:col-span-9 lg:pl-80"
          >
            <h3
              className="text-2xl md:text-3xl lg:text-4xl font-medium text-black"
              style={{ fontFamily: "'Raleway', sans-serif" }}
            >
              Selected works from my journey.
            </h3>
          </div>
        </div>

        <div
          className="flex-1 flex items-center justify-center pb-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 max-w-6xl w-full lg:pl-5 pt-20">
            {projects.map((project, index) => (
              <ProjectCard project={project} key={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
