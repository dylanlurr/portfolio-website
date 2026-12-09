import { useEffect } from 'react';
import { ProjectLink } from '@/components/ProjectLink';
import { Footer } from '@/components/Footer';
import { projects } from '@/data/projects';
import { skillGroups } from '@/data/skills';

const Index = () => {
  useEffect(() => {
    document.title = 'Dylan Lorrenzo';
  }, []);

  return (
    <div className="personal-site">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="page-column" id="home">
        <header className="identity">
          <h1 className="identity-link">Dylan Lorrenzo</h1>
          <p>Developer · AI & automation</p>
        </header>
        <main id="main">
          <section className="intro" id="about" aria-labelledby="about-heading">
            <h2 id="about-heading">About</h2>
            <p>I’m a Computer Science student at BINUS University, interested in software engineering, AI, and automation. I build web applications and AI-powered tools, and enjoy exploring how AI can make development workflows simpler and more efficient.</p>
          </section>
          <section className="content-section" id="projects" aria-labelledby="projects-heading">
            <h2 className="section-heading" id="projects-heading">Projects</h2>
            <div className="project-list">
              {projects.map(project => (
                <ProjectLink project={project} key={project.id} />
              ))}
            </div>
          </section>
          <section className="content-section skills" aria-labelledby="skills-heading">
            <h2 id="skills-heading">Skills</h2>
            <dl className="skills-list">
              {skillGroups.map(group => (
                <div key={group.name}>
                  <dt>{group.name}</dt>
                  <dd>{group.skills.join(', ')}.</dd>
                </div>
              ))}
            </dl>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
