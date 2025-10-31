import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState, useRef, ElementType } from 'react';
import { projects } from '../data/projects';
import { ArrowLeft, User, Target, Lightbulb, LayoutGrid, GitBranch } from 'lucide-react';
import { Footer } from '../components/Footer';
import { ProjectDetailNavigation } from '../components/ProjectDetailNavigation';
import Lenis from 'lenis';

const animationStyles = {
  fadeInUp: 'opacity-0 translate-y-12',
  fadeInUpActive: 'opacity-100 translate-y-0',
};

// Helper component for rendering case study sections
const CaseStudySection = ({ index, title, content, Icon }: { index: number; title: string; content?: string; Icon: ElementType }) => {
  if (!content) return null;

  // Simple parser to turn sentences into a list
  const points = content.split('. ').filter(p => p.length > 0);

  return (
    <div className="mb-16">
      <div className="flex items-start gap-4 mb-6">
        <span 
          className="text-sm text-gray-400 font-normal pt-1"
          style={{ fontFamily: "'Raleway', sans-serif" }}
        >
          [{index}]
        </span>
        <h2 
          className="text-lg font-medium text-black uppercase tracking-wider"
          style={{ fontFamily: "'Raleway', sans-serif" }}
        >
          {title}
        </h2>
      </div>
      <div className="border-t border-gray-200 pt-8 pl-8">
        {points.length > 1 ? (
          <ul className="space-y-4">
            {points.map((point, i) => (
              <li key={i} className="flex items-start gap-3">
                <Icon className="w-4 h-4 text-indigo-500 mt-1 flex-shrink-0" />
                <p 
                  className="text-base text-gray-700 leading-relaxed"
                  style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400 }}
                >
                  {point.endsWith('.') ? point : `${point}.`}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p 
            className="text-base text-gray-700 leading-relaxed"
            style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400 }}
          >
            {content}
          </p>
        )}
      </div>
    </div>
  );
};

export const ProjectDetail = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [isAnimating, setIsAnimating] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const lastScrollY = useRef(0);
  const userInteracted = useRef(false);
  const ticking = useRef(false);
  
  const project = projects.find(p => p.id === projectId);

  const handleNavClick = (sectionId: string) => {
    userInteracted.current = true;
    setIsNavVisible(true);

    if (sectionId === 'home') {
      navigate('/');
    } else if (sectionId === 'contact') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }

    setTimeout(() => {
      userInteracted.current = false;
    }, 1000);
  };

  const handleProjectNavigation = (targetProjectId: string) => {
    setIsAnimating(true);
    setShowBubble(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      navigate(`/project/${targetProjectId}`);
      setIsAnimating(false);
      setTimeout(() => setShowBubble(false), 100);
    }, 900);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsLoaded(false);
    const timer = setTimeout(() => setIsLoaded(true), 100);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    const handleScroll = (e: { scroll: number }) => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const scrollY = e.scroll;
          const isScrollingDown = scrollY > lastScrollY.current;

          if (userInteracted.current) {
            lastScrollY.current = scrollY;
            ticking.current = false;
            return;
          }

          if (scrollY < 100) {
            setIsNavVisible(true);
          } else if (isScrollingDown && scrollY > lastScrollY.current + 10) {
            setIsNavVisible(false);
          } else if (!isScrollingDown && lastScrollY.current > scrollY + 10) {
            setIsNavVisible(true);
          }

          lastScrollY.current = scrollY;
          ticking.current = false;
        });
        ticking.current = true;
      }
    };

    lenis.on('scroll', handleScroll);

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      clearTimeout(timer);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
    };
  }, [projectId]);

  if (!project) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="text-black hover:underline flex items-center gap-2 mx-auto"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div 
        className={`fixed inset-0 z-[100] pointer-events-none transition-all duration-900 ease-in-out ${
          showBubble ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div 
          className={`absolute bottom-0 left-1/2 -translate-x-1/2 bg-white rounded-full transition-all duration-900 ease-in-out ${
            showBubble ? 'w-[300vw] h-[300vh] -translate-y-1/2' : 'w-0 h-0 translate-y-full'
          }`}
          style={{ transformOrigin: 'center bottom' }}
        />
      </div>

      <ProjectDetailNavigation isVisible={isNavVisible} handleNavigation={handleNavClick} />

      <section className="pt-24 pb-12 px-6 lg:px-12 min-h-screen flex items-center bg-white">
        <div className="w-full max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-40 items-end">
            <div className={`lg:col-span-7 lg:pl-6 transition-all duration-1000 ease-out ${
              isLoaded ? animationStyles.fadeInUpActive : animationStyles.fadeInUp
            }`}>
              <h1 
                className="text-5xl md:text-6xl lg:text-7xl font-normal text-black mb-12 uppercase tracking-tight leading-none"
                style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400 }}
              >
                {project.title}
              </h1>
              
              <p 
                className="text-base md:text-lg text-black leading-relaxed mb-12"
                style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400 }}
              >
                {project.description}
              </p>

              <div className="flex flex-wrap gap-4 mt-16">
                {project.links.demo_video && (
                  <a
                    href={project.links.demo_video}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-transparent border-2 border-black text-black rounded-full hover:bg-black hover:text-white transition-all duration-300 uppercase text-xs tracking-wider"
                    style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 500 }}
                  >
                    Youtube
                  </a>
                )}

                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-transparent border-2 border-black text-black rounded-full hover:bg-black hover:text-white transition-all duration-300 uppercase text-xs tracking-wider"
                    style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 500 }}
                  >
                    Deployment
                  </a>
                )}

                {project.links.repo && (
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-transparent border-2 border-black text-black rounded-full hover:bg-black hover:text-white transition-all duration-300 uppercase text-xs tracking-wider"
                    style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 500 }}
                  >
                    Github
                  </a>
                )}

                {project.links.pitch_deck && (
                  <a
                    href={project.links.pitch_deck}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-transparent border-2 border-black text-black rounded-full hover:bg-black hover:text-white transition-all duration-300 uppercase text-xs tracking-wider"
                    style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 500 }}
                  >
                    Pitch Deck
                  </a>
                )}

                {project.links.prototype && (
                  <a
                    href={project.links.prototype}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-transparent border-2 border-black text-black rounded-full hover:bg-black hover:text-white transition-all duration-300 uppercase text-xs tracking-wider"
                    style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 500 }}
                  >
                    Prototype
                  </a>
                )}
              </div>
            </div>

            <div className={`lg:col-span-5 space-y-12 transition-all duration-1000 ease-out delay-150 ${
              isLoaded ? animationStyles.fadeInUpActive : animationStyles.fadeInUp
            }`}>
              <div>
                <h3 
                  className="text-xs font-normal text-black/50 mb-2 uppercase tracking-widest"
                  style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400 }}
                >
                  Year
                </h3>
                <p 
                  className="text-lg font-normal text-black"
                  style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400 }}
                >
                  {project.date}
                </p>
              </div>

              <div>
                <h3 
                  className="text-xs font-normal text-black/50 mb-2 uppercase tracking-widest"
                  style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400 }}
                >
                  Category
                </h3>
                <p 
                  className="text-lg font-normal text-black capitalize"
                  style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400 }}
                >
                  {project.category === 'frontend' ? 'Design & Frontend Dev' :
                   project.category === 'fullstack' ? 'Design & Fullstack Dev' :
                   project.category === 'ai' ? 'AI & Machine Learning' :
                   project.category === 'quant' ? 'Quantitative Finance' :
                   project.category}
                </p>
              </div>

              <div>
                <h3 
                  className="text-xs font-normal text-black/50 mb-2 uppercase tracking-widest"
                  style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400 }}
                >
                  Role
                </h3>
                <p 
                  className="text-lg font-normal text-black"
                  style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400 }}
                >
                  {project.role}
                </p>
              </div>

              {project.industry && project.industry.length > 0 && (
                <div>
                  <h3 
                    className="text-xs font-normal text-black/50 mb-2 uppercase tracking-widest"
                    style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400 }}
                  >
                    Industry
                  </h3>
                  <p 
                    className="text-lg font-normal text-black"
                    style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400 }}
                  >
                    {project.industry.join(', ')}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="bg-white px-6 lg:px-12 -mt-16 pb-4">
        <div className="w-full max-w-[1600px] mx-auto border-b border-gray-200"></div>
      </div>

      <section className="py-20 px-6 lg:px-12 bg-white">
        <div className="w-full max-w-[1600px] mx-auto">
          <div className={`lg:ml-auto lg:max-w-3xl lg:mr-12 transition-all duration-1000 ease-out delay-300 ${
            isLoaded ? animationStyles.fadeInUpActive : animationStyles.fadeInUp
          }`}>
            
            <CaseStudySection 
              index={0} 
              title="Persona & Journey" 
              content={project.caseStudy?.persona} 
              Icon={User}
            />

            <CaseStudySection 
              index={project.caseStudy?.persona ? 1 : 0} 
              title="Problem Definition" 
              content={project.caseStudy?.problemDefinition || `${project.title}'s system faced challenges with manual processes, leading to inefficiencies and customer dissatisfaction.`} 
              Icon={Target}
            />

            <CaseStudySection 
              index={project.caseStudy?.persona ? 2 : 1} 
              title="Solutions" 
              content={project.caseStudy?.solutions || `Developed a comprehensive solution that addresses the key challenges through innovative technology and user-centric design.`} 
              Icon={Lightbulb}
            />

            <CaseStudySection 
              index={project.caseStudy?.persona ? 3 : 2} 
              title="Features & Scope" 
              content={project.caseStudy?.featuresScope || `${project.title} is a comprehensive platform with features designed to deliver exceptional user experience and functionality.`} 
              Icon={LayoutGrid}
            />

            <CaseStudySection 
              index={project.caseStudy?.persona ? 4 : 3} 
              title="Development Process" 
              content={project.caseStudy?.developmentProcess} 
              Icon={GitBranch}
            />

          </div>
        </div>
        
        <div className="mt-20 pt-12 pb-20 w-full max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <button
              onClick={() => {
                const currentIndex = projects.findIndex(p => p.id === projectId);
                const prevIndex = currentIndex > 0 ? currentIndex - 1 : projects.length - 1;
                const prevProjectId = projects[prevIndex].id;
                handleProjectNavigation(prevProjectId);
              }}
              className="text-black hover:text-gray-600 transition-colors group flex items-start gap-2"
              disabled={isAnimating}
            >
              <ArrowLeft className="w-4 h-4 mt-1 group-hover:-translate-x-1 transition-transform flex-shrink-0" />
              <div className="text-left">
                <span 
                  className="text-sm text-gray-500 block mb-1"
                  style={{ fontFamily: "'Raleway', sans-serif" }}
                >
                  Previous Case Study
                </span>
                <span 
                  className="text-2xl italic block"
                  style={{ fontFamily: "'Raleway', sans-serif" }}
                >
                  {projects[projects.findIndex(p => p.id === projectId) > 0 
                    ? projects.findIndex(p => p.id === projectId) - 1 
                    : projects.length - 1].title}
                </span>
              </div>
            </button>

            <button
              onClick={() => {
                const currentIndex = projects.findIndex(p => p.id === projectId);
                const nextIndex = currentIndex < projects.length - 1 ? currentIndex + 1 : 0;
                const nextProjectId = projects[nextIndex].id;
                handleProjectNavigation(nextProjectId);
              }}
              className="text-black hover:text-gray-600 transition-colors group flex items-start gap-2 lg:justify-end"
              disabled={isAnimating}
            >
              <div className="text-right">
                <span 
                  className="text-sm text-gray-500 block mb-1"
                  style={{ fontFamily: "'Raleway', sans-serif" }}
                >
                  Next Case Study
                </span>
                <span 
                  className="text-2xl italic block"
                  style={{ fontFamily: "'Raleway', sans-serif" }}
                >
                  {projects[projects.findIndex(p => p.id === projectId) < projects.length - 1 
                    ? projects.findIndex(p => p.id === projectId) + 1 
                    : 0].title}
                </span>
              </div>
              <ArrowLeft className="w-4 h-4 mt-1 rotate-180 group-hover:translate-x-1 transition-transform flex-shrink-0" />
            </button>
          </div>
        </div>
      </section>

      <div className="bg-white">
        <div className="w-full border-b border-gray-200"></div>
      </div>

      <Footer />
    </div>
  );
};
