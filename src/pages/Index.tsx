import { About } from '@/components/About';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { TopNavigation } from '@/components/TopNavigation';

const Index = () => {
  return (
    <div className="bg-background scroll-smooth snap-y snap-proximity overflow-y-auto h-screen scrollbar-hide" style={{ WebkitOverflowScrolling: 'touch' }}>
      <TopNavigation />
      <section id="home" className="snap-start min-h-screen">
        <Hero />
      </section>

      <section id="about" className="snap-start min-h-screen">
        <About />
      </section>

      <section id="projects" className="snap-start min-h-screen">
        <Projects />
      </section>

    </div>
  );
};

export default Index;
