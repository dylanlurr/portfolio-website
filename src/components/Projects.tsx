import { ProjectCard } from './ProjectCard';
import { projects } from '../data/projects';
import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { Footer } from './Footer';

export const Projects = () => {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!scrollRef.current) return;

    const scrollElement = scrollRef.current as HTMLElement;

    const onWheel = (e: WheelEvent) => {
      e.stopImmediatePropagation();
    };

    scrollElement.addEventListener('wheel', onWheel);

    const lenis = new Lenis({
      wrapper: scrollElement,
      smoothTouch: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    return () => {
      scrollElement.removeEventListener('wheel', onWheel);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <section
      id="projects"
      className="min-h-screen w-full relative bg-white flex flex-col snap-start pt-20"
    >
      <div className="container mx-auto px-6 py-8 h-full flex flex-col justify-center">
        <div className="grid grid-cols-12 gap-4 items-start pt-20">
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
          ref={scrollRef}
          className="flex-1 overflow-y-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 w-full lg:pl-6 pt-20 pb-20">
            {projects.map((project) => (
              <ProjectCard project={project} key={project.id} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </section>
  );
};
