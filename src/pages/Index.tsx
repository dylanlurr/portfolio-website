import { About } from '@/components/About';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { TopNavigation } from '@/components/TopNavigation';

const Index = () => {
  return (
    <div className="bg-background snap-y snap-mandatory overflow-y-scroll h-screen scrollbar-hide" style={{ WebkitOverflowScrolling: 'touch', scrollBehavior: 'smooth' }}>
      <TopNavigation />
      
      <section id="home" className="snap-start snap-always min-h-screen">
        <Hero />
      </section>

      <section id="about" className="snap-start snap-always min-h-screen">
        <About />
      </section>

      <section id="projects" className="snap-start snap-always min-h-screen">
        <Projects />
      </section>
    </div>
  );
};

export default Index;
