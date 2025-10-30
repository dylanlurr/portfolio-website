import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { projects } from '../data/projects';
import { ArrowLeft, ExternalLink, Github, Youtube, FileText, Presentation } from 'lucide-react';
import { Footer } from '../components/Footer';
import Lenis from 'lenis';

export const ProjectDetail = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  
  const project = projects.find(p => p.id === projectId);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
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
      {/* Header Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 border-b border-gray-200">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-black hover:text-gray-600 transition-colors"
            style={{ fontFamily: "'Raleway', sans-serif" }}
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
          
          <img src="/dl-logo-navbar.svg" alt="logo" className="h-12 w-20" />
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-6 lg:px-12 min-h-screen flex items-center bg-gray-50">
        <div className="w-full max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-40 items-end">
            {/* Left Side - Title and Description */}
            <div className="lg:col-span-7 lg:pl-6">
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

              {/* Action Buttons */}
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

            {/* Right Side - Project Info */}
            <div className="lg:col-span-5 space-y-12">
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

      {/* Separator Line */}
      <div className="bg-gray-50 px-6 lg:px-12 -mt-16 pb-4">
        <div className="w-full max-w-[1600px] mx-auto border-b border-gray-200"></div>
      </div>

      {/* Case Study Content */}
      <section className="py-20 px-6 lg:px-12 bg-gray-50">
        <div className="w-full max-w-[1600px] mx-auto">
          <div className="lg:ml-auto lg:max-w-3xl lg:mr-12">
            {/* Case Study Introduction */}
            <div className="mb-16">
            <p 
              className="text-lg text-gray-700 leading-relaxed font-semibold"
              style={{ fontFamily: "'Raleway', sans-serif" }}
            >
              Case study for {project.title}, a textile business, transitioned from manual to automated 
              inventory and order management with our application. This shift streamlined operations 
              and allowed the business to focus more on growth.
            </p>
          </div>

          {/* Problem Definition Section */}
          <div className="mb-16">
            <div className="flex items-start gap-4 mb-6">
              <span 
                className="text-sm text-gray-400 font-normal"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                [1]
              </span>
              <h2 
                className="text-sm font-normal text-black uppercase tracking-wider"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                Problem Definition
              </h2>
            </div>
            <div className="border-t border-gray-200 pt-6">
              <p 
                className="text-base text-gray-600 leading-relaxed"
                style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400 }}
              >
                Juragan Tekstil's inventory and order management system relied heavily on manual, paper-based 
                processes. This outdated method was not only time-consuming and prone to errors, but it also 
                led to frequent miscommunication, stock discrepancies, and delays in order fulfillment. These 
                inefficiencies resulted in customer dissatisfaction due to limited product visibility and a 
                lack of real-time updates on order status.
              </p>
            </div>
          </div>

          {/* Solutions Section */}
          <div className="mb-16">
            <div className="flex items-start gap-4 mb-6">
              <span 
                className="text-sm text-gray-400 font-normal"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                [2]
              </span>
              <h2 
                className="text-sm font-normal text-black uppercase tracking-wider"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                Solutions
              </h2>
            </div>
            <div className="border-t border-gray-200 pt-6">
              <p 
                className="text-base text-gray-600 leading-relaxed"
                style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400 }}
              >
                Developed a comprehensive e-commerce app that digitizes and automates Juragan Tekstil's 
                inventory and order management system. The app allows staff to efficiently input customer 
                orders, automatically updating product stock levels in real time. Customers can now access 
                detailed product information, track their orders, and receive timely updates, significantly 
                enhancing operational efficiency and improving customer satisfaction.
              </p>
            </div>
          </div>

          {/* Features & Scope Section */}
          <div className="mb-16">
            <div className="flex items-start gap-4 mb-6">
              <span 
                className="text-sm text-gray-400 font-normal"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                [3]
              </span>
              <h2 
                className="text-sm font-normal text-black uppercase tracking-wider"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                Features & Scope
              </h2>
            </div>
            <div className="border-t border-gray-200 pt-6">
              <p 
                className="text-base text-gray-600 leading-relaxed"
                style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400 }}
              >
                The {project.title} e-commerce app is a comprehensive platform designed to enhance the 
                customer and admin experiences. For customers, the app features a Landing Page, a Products 
                Page with detailed categories, and Product Details pages. Users can add items to their cart, 
                proceed through a seamless checkout process, and track their order status in real time via 
                the Order Tracking feature.
              </p>
            </div>
          </div>
          </div>
        </div>
        
        {/* Navigation to other projects - Full Width */}
        <div className="mt-20 pt-12 pb-20 w-full max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <button
              onClick={() => {
                const currentIndex = projects.findIndex(p => p.id === projectId);
                const prevIndex = currentIndex > 0 ? currentIndex - 1 : projects.length - 1;
                navigate(`/project/${projects[prevIndex].id}`);
              }}
              className="text-black hover:text-gray-600 transition-colors group flex items-start gap-2"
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
                navigate(`/project/${projects[nextIndex].id}`);
              }}
              className="text-black hover:text-gray-600 transition-colors group flex items-start gap-2 lg:justify-end"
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

      {/* Separator Line before Footer */}
      <div className="bg-gray-50">
        <div className="w-full border-b border-gray-200"></div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};
